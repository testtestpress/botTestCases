import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function Case_Sensitivity_Check(page) {
  console.log("> Case Sensitivity Check");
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

  // Use correct username but with different case
  console.log("Use correct username but with different case")
  const username = config.CorrectUsername.toUpperCase();
  await typeText(page, selectors.usernameField, username, { delay: 200 });
  await typeText(page, selectors.passwordField, config.CorrectPassword, { delay: 200 });
 
{
  // Wait for the login API response and click login at the same time
     let [response] = await Promise.all([
       page.waitForResponse(res =>
         res.url().includes('https://testing.gotobots.com/api/api/users/signin') && res.request().method() === 'POST'
       ),
       click(page, selectors.loginButton)
     ]);
  
     const apiResponse = await response.json();
       console.log("API response from backend:", apiResponse);
  
      const afterlofinUrl = page.url();
      console.log("  - After login URL:", afterlofinUrl);
      if (afterlofinUrl !== config.baseUrl + "user/dashboard") {
        console.log("  - ❌ Login failed - did not reach dashboard");
      }else { 
      console.log("  - ✅ Login Successful");
      console.log("  - Note: Username is case-insensitive, so login succeed regardless of case.");
      }
      
    }

    {
// Use correct password but with different case
  console.log("Use correct password but with different case")
  await click(page, selectors.accountIcon);
  await sleep(1000);
  await click(page, selectors.logoutButton);
  await sleep(1000);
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
  const checkPassword = config.CorrectPassword.toUpperCase();
  await typeText(page, selectors.usernameField, checkPassword, { delay: 800 });
  await typeText(page, selectors.passwordField, config.CorrectPassword, { delay: 800 });
  sleep(2000);

  let [response] = await Promise.all([
       page.waitForResponse(res =>
         res.url().includes('https://testing.gotobots.com/api/api/users/signin') && res.request().method() === 'POST'
       ),
       click(page, selectors.loginButton)
     ]);
  
     const apiResponse = await response.json();
       console.log("API response from backend:", apiResponse);
  
      const afterlofinUrl = page.url();
      console.log("  - After login URL:", afterlofinUrl);
      if (afterlofinUrl !== config.baseUrl + "user/dashboard") {
        console.log("  - ❌ Login failed - did not reach dashboard");
        console.log("  - Note: Username is case-sensitive");
      }else { 
      console.log("  - ✅ Login Successful");
      
      }
      
    }
}