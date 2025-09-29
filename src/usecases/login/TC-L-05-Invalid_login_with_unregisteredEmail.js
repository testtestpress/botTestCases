import fs from "fs";
import path from "path";
import config from "../../../config/config.js";
import selectors from "../../../config/selectors.js";
import { click, typeText, sleep} from "../../helpers/actions.js";

export default async function Invalid_login_with_unregisteredEmail(page) {
  console.log("> Verify login with unregistered Email");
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

  const screenshotDir = path.resolve("reports/screenshots");
if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}
try {
  await page.waitForSelector(selectors.usernameField, { timeout: 10000 });
  await page.waitForSelector(selectors.passwordField, { timeout: 10000 });
} catch (err) {
  console.error("  - ❌ One or more selectors not found on the page");
  await page.screenshot({ path: path.join(screenshotDir, "login_selector_error.png") });
  console.log("  - Screenshot saved as", path.join(screenshotDir, "login_selector_error.png"));
  throw err;
}
  await typeText(page, selectors.usernameField, config.Unregistered_username,({delay: 600}));
  await typeText(page, selectors.passwordField, config.Unregistered_password,({delay: 600}));
  await click(page, selectors.rememberMeCheckbox, ({delay: 200}));
  await sleep(2000); // pause before clicking login


  // Wait for the login API response and click login at the same time
      const [response] = await Promise.all([
        page.waitForResponse(res =>
          res.url().includes('https://testing.gotobots.com/api/api/users/signin') && res.request().method() === 'POST'
        ),
        click(page, selectors.loginButton)
      ]);
    await sleep(2000);
      // Get the JSON response body
      const apiResponse = await response.json();
      console.log("API response from backend:", apiResponse);
      // Wait for the alert/message to appear
     await sleep(1000);
      const afterlofinUrl = page.url();
      console.log("  - After login URL:", afterlofinUrl);
        
  if (afterlofinUrl !== config.baseUrl + "user/dashboard") {
    console.log("  - ❌ Login failed - did not reach dashboard");
  }else { 

  console.log("  - ✅ Login Successful");
  }
}

