# vintage-island-website
Website da Vintage Island

## Contact form (Cloudflare Pages)

The contact form is handled by the Pages Function at `functions/api/contact.js` and sends messages through Resend.

Configure these production variables in Cloudflare Pages:

- `RESEND_API_KEY` — Secret containing a Resend API key with email-sending permission.
- `RESEND_FROM_EMAIL` — Text value using a sender address on the verified domain, e.g. `Vintage Island <contact@vintageisland.capital>`.

After changing these variables, redeploy the Pages project so the production Function uses the current configuration.
