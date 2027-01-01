# Mastery Tutoring

The [homepage](index.html) opens with Orbit and the Paper palette, using the original Stride logo (C). The [angular logos](design/rise/index.html?angular) and [rounded set](design/rise/index.html) have their own previews. Trying a logo in the gallery leaves the release unchanged.

Use **中文** in the header or append `?lang=zh` to open the Simplified Chinese site. **English** switches back. [zh.js](zh.js) contains the translated text and quiz prompts. Keep course IDs and answer keys in the shared English data, and update translations when editing the source copy.

## View or publish the website

For a quick preview, download the repository as a ZIP (GitHub **Code → Download ZIP**), extract it, then open `index.html` in your browser. The local server instructions below are recommended for the most accurate preview.

## Firebase Hosting (masterytutoring.academy)

The new Firebase project [mastery-tutoring](https://console.firebase.google.com/project/mastery-tutoring/overview) is on the free Spark plan, with Hosting provisioned and the domain attached pending DNS verification. Do not enable paid billing without team approval.

To publish the first production release, sign into Firebase with the tutoring team's Google account, then deploy from the repository's root (Node.js 20+ and Git required):

```sh
npx -y firebase-tools@latest login
npx -y firebase-tools@latest deploy --only hosting --project mastery-tutoring
```

The predeploy hook builds `publish/` without the design studio or sample reviews. The first release will appear at [mastery-tutoring.web.app](https://mastery-tutoring.web.app/) after deployment succeeds.

In Namecheap → Domain List → Manage → Advanced DNS, use the exact records returned by Firebase for the apex domain:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 199.36.158.100 |
| TXT | @ | hosting-site=mastery-tutoring |

Replace the old parking A record resolving to `192.64.119.121` if present (or the root URL Redirect record generating it). Keep unrelated mail and verification records intact. Verify in [Firebase Hosting](https://console.firebase.google.com/project/mastery-tutoring/hosting/sites/mastery-tutoring) and wait for Firebase-managed HTTPS. Optionally attach the www subdomain separately and configure a redirect to the root domain.

The homepage, consultation dialog and completed session plan link to the [30-minute Calendly consultation](https://calendly.com/masterytutoringprep/new-meeting). The dialog also offers email and Instagram until a verified Google Form respondent link is configured. Use `?preview-form` to inspect the disabled draft form locally. Keep Firebase deployment credentials out of source control.

## Compare the homepages

Open [comparison mode](http://127.0.0.1:4763/?compare) and select Folio, Varsity or Orbit in the top bar and pick a swatch. Each choice updates the address. [Varsity in Ice](http://127.0.0.1:4763/?compare&look=varsity&color=ice) uses the midnight base. Replay returns to the top and plays the entrance. Reduced motion turns off the entrance and pointer animation.

[looks.js](looks.js) handles choices and animation. [looks.css](looks.css) defines each layout. The normal homepage hides comparison controls. The ZIP excludes fictional reviews. Review all eight colors side by side for [Folio](design/folio-palettes.jpg), [Varsity](design/varsity-palettes.jpg) and [Orbit](design/orbit-palettes.jpg).

## Local preview

From this folder, use one command pair at a time or start the servers in separate terminals.

```sh
node build.mjs
python3 -m http.server 4763 --bind 127.0.0.1 --directory dist
```

```sh
node design/studio.mjs
python3 -m http.server 4771 --bind 127.0.0.1 --directory studio
```

[Release](http://127.0.0.1:4763/) · [Logo studio](http://127.0.0.1:4771/design/rise/index.html?angular)

The site build has no package dependencies and includes local fonts, licenses and artwork. The comparison site includes both logo sets. Run `node package.mjs` for the upload archive. It removes the local review fixtures from `Mastery-Tutoring-site.zip`.

## Editing and review

- [index.html](index.html) has the main copy, navigation, FAQ and planner. [site.js](site.js) holds the courses by grade, the card fan, motion and the planner. [style.css](style.css) handles the responsive layout and reduced motion.
- The session planner stays in memory. For consultation requests, see [one-time Google Forms setup](setup/README.md) and [consultation-config.js](consultation-config.js). Requests must go to a private response store; the preview does not save contact data until a verified respondent URL is supplied. Keep pricing off the site until the team agrees to advertise it.
- Check score claims and the draft K–5 and 6–8 offerings with the tutors before launch. Confirm the three additional AP course listings for Physics 1, Physics C Mechanics and Physics C Electricity & Magnetism. The team credentials and tutor portraits were supplied by the site owner. Awards are listed collectively. Team totals follow the flyers in `marketing/flyer`. HOSA ILC denotes conference participation. The program names follow [HOSA](https://hosa.org/ilc/) and the [American Chemical Society](https://www.acs.org/education/olympiad/prepare-for-exams.html).
- [quiz.js](quiz.js) holds the six practice quizzes. The 20-second overview walks through the selected plan.
- [reviews.js](reviews.js) shows fictional testimonials only in local comparison mode while the real list is empty. Replace `publishedStories` with approved quotes and names before enabling reviews on the public site.
- [Design notes](design/README.md) include prompts, logo rationale and reference links. Each set has a build.mjs script that writes SVGs and the gallery catalog. PNG exports and voting sheets are snapshots.

## Motion and typography

The site respects reduced motion preferences and includes a local copy of [Motion 15.0.3](https://github.com/motiondivision/motion) with its license.

The Stride mark follows the active palette. Folio uses Instrument Serif, Varsity uses Anton and Orbit uses Geist. Subject cards and the study notebook use [local SVG diagrams](assets/diagrams). The [Unsplash photographs](assets/credits.txt) illustrate peer learning. They do not identify Mastery tutors.

## WeChat

The [bilingual poster](marketing/Mastery-WeChat.png), [JPEG](marketing/Mastery-WeChat.jpg) and [caption](marketing/WeChat-caption.txt) are intended for direct sharing from the sender’s WeChat account. They are separate from the website export. Edit [the layout](marketing/wechat.html) and run `node marketing/render.cjs` with Playwright, Chrome and a Simplified Chinese font installed to regenerate both images.
