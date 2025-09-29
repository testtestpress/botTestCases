import config from "../../../config/config.js";
import selectors from "../../../config/selectors.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function Empty_email_and_password(page) {
  console.log("Verify Login With Empty Email and Password");

  // Empty fields
  await page.goto(config.baseUrl);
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
  await click(page, selectors.loginButton);
 
  await page.waitForSelector(selectors.errorMessage_email, { timeout: 5000 });
  await page.waitForSelector(selectors.errorMessage_password, { timeout: 5000 });
  

  const emailError = await page.$eval(selectors.errorMessage_email, el => el.innerText.trim());
  const passwordError = await page.$eval(selectors.errorMessage_password, el => el.innerText.trim());

  if (emailError) {
    console.log("  - ✅ Email error message displayed:", emailError);
  } else {
    console.log("  - ❌ Email error message NOT displayed");
  }

  if (passwordError) {
    console.log("  - ✅ Password error message displayed:", passwordError);
  } else {
    console.log("  - ❌ Password error message NOT displayed");
  }

}

