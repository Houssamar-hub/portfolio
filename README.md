# Houssam Elarsaoui — Portfolio

React, Vite, Tailwind CSS and Framer Motion. The site serves its fonts, portrait and project artwork locally.

Run `npm ci` and `npm run dev` for the local preview. Use `npm run build` to generate `dist` and `npm run preview` to check it.

The [project catalog](./src/data/projects.js) provides the project count, descriptions, technology tags and links. The first four mockups are from the supplied design. Projects without images use labeled concept covers, not screenshots.

The contact form validates input and opens an email draft by default. For direct submission, set `VITE_CONTACT_ENDPOINT` in `.env.local` before starting Vite or building. Use a public form endpoint that accepts multipart POST fields `name`, `email`, `subject`, `message` and returns a successful HTTP status only on acceptance. Never put a secret in a `VITE_` variable.

## License

This project is open source and available under the MIT License.
