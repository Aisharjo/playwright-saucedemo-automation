const { test, expect } = require('@playwright/test');

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

test('Login → Add product → Check cart → Logout', async ({ page }) => {

  console.log("Step 1: Open SauceDemo website");
  await page.goto('https://www.saucedemo.com/');
  await wait(2000); // wait 2 seconds to see page

  console.log("Step 2: Login");
  await page.type('#user-name', 'standard_user', { delay: 200 }); // types slowly
  await page.type('#password', 'secret_sauce', { delay: 200 }); // types slowly
  await page.click('#login-button');
  await wait(2000); // wait 2 seconds

  console.log("Step 3: Add first product to cart");
  const productName = await page.locator('.inventory_item_name').first().textContent();
  await page.locator('.btn_inventory').first().click();
  await wait(2000);

  console.log("Step 4: Go to cart");
  await page.click('.shopping_cart_link');
  await wait(2000);

  console.log("Step 5: Verify product in cart");
  const cartProduct = await page.locator('.inventory_item_name').textContent();
  expect(cartProduct).toBe(productName);
  await wait(2000);

  console.log("Step 6: Logout");
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
  await wait(2000);

  console.log("✅ Test finished successfully!");
});
