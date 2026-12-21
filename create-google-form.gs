/**
 * Tek-Nique DJ Set Planner — builds the Google Form in your account.
 * HOW TO USE: go to script.google.com → New project → delete everything →
 * paste this whole file → click Run (▶) → allow access → check "Execution log" for your links.
 */
function createDJQuestionnaire() {
  const form = FormApp.create('Tek-Nique · Plan Your Set 🎧');
  form.setDescription("Let's build your perfect night. Takes about 5 minutes — the more you share, the better your set.")
      .setProgressBar(true)
      .setCollectEmail(false)
      .setConfirmationMessage("Got it — thank you! I'll review everything and reach out with any questions before your event. 🎧");

  const page = (title, help) => form.addPageBreakItem().setTitle(title).setHelpText(help || '');
  const text = (t, req, help) => form.addTextItem().setTitle(t).setRequired(!!req).setHelpText(help || '');
  const para = (t, req, help) => form.addParagraphTextItem().setTitle(t).setRequired(!!req).setHelpText(help || '');
  const pick = (t, opts, req) => form.addMultipleChoiceItem().setTitle(t).setChoiceValues(opts).setRequired(!!req);
  const multi = (t, opts, help) => form.addCheckboxItem().setTitle(t).setChoiceValues(opts).setHelpText(help || '');
  const scale = (t, lo, hi) => form.addScaleItem().setTitle(t).setBounds(1, 5).setLabels(lo, hi);

  // 1. Basics
  form.addSectionHeaderItem().setTitle('First, the basics');
  text('Your name', true);
  text('Email', true).setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
  text('Phone');
  text('Day-of point person (name + phone)', false, 'Who should I find if something comes up?');

  // 2. Event
  page('What are we celebrating?');
  pick('Event type', ['Wedding','Birthday','Corporate','Graduation','Private party','Club / Bar','Fundraiser / Gala','Other'], true);
  form.addDateItem().setTitle('Event date').setRequired(true);
  text('Expected number of guests');
  form.addTimeItem().setTitle('Music starts');
  form.addTimeItem().setTitle('Music ends');
  text('Venue name & address');
  multi('Setting', ['Indoor','Outdoor','Dance floor','Tight space','Stairs / long load-in']);

  // 3. Crowd
  page("Who's on the dance floor?", 'This is the #1 thing that shapes a great set.');
  multi('Age groups present', ['Kids','Teens','20s','30s','40s','50s','60+']);
  text('Cultural or regional music to include?', false, 'e.g. Afrobeats, Bollywood, Latin, Caribbean, Hora…');
  scale('How much does this crowd dance?', 'Wallflowers', 'All night');

  // 4. Vibe
  page('Set the energy');
  multi('Words that describe the vibe', ['Elegant','Chill','Fun','High-energy','Classy','Nostalgic','Underground','Trendy','Romantic','Wild']);
  scale('Peak energy level', 'Lounge', 'Rave');
  pick('Explicit lyrics?', ['Clean only','Mostly clean','Anything goes'], true);
  pick('How much mic / MC?', ['Announcements only','Light hype','Full MC']);

  // 5. Sound
  page('Genres you love', "Tick everything that fits — I'll blend it.");
  multi('Genres', ['Top 40','Hip-Hop','R&B','Throwbacks (90s/00s)','80s','70s / Disco','Motown / Soul','House','Tech House','EDM','Afrobeats','Amapiano','Reggaeton / Latin','Dancehall','Country','Rock','Pop Punk','Funk','Jazz / Lounge','K-Pop','Bollywood','Gospel']);
  multi('Genres to AVOID', ['Country','EDM','Heavy rap','Rock','Line dances','Slow songs','Latin','Techno']);
  para('Favorite artists or a playlist link', false, 'Spotify / Apple Music links are perfect.');

  // 6. Songs
  page('Must-plays & do-not-plays', 'One per line — "Artist – Title" works best.');
  para('🎯 Must-play songs');
  para('🚫 Do-NOT-play songs');
  pick('Guest requests?', ['Yes, take them','Use your judgment','No requests']);

  // 7. Timeline
  page('Key moments', 'For each moment that applies, list the song and approximate time.');
  ['Guest arrival / cocktail hour','Grand entrance','First dance','Parent dances','Toasts / speeches','Dinner',
   'Cake cutting','Bouquet / garter','Special announcement','Last song / send-off']
    .forEach(m => text(m, false, 'Song (Artist – Title) + time. Leave blank if not happening.'));
  para('Anything else on the schedule?', false, 'Planner contact, run-of-show link, surprises…');

  // 8. Logistics
  page('Help me show up ready');
  form.addTimeItem().setTitle('Earliest load-in / setup time');
  multi('At the venue', ['Power near DJ spot','Covered area','Wi-Fi','Parking close by','Elevator','Noise curfew','House sound system']);
  multi('Interested in', ['Uplighting','Dance-floor lights','Wireless mics','Ceremony audio','Fog / haze','Cold sparks','Photo booth']);
  text('Dress code for me?', false, 'e.g. all black, black tie, themed');

  // 9. Finish
  page('Make it unforgettable');
  para('What would make this night a 10/10 for you?', true);
  para('Any song with a special story behind it?');
  para('Anything else I should know?');

  // Responses go to a Google Sheet automatically
  const sheet = SpreadsheetApp.create('Tek-Nique Set Planner — Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('✅ SEND THIS TO CLIENTS: ' + form.getPublishedUrl());
  Logger.log('✏️ Edit the form:        ' + form.getEditUrl());
  Logger.log('📊 Responses sheet:      ' + sheet.getUrl());
}
