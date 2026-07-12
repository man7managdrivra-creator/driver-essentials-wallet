# Driver Essentials Wallet

A GitHub Pages-ready static demo app for a Kathmandu Valley driver wallet and rewards system inspired by a Yango Nepal-style operation flow.

This is a frontend prototype only. It uses browser `localStorage` for demo data. For a real launch with real driver money, merchant settlement, QR validation, and admin control, connect it to a secure backend such as Firebase, Supabase, Laravel/MySQL, Node/PostgreSQL, or Django.

## What this app includes

- Driver App
  - Reward balance
  - Top-up balance
  - Locked bonus
  - Completed ride simulator
  - Partner-fee-based reward calculation
  - Monthly essentials target
  - Reward redemption
  - Partner map-style locator
  - Redeem code / QR simulation
  - Transaction history

- Admin Portal
  - Set partner fee percentages
  - Set reward share percentages
  - Set coin value and redemption limits
  - Add manual company top-up
  - Add reward bonus / locked bonus
  - Add, pause, and delete partners
  - Create offers
  - View liability and settlement reports
  - Export JSON / CSV

- Partner Portal
  - Enter redeem code
  - Confirm driver redemption
  - Generate partner settlement amount
  - View today’s redemptions
  - Mark settlement as paid in demo

## Business logic used

Reward value is calculated from the partner fee:

```text
Partner fee = ride fare × partner fee %
Reward value = partner fee × reward share %
Office income = partner fee - reward value
```

Example:

```text
Ride fare: Rs. 100
Partner fee: 3% = Rs. 3
Reward share: 15% of partner fee = Rs. 0.45
Office keeps: Rs. 2.55
```

The app also separates balances:

```text
Reward Balance = earned from rides/offers
Top-up Balance = added by company after driver payment verification
Locked Bonus = bonus not approved/unlocked yet
```

This is important because reward balance is company cost, while top-up balance is driver-deposited value.

## Files

```text
index.html
styles.css
app.js
README.md
```

## How to run locally

Open `index.html` directly in any modern browser.

No npm, no backend, no build step, no installation.

## How to deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload these files to the root of the repo:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Save.
6. Open the GitHub Pages link after deployment.

## Important production notes

Do not use this static version for real money. A real system must include:

- Driver login
- Admin login
- Merchant login
- Secure database
- Backend-controlled wallet balances
- Server-side QR/code validation
- Audit logs
- Fraud detection
- Settlement approval workflow
- Payment reference verification
- API integration for maps, SMS, eSewa/Khalti/bank, or accounting if needed

## Suggested next backend upgrade

For a fast pilot, use Firebase or Supabase:

- `drivers`
- `wallets`
- `rides`
- `transactions`
- `partners`
- `redemption_codes`
- `settlements`
- `offers`
- `settings`
- `admins`
- `merchant_users`

## Design direction

- Minimal red, black, white theme
- Soft cards and shadows
- Mobile-first app style
- Kathmandu Valley partner redemption focus
- Simple language for drivers
- Detailed controls for admin
