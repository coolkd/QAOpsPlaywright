import { expect, type Locator, type Page } from '@playwright/test';
import { LoadFnOutput } from 'node:module';

let message1: string = "Hello";
console.log(message1);
message1 = "bye";
let age1: number=30;
console.log(age1);
let isActive: boolean=false;

let numberArray: number[]=[1,2,3];

let data: any = "this could be anything";
data = 42;

//declaring function in TS
function add(a:number, b:number) : number
{
    return a+b;
}

add(3,4);

//Object creation
let user :{name:string, age:number, location:string} = {name: "bob", age: 55, location: "Delhi"};
user.location = "Bangalurur";

//class

class CartPage{

    page: Page;
    addedProduct: Locator;
    product: Locator;
    checkoutButton: Locator;
    constructor(page:any)
    {
        this.page = page;
        this.addedProduct = page.locator("div li");
        this.product = page.locator("h3");
        this.checkoutButton = page.locator("text=Checkout");
        
    }

    async verifyProduct(productName:string)
    {
        await this.addedProduct.first().waitFor(0);
        await expect(this.product.filter({hasText: productName})).toBeVisible();
    }

    async clickCheckout()
    {
        await this.checkoutButton.click();
    }
}