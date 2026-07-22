# SETUP.md

## Google Sheet tabs
USERS, PROFILES, SERVICES, BOOKINGS, JOBS, CLIENTS, QUOTES, INVOICES, PAYMENTS, EXPENSES, PROFIT, STAFF, CLEANER_APPLICATIONS, GALLERY, REVIEWS, MESSAGES, NOTIFICATIONS, CHECKLISTS, INVENTORY, ROUTES, ADS, AD_CAMPAIGNS, AFFILIATES, CLICKS, SALES, WALLETS, WITHDRAWALS, REPORTS, SETTINGS, MARKETING_KIT.

## Apps Script
1. Create a Google Sheet.
2. Extensions → Apps Script.
3. Paste `APPS-SCRIPT-Code.gs`.
4. Run `setupSheets` once.
5. Deploy → New deployment → Web app.
6. Execute as: Me. Access: Anyone.
7. Copy the Web App URL into `config.js`.

## Stripe
Create payment links for each plan, deposits, boosts, tips, reseller, and sponsor. Paste those links into `config.js`.


## Staff Workflow Upgrade
Includes owner/admin/staff/client/affiliate dashboards, cleaner assignments, clock-in/out, staff pay, monthly schedules, home checklists, notes, reviews, and affiliate discounts.


## Global Navigation + Role Access Fix
Every page now has global navigation. Login and Demo are top-right. Demo lets buyers choose a user type. Open Dashboard routes to the selected role. Schedule is owner-only unless delegated by owner. Footer includes contact email for questions: lovelacedpr@gmail.com.
