import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function XSS_Attempt(page) {
  console.log("> Cross-site Scripting (XSS) Attempt");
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

  const xssPayload = `<img src=x onerror=alert('XSS')>`;
  await typeText(page, selectors.usernameField, xssPayload, { delay: 200 });
  await typeText(page, selectors.passwordField, "randomPassword", { delay: 200 });
  await click(page, selectors.loginButton);

  // Wait for error message
  await page.waitForSelector(selectors.loginErrorMessage, { timeout: 5000 });
  const alertText = await page.$eval(selectors.loginErrorMessage, el => el.textContent.trim());
  console.log("  - Frontend alert message:", alertText);
}