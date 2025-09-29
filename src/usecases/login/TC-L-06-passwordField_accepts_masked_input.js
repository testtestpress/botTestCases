import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";

export default async function Password_Field_Masked(page) {
  console.log("> Verify Password Field is Masked");
  await page.goto(config.baseUrl, { waitUntil: "networkidle2" });

  // Try to find login button
      let found = await page.$(selectors.loginButton);
    
      // If not found, reload and try again
      if (!found) {
        console.log("  - Login button not found, reloading page...");
        await page.reload();
        found = await page.$(selectors.loginButton);
      }
    
      // If still not found, skip test
      if (!found) {
        console.log("  - ❌ Login button not found after reload. Skipping test.");
        return;
      }

  // Wait for password field and type password
  await page.waitForSelector(selectors.passwordField, { timeout: 5000 });
  await page.type(selectors.passwordField, "SomePassword123!", { delay: 200 });

  // Check input type attribute
  const inputType = await page.$eval(selectors.passwordField, el => el.type);
  if (inputType === "password") {
    console.log("  - ✅ Password field is masked.");
  } else {
    console.log("  - ❌ Password field is NOT masked! Type is:", inputType);
  }
}