# La BoO-Sea Luxe — launch and payment checklist

## Current storefront
The React/Vite storefront includes a responsive catalogue, category filters, product search, product detail and size selection, a client-side shopping bag, and a demonstration checkout form.

## Important: demo checkout only
The checkout currently runs in the browser as a demonstration. It does not submit an order to a server, send customer details to the store, calculate delivery, or accept payments. Do not advertise it as live checkout or collect real customer details until the backend is implemented and tested.

## Before accepting real orders
- Confirm product names, descriptions, images, prices, stock and shoe sizes.
- Add the official business email, WhatsApp number and social links.
- Publish delivery, returns/refunds, privacy and terms policies.
- Add a secure backend/API to validate prices and stock, create orders, and store only the information needed to fulfil them.
- Choose a South African payment provider (for example PayFast or Paystack) and follow its current merchant onboarding and integration documentation.
- Create payment sessions on the server. Keep merchant secrets and API keys in server-side environment variables; never place secret keys in React/Vite variables or commit them to GitHub.
- Redirect customers to the provider's hosted checkout or use its approved secure payment flow. Verify payment notifications/webhooks on the server before marking an order as paid.
- Test successful, declined, cancelled and duplicated payment notifications in the provider's test environment before launch.
- Configure HTTPS, backups, access controls and appropriate privacy/data-protection practices.

## Suggested environment configuration
Keep secrets in your hosting provider's server-side environment settings. A local backend .env file should be excluded from Git. Example variable names only:

```env
PAYMENT_PROVIDER=payfast
PAYMENT_MERCHANT_ID=
PAYMENT_MERCHANT_KEY=
PAYMENT_PASSPHRASE=
APP_BASE_URL=
```

These are placeholders, not working credentials. The frontend does not read or need these secret values.

## Suggested next development milestone
Build a small backend (for example Node.js/Express) with endpoints to create an order, initiate a hosted payment, receive and verify provider webhooks, and return an order confirmation. Connect the React checkout to those endpoints only after the server-side flow is implemented.