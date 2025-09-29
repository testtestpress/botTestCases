import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";
import Invalid_Email_Format from "./TC-L-10-Invalid_email_format.js";

export default async function Multiple_Invalid_Attempts(page) {
  console.log("> Force Multiple Invalid Login Attempts");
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

  for (let i = 1; i <= 5; i++) {
    console.log(`  - Attempt ${i}`);
    await typeText(page, selectors.usernameField, "invalid@example.com", { delay: 100 });
    await typeText(page, selectors.passwordField, "wrongPassword", { delay: 100 });
    await click(page, selectors.loginButton);
    await page.waitForSelector(selectors.loginErrorMessage, { timeout: 5000 });
    const alertText = await page.$eval(selectors.loginErrorMessage, el => el.textContent.trim());
    console.log(`    - Error message: ${alertText}`);
    await sleep(1000);
    // Optionally clear fields if needed
    await page.evaluate((userSel, passSel) => {
      document.querySelector(userSel).value = "";
      document.querySelector(passSel).value = "";
    }, selectors.usernameField, selectors.passwordField);
  }
}