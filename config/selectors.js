export default {
  // Login Page
  usernameField: 'input[name="email"]',
  passwordField: 'input[name="password"]',
  recaptchaCheckbox: 'div[class="recaptcha-checkbox-border"]',
  loginButton: 'button[type="submit"]',
  rememberMeCheckbox: 'button[id=":r3:-form-item"]',
  logoutButton: 'div[tabindex="-1"]',
  loginErrorMessage: 'div[class="p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl flex items-center text-red-700 dark:text-red-300 text-sm shadow-sm animate-shake"]',
  errorMessage_email: 'p[id=":r0:-form-item-message"]',
  errorMessage_password: 'p[id=":r1:-form-item-message"]',
  accountIcon: 'button[id="radix-:r5:"]',
  logoutButton: 'div[class="relative flex select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 text-red-500 cursor-pointer"]',  
  passwordValidationErrorMessage: 'p[class="text-sm font-medium text-destructive"]',

  // Profile Page
  profileMenu: 'button[id="radix-:rjv:"]',
  editProfileButton: "#EDIT_PROFILE_SELECTOR",
  nameField: "#NAME_SELECTOR",
  emailField: "#EMAIL_SELECTOR",
  submitProfileButton: "#SUBMIT_PROFILE_SELECTOR",

  // Wallet Page
  walletMenu: "#WALLET_MENU_SELECTOR",
  addExchangeButton: "#ADD_EXCHANGE_SELECTOR",
  addApiKeyButton: "#ADD_API_KEY_SELECTOR",
  apiKeyField: "#API_KEY_SELECTOR",
  apiSecretField: "#API_SECRET_SELECTOR",
  submitWalletButton: "#SUBMIT_WALLET_SELECTOR"
};
