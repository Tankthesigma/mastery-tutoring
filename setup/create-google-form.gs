// Run this ONCE from a new, owner-controlled Google Apps Script project.
// It creates an unpublished Google Form. Responses remain private to the owner.
// No external HTTP requests, email transmission, deployment, or public sheet sharing.
function createMasteryInquiryForm() {
  const props = PropertiesService.getScriptProperties();
  const existingFormId = props.getProperty('MASTERY_FORM_ID');
  if (existingFormId) {
    const existing = FormApp.openById(existingFormId);
    console.log('Edit form: ' + existing.getEditUrl());
    console.log('Responder URL: ' + existing.getPublishedUrl());
    return;
  }
  const form = FormApp.create('Mastery Tutoring — Free Consultation', false);
  props.setProperty('MASTERY_FORM_ID', form.getId());
  form.setDescription('Request a free initial consultation. A parent or guardian should complete this form on behalf of a student under 18; adult learners can submit for themselves. We will use your contact information to respond to this tutoring inquiry. Please avoid sharing sensitive information or school records.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setPublishingSummary(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage('Thank you! Your inquiry has been received. The Mastery Tutoring team will contact you about arranging your free consultation. No time has been reserved yet.');

  form.addTextItem().setTitle('Parent/guardian or adult learner name').setRequired(true);
  form.addTextItem().setTitle('Contact email').setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().setHelpText('Enter a valid email address.').build());
  form.addTextItem().setTitle('Contact phone (optional)').setRequired(false);
  form.addTextItem().setTitle('Student’s first name (optional)').setRequired(false);
  form.addMultipleChoiceItem().setTitle('School level').setChoiceValues([
    'Elementary school (K–5)', 'Middle school (6–8)', 'High school (9–12)', 'Other / not sure'
  ]).setRequired(true);
  form.addCheckboxItem().setTitle('Which services interest you?').setChoiceValues([
    'SAT Math', 'SAT Reading & Writing', 'ACT / PSAT', 'AP exam preparation',
    'School subjects & enrichment', 'AMC / AIME / math contests',
    'Olympiads / Science Bowl', 'Coding / USACO', 'Science fair / independent projects',
    'Summer program applications', 'Writing / essay feedback', 'Not sure yet / something else'
  ]).setRequired(true);
  form.addListItem().setTitle('Preferred tutor (optional)').setChoiceValues([
    'No preference', 'Ezra Weng', 'Tanmay Vasudeva', 'Matthew Chen', 'Caroline Liu'
  ]).setRequired(false);
  form.addParagraphTextItem().setTitle('What would you like to discuss? (optional)')
    .setHelpText('Tell us about a subject, upcoming test, competition, project, application or other goal. Do not include medical information or other sensitive details.')
    .setRequired(false);
  form.addCheckboxItem().setTitle('Contact permission').setChoiceValues([
    'I am an adult learner or parent/guardian and agree to be contacted about this inquiry.'
  ]).setRequired(true);

  console.log('Edit form: ' + form.getEditUrl());
  console.log('Responders: ' + form.getPublishedUrl());
  console.log('Review questions, make responder access anyone with the link, then publish from the Forms editor. Keep editing access and response data private.');
}
