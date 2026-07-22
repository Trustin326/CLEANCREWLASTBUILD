const CONFIG = {
  APP_NAME: "CleanCrew Empire™",
  MODE: "demo",
  APPS_SCRIPT_URL: "REPLACE_WITH_GOOGLE_APPS_SCRIPT_WEB_APP_URL",
  CONTACT_EMAIL: "lovelacedpr@gmail.com",
  STRIPE_LINKS: {
    starter: "REPLACE_WITH_STRIPE_STARTER_LINK",
    pro: "REPLACE_WITH_STRIPE_PRO_LINK",
    company: "REPLACE_WITH_STRIPE_COMPANY_LINK",
    reseller: "REPLACE_WITH_STRIPE_RESELLER_LINK",
    deposit: "REPLACE_WITH_STRIPE_DEPOSIT_LINK"
  }
};
window.CONFIG = CONFIG;
const STAFF_WORKFLOW = {
  roles:["owner","admin","staff","client","affiliate"],
  payModes:["Hourly","Per Home","Per Job","Team Split"],
  affiliateDiscountEnabled:true
};
