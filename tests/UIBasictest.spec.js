const {test, expect} = require('@playwright/test');


test('@Web Browser Context Playwright test', async ({browser})=>

    {
      
        const context = await browser.newContext();
        const page = await context.newPage();
        // page.route('**/*.{jpg, png, jpeg}', route => route.abort());
        const userName = page.locator("#username");
        const signIn = page.locator("#signInBtn");
        const cardTitles = page.locator(".card-body a");
        page.on('request', request=> console.log(request.url()));
        page.on
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        console.log(await page.title());
        // css, fill
        await userName.fill("rahulshetty");
        await page.locator("[type='password']").fill("Learning@830$3mK2");
        await signIn.click();
        console.log(await page.locator("[style*='block']").textContent());
        await expect(page.locator("[style*='block']")).toContainText('Incorrect');
        //type -- fill
        await userName.fill("");
        await userName.fill("rahulshettyacademy");
        await signIn.click();
        console.log(await cardTitles.first().textContent());
        console.log(await cardTitles.nth(1).textContent());
       const allTitles = await cardTitles.allTextContents();
       console.log(allTitles);



    });

    test('@Web UI Controls', async ({page})=>

    {
      
        
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
         const userName = page.locator("#username");
        const signIn = page.locator("#signInBtn");
        const dropDown = page.locator("select.form-control");
        const documentLink = page.locator("//a[contains(text(),'Free Access to InterviewQues/ResumeAssistance/Mate')]");
        dropDown.selectOption("consult");
        await page.locator(".radiotextsty").last().click();
        await page.locator("#okayBtn").click();
       console.log (await page.locator(".radiotextsty").last().isChecked());
       expect(await page.locator(".radiotextsty").last()).toBeChecked();
       await page.locator("#terms").click();
       await expect(page.locator("#terms")).toBeChecked();
       await page.locator("#terms").uncheck();
       expect(await page.locator("#terms").isChecked()).toBeFalsy();
       await expect(documentLink).toHaveAttribute("class",  "blinkingText");

    });

    


        // await page.pause();

        test(' @Web Child Windows Handling', async ({browser})=>
        {
             const context = await browser.newContext();
             const page = await context.newPage();
            
             const userName = page.locator("#username");
            await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
            const documentLink = page.locator("//a[contains(text(),'Free Access to InterviewQues/ResumeAssistance/Mate')]");

            const [newPage] = await Promise.all([
            context.waitForEvent('page'), //listen for new page. pending, rejected, fulfilled
            documentLink.click(),
            ]); //new page is opened

            await newPage.waitForLoadState();
            const text = await newPage.locator(".red").textContent();
            const arrayText = text.split("@");
            const domain = arrayText[1].split(" ")[0]
            //console.log(domain);
            await page.locator("#username").fill(domain);
           // await  page.pause();
            console.log(await page.locator("#username").inputValue());



        

    });
    test('@Web Browser Context Playwright PracticeTest', async ({browser})=>
        
        {
              const context = await browser.newContext();
              const page = await context.newPage();
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
            await page.locator(".text-reset").click();
            await page.locator("input[id='firstName']").fill("Kuldip");
            await page.locator("input[id='lastName']").fill("Mishra");
            await page.locator("input[id='userEmail']").fill("bijoxo4754@gzeos.com");
            await page.locator("input[id='userMobile']").fill("9090909090");
            await page.locator(".custom-select.ng-untouched.ng-pristine.ng-valid").click();
            await page.locator(".custom-select.ng-untouched.ng-pristine.ng-valid").selectOption('Engineer');
            await page.locator("input[value='Male']").click();
            await page.locator("#userPassword").fill("Password@123");
            await page.locator("#confirmPassword").fill("Password@123");
            await page.locator("input[type='checkbox']").click();
            await page.locator("#login").click();
            const successMessage = await page.locator(".headcolor").textContent();
            console.log(successMessage);
            //page.waitForTimeout();
            await page.locator(".btn.btn-primary").click();






        });
    