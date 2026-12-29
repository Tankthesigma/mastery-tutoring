# Connect consultation requests to Google Forms

The public website does not store submissions locally, put student information in GitHub, or advertise a price.

## Quick setup (one time)

1. Sign into the Google account that should own incoming inquiries.
2. Open [Google Forms](https://forms.google.com/) and create a form named **Mastery Tutoring — Free Consultation**. Use the questions and options in `create-google-form.gs` as the checklist. Alternatively, paste that script into a new [Google Apps Script](https://script.google.com/) project and run `createMasteryInquiryForm` once to generate the form, then review it in the editor. Google may request permission to create the form in your account.
3. In Forms, disable the response-summary option, do not require sign-in for responders, and publish it with **Anyone with the link** allowed to respond. Do not make the editor or responses public.
4. In the form's Responses tab, optionally link a new Google Sheet for private tracking. Share editor or Sheet access only with authorized teammates.
5. Copy the published respondent link (not the editor link), and set `googleFormUrl` in `consultation-config.js` to that verified URL.
6. Use a synthetic test inquiry to verify it appears in Responses (and the linked Sheet, if any). Remove the test row/response before launch.

Until a valid Google Forms URL is supplied, the consultation modal displays an explicitly labeled preview and does not accept submissions. Once connected, the modal opens the official Google Forms responder page in a new tab, so contact information never enters the third-party development preview or the static website itself.
