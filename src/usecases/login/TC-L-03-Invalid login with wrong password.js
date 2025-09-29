import config from "../../../config/config.js";
import selectors from "../../../config/selectors.js";
import { click, typeText, sleep} from "../../helpers/actions.js";

export default async function Invalid_Login_With_Wrong_Password (page) {
  console.log("> Verify Login With Wrong Password");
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

  await typeText(page, selectors.usernameField, config.CorrectUsername,({delay: 6000}));
    await typeText(page, selectors.passwordField, config.IncorrectPassword,({delay: 6000}));
    await click(page, selectors.rememberMeCheckbox, ({delay: 200}));
    await sleep(1000); // pause before clicking login
  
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
    await page.waitForSelector(selectors.loginErrorMessage, { timeout: 5000 });
    // Get the message text
    const alertText = await page.$eval(selectors.loginErrorMessage, el => el.innerText.trim());
    console.log("Frontend alert message:", alertText);
  
    const afterlofinUrl = page.url();
    console.log("  - After login URL:", afterlofinUrl);
    if (afterlofinUrl !== config.baseUrl + "user/dashboard") {
      console.log("  - ❌ Login failed - did not reach dashboard");
    }else { 
    console.log("  - ✅ Login Successful");
    }
  }
  