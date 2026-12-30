# Houssam Elarsaoui — Portfolio

React, Vite, Tailwind CSS and Framer Motion. The site serves its fonts, portrait and project artwork locally.

Run `npm ci` and `npm run dev` for the local preview. Use `npm run build` to generate `dist` and `npm run preview` to check it.

The [project catalog](./src/data/projects.js) provides the project count, descriptions, technology tags and links. The first four mockups are from the supplied design. Projects without images use labeled concept covers, not screenshots.

## Contact delivery

1. In Formspree, create a form, set `houssamelarsaoui@gmail.com` as the notification recipient and verify the address. Enable spam filtering in the dashboard.
2. Copy the public endpoint from the form's Integration tab. In the project root, create `.env.local` with `VITE_CONTACT_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID`, replacing the example URL with the copied endpoint. Never use a private key in a `VITE_` variable.
3. Restart `npm run dev`. For production, set the same variable in the hosting project's build environment, then rebuild and redeploy. Send one test inquiry and check both the form dashboard and the recipient inbox.

The form sends multipart `name`, `email`, `subject` (project type), `budget`, `message` and an empty `_gotcha` honeypot. A compatible endpoint must return HTTP 2xx and JSON with `ok: true` or `success: true` only on acceptance. Acceptance is not an inbox receipt. Without an endpoint, visitors can open a prefilled email draft and send it themselves; the site never reports this as a successful submission.

## License

This project is open source and available under the MIT License.
