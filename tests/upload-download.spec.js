const ExcelJS = require('exceljs');

const { test, expect } = require('@playwright/test');

const workbook = new ExcelJS.Workbook();

async function writeExcelTest(searchText, replaceText, change, filePath) {



    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcelFile(worksheet, searchText);

    const cell = worksheet.getCell(output.row, output.column+change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);



}

async function readExcelFile(worksheet, searchText) {

    let output = { row: -1, column: -1 };
    worksheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {

            //console.log(cell.value);

            if (cell.value == searchText) {

                output.row = rowNumber;
                output.column = colNumber;

            }



        });

    });
    return output;
}

//writeExcelTest("Mango", 350, {rowChange:0, colChange:2},"/Users/kuldipmishra/downloads/excelTest.xlsx"); // Function called outside

test('Upload-download excel validation', async ({page}) => 
    {
        const textSearch ='Mango';
        const updateValue = '351';

        await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
        const downloadPromise = page.waitForEvent('download');
        await page.getByRole('button', {name: 'Download'}).click();
        await downloadPromise;
        await writeExcelTest(textSearch, updateValue, {rowChange:0, colChange:2},"/Users/kuldipmishra/Downloads/download.xlsx");
        await page.locator('#fileinput').click();
        await page.locator('#fileinput').setInputFiles('/Users/kuldipmishra/Downloads/download.xlsx');
        const textLocator = page.getByText(textSearch);
        const desiredRow = await page.getByRole('row').filter({has: textLocator});
        await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
       



    });