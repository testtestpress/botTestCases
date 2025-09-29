import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function Special_Characters_In_Password(page) {
  console.log("> Special Characters in Password");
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

  const specialPassword = "!@#$%^&*()_+-=[]{}|;':,.<>/?";
  await typeText(page, selectors.usernameField, config.CorrectUsername, { delay: 200 });
  await typeText(page, selectors.passwordField, specialPassword, { delay: 200 });
  await click(page, selectors.loginButton);
 
        await page.waitForSelector(selectors.passwordValidationErrorMessage, { timeout: 5000 });
            // Get the message text
            const alertText = await page.$eval(selectors.passwordValidationErrorMessage, el => el.innerText.trim());
            console.log("Frontend alert message:", alertText);
   
       const afterlofinUrl = page.url();
       console.log("  - After login URL:", afterlofinUrl);
       if (afterlofinUrl !== config.baseUrl + "user/dashboard") {
         console.log("  - ❌ Login failed - did not reach dashboard");
       }else { 
       console.log("  - ✅ Login Successful");
       
       }


}