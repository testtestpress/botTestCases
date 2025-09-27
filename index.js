import { launchBrowser, closeBrowser } from "./src/helpers/browser.js";
import config from "./config/config.js";

import Verify_Login_Valid_Credentials from "./src/usecases/login/TC-L-01-Verify_Login_Valid-credentials.js";
import Invalid_Login_With_Wrong_Username from "./src/usecases/login/TC-L-02-Invalid login with wrong username.js";
import Invalid_Login_With_Wrong_Password from "./src/usecases/login/TC-L-03-Invalid login with wrong password.js";
import Empty_email_and_password from "./src/usecases/login/TC-L-04-Empty_email_and_password.js";
import Invalid_login_with_unregisteredEmail from "./src/usecases/login/TC-L-05-Invalid_login_with_unregisteredEmail.js";
import Password_Field_Masked from "./src/usecases/login/TC-L-06-passwordField_accepts_masked_input.js";
import SQL_Injection_Attempt from "./src/usecases/login/TC-L-07-SQL_injection_attempt_in_email.js";
import XSS_Attempt from "./src/usecases/login/TC-L-08-crossSite_scripting(XSS)_attempt.js";
import Multiple_Invalid_Attempts from "./src/usecases/login/TC-L-09-Force_multiple_invalid_attempts.js";
import Invalid_Email_Format from "./src/usecases/login/TC-L-10-Invalid_email_format.js";
import Case_Sensitivity_Check from "./src/usecases/login/TC-L-11-Case_sensitivity_check.js";
import Special_Characters_In_Password from "./src/usecases/login/TC-L-12-specialCharacters_in_password.js";
import Copy_Paste_In_Password_Field from "./src/usecases/login/TC-L-13-Copy_paste_in_passwordField.js";
import Accessibility_Check_Screen_Readers from "./src/usecases/login/TC-L-14-Accessibility_check_for_screenReaders.js";
import Network_Disconnection_During_Login from "./src/usecases/login/TC-L-15-Network_disconnection_during_login.js";

(async () => {

 
  let browser = await launchBrowser(false);
  let page = await browser.newPage();

//    // Verify_Login_Valid_Credentials
//   await Verify_Login_Valid_Credentials(page);
//   await page.close();
//   await closeBrowser(browser);

//   // Invalid_Login_With_Wrong_Username
//   browser = await launchBrowser(false);
//   page = await browser.newPage();
//   await Invalid_Login_With_Wrong_Username(page);
//   await page.close();
//   await closeBrowser(browser);

//   // Invalid_Login_With_Wrong_Password(page);

//   browser = await launchBrowser(false);
//   page = await browser.newPage();
//   await Invalid_Login_With_Wrong_Password(page);
//   await page.close();
//   await closeBrowser(browser);


//    // Empty_email_and_password(page);

//   browser = await launchBrowser(false);
//   page = await browser.newPage();
//   await Empty_email_and_password(page);
//   await page.close();
//   await closeBrowser(browser);

// // Invalid_login_with_unregisteredEmail(page);

//   browser = await launchBrowser(false);
//   page = await browser.newPage();
//   await Invalid_login_with_unregisteredEmail(page);
//   await page.close();
//   await closeBrowser(browser);

//   // Password_Field_Masked(page);

//   browser = await launchBrowser(false);
//   page = await browser.newPage();
//   await Password_Field_Masked(page);
//   await page.close();
//   await closeBrowser(browser);

//   // SQL_Injection_Attempt(page);

//   browser = await launchBrowser(false);
//   page = await browser.newPage();
//   await SQL_Injection_Attempt(page);
//   await page.close();
//   await closeBrowser(browser);

//   // crossSite_scripting_attempt(page);

//   browser = await launchBrowser(false);
//   page = await browser.newPage();
//   await XSS_Attempt(page);
//   await page.close();
//   await closeBrowser(browser);

//   // force_multiple_login_attempt(page);

//   browser = await launchBrowser(false);
//   page = await browser.newPage();
//   await Multiple_Invalid_Attempts(page);
//   await page.close();
//   await closeBrowser(browser);

  //invalid_email_format(page);
  
  browser = await launchBrowser(false);
  page = await browser.newPage();
  await Invalid_Email_Format(page);
  await page.close();
  await closeBrowser(browser);

  // case_sensitivity_check(page);

  browser = await launchBrowser(false);
  page = await browser.newPage();
  await Case_Sensitivity_Check(page);
  await page.close();
  await closeBrowser(browser);
  
  // specialCharacters_in_password(page);
  browser = await launchBrowser(false);
  page = await browser.newPage();
  await Special_Characters_In_Password(page);
  await page.close();
  await closeBrowser(browser);
  
  // copy_paste_in_passwordField(page);
  browser = await launchBrowser(false);
  page = await browser.newPage();
  await Copy_Paste_In_Password_Field(page);
  await page.close();
  await closeBrowser(browser);

  // accessibility_check_for_screenReaders(page);
  browser = await launchBrowser(false);
  page = await browser.newPage();
  await Accessibility_Check_Screen_Readers(page);
  await page.close();
  await closeBrowser(browser);
  
  // network_disconnection_during_login(page);
  browser = await launchBrowser(false);
  page = await browser.newPage();
  await Network_Disconnection_During_Login(page);
  await page.close();
  await closeBrowser(browser);

  // // PROFILE
  // page = await browser.newPage();
  // await profilePositive(page);
  // await page.close();

  // page = await browser.newPage();
  // await profileNegative(page);
  // await page.close();

  // page = await browser.newPage();
  // await profileEdge(page);
  // await page.close();

  // // WALLET
  // await walletPositive(page);
  // await walletNegative(page);
  // await walletEdge(page);

  
})();
