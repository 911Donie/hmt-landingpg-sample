# UStudy — School of Hotel Management website

A multi-page university website for a Hotel Management & Hospitality Administration programme.
Built with React, TypeScript, Tailwind CSS v4, Motion, Lucide icons and React Router.

## Run it

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Pages

| Route               | Page                                   |
| ------------------- | -------------------------------------- |
| `/`                 | Home                                   |
| `/about`            | About the online school                 |
| `/hotel-management` | Bachelor of Hotel Management programme |
| `/placements`       | Placements & Careers                   |
| `/admissions`       | Admissions (eligibility, dates, FAQ, enquiry form) |
| `/contact`          | Contact                                |
| `/login`, `/register` | Student log in and registration (preview) |
| `/my-application`   | Logged-in student's admission details (preview) |

## Editing content

Almost all text lives in **`src/data/site.ts`**: university name, address, phone numbers, emails,
programme facts, curriculum, faculty, FAQs, dates, statistics and recruiter names.

The notices, event dates, quotes and facility details are sample content. Things that must never be guessed
(address, phone numbers, faculty names, accreditations, placement figures) are left in
`[square brackets]`. Replace everything with verified information before publishing.

Images are in `public/images/` (Unsplash photos, free to use under the Unsplash licence).
Replace them with your own photography using the same file names. Curriculum thumbnails are in
`public/images/curriculum/`, and the logo is `public/images/ustudy-logo.svg`.

## Enquiry forms

Forms validate fully on the client. Without a backend they **do not send anything**: on success
they show a message and a "Send by email" button that opens a pre-filled email to the admissions
address. To post submissions to a real service (Formspree, a CRM webhook, etc.), set
`ENQUIRY_ENDPOINT` in `src/data/site.ts`; the form will POST JSON to it.

## Student accounts

Registration, log in and applications are a preview: they are stored only in the visitor's browser
(`src/lib/auth.tsx`). Connect a real authentication service there before launch.

## Deployment

This is a static site (`dist/`). Because it uses clean URLs, configure your host to serve
`index.html` for unknown paths (Netlify `_redirects`, Vercel rewrites, Apache/Nginx fallback).
