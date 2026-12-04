import { test, expect } from '@playwright/test';

test('Login Test', async({ request})=>{

    const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
        data:{
            "user": {
                "email": "playwright.avista@gmail.com",
                "password": "Playwright@123"
            }
        }
    })

    expect(response.status()).toEqual(200)
    const responseJSON = await response.json();
    const token = responseJSON.user.token;
    console.log(token);
})