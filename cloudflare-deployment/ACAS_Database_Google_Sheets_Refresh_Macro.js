/**
 * ==============================================================================
 * ADITANAR COLLEGE OF ARTS AND SCIENCE (ACAS) • GOOGLE SHEETS AUTOMATION & BACKEND
 * ACAS_Database: Table of Contents, Real-time Bidirectional Sync & Webhook Engine
 * Spreadsheet ID: 1kb5evp0rJCDh-9uXPKcTJ4wVV74dmRvFxgZ49HV1cGY
 * Drive Path: My Drive > VIRA > Apps > Databases > Alumni > ACAS > ACAS_Database
 * ==============================================================================
 * 
 * INSTRUCTIONS TO INSTALL IN GOOGLE SHEETS (1-Minute Setup):
 * 1. Open your "ACAS_Database" in Google Sheets:
 *    https://docs.google.com/spreadsheets/d/1kb5evp0rJCDh-9uXPKcTJ4wVV74dmRvFxgZ49HV1cGY/edit
 * 2. In the top menu bar, click: "Extensions" > "Apps Script".
 * 3. Delete any default code in Code.gs, and paste this ENTIRE file contents.
 * 4. Click the Save icon (💾 or Ctrl + S).
 * 5. Return to your Google Sheet and reload the page (F5 or Ctrl + R).
 * 6. You will now see a custom menu: "🔄 ACAS Tools" right in the menu bar!
 * 7. To enable 2-WAY INSTANT WRITE BACK (App -> Google Sheet):
 *    a. In Apps Script, click "Deploy" > "New deployment".
 *    b. Click the gear icon (⚙️) > select "Web app".
 *    c. Description: "ACAS Live Two-Way Cloud Sync Bridge".
 *    d. Execute as: "Me (veerabagu1008@gmail.com)".
 *    e. Who has access: "Anyone".
 *    f. Click "Deploy", approve permissions, and copy the Web App URL (starts with https://script.google.com/macros/s/.../exec).
 *    g. Open ACAS Web Portal > Login to Super Admin (Password: vira) > Paste the URL in "Google Apps Script Web App URL" & click "Save & Connect Webhook"!
 * ==============================================================================
 */

/**
 * Automatically creates the custom "🔄 ACAS Tools" menu when the spreadsheet opens.
 */
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🔄 ACAS Tools')
    .addItem('🔄 Refresh Table of Contents & Metrics', 'refreshTableOfContents')
    .addSeparator()
    .addItem('💬 Create / Setup "Chat" Tab', 'setupChatTab')
    .addItem('📱 Create / Setup "Mobile_Auth_Registry" Tab', 'setupMobileAuthRegistryTab')
    .addItem('📅 Create / Setup "Event_RSVP" Tab', 'setupEventRsvpTab')
    .addItem('❤️ Create / Setup "Donations_&_Giving" Tab', 'setupDonationsTab')
    .addItem('💼 Create / Setup "Job_Board" Tab', 'setupJobBoardTab')
    .addItem('💼 Create / Setup "Job_Opportunities" Tab', 'setupJobOpportunitiesTab')
    .addItem('⭐ Create / Setup "Feedback" Tab', 'setupFeedbackTab')
    .addItem('📑 Create / Setup "Daily_Log" Tab', 'setupDailyLogTab')
    .addItem('🧹 Prune Irrelevant & Duplicate Daily Logs', 'pruneDailyLog')
    .addItem('🗑️ Clear Daily Log Entries', 'clearDailyLog')
    .addSeparator()
    .addItem('📋 Go to Table of Contents', 'goToTableOfContents')
    .addItem('👥 Go to Alumni Directory', 'goToAlumniDirectory')
    .addItem('🎓 Go to Batches & Coordinators', 'goToBatches')
    .addItem('✨ Go to Memories & Tributes', 'goToMemories')
    .addItem('🤝 Go to Mentorship Tracks', 'goToMentorship')
    .addItem('🏛️ Go to Patron Overview', 'goToPatronOverview')
    .addItem('💬 Go to Chat Log', 'goToChatLog')
    .addItem('📱 Go to Mobile Auth Registry', 'goToMobileAuthRegistry')
    .addItem('📅 Go to Event RSVP', 'goToEventRsvp')
    .addItem('❤️ Go to Donations & Giving', 'goToDonations')
    .addItem('💼 Go to Job Board', 'goToJobBoard')
    .addItem('⭐ Go to Feedback & Reviews', 'goToFeedbackTab')
    .addItem('📜 Go to Daily Log', 'goToDailyLog')
    .addSeparator()
    .addItem('🕒 Update Refresh Timestamp', 'updateRefreshTimestamp')
    .addItem('✉️ Verify / Sync Contact Email', 'verifyContactEmail')
    .addToUi();
}

/**
 * 1-Click Refresh Function:
 * Forces re-evaluation of all COUNTA & COUNTIF summary metrics on Table_of_Contents,
 * updates the live sync timestamp, and flushes spreadsheet cache.
 */
function refreshTableOfContents() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  
  if (!tocSheet) {
    SpreadsheetApp.getUi().alert('Notice: Sheet "Table_of_Contents" was not found.');
    return;
  }

  // 1. Re-apply verified formulas for KPI summary cards
  tocSheet.getRange('A6').setFormula("=COUNTA('Alumni_Directory'!D6:D350)");
  tocSheet.getRange('C6').setFormula("=COUNTIF('Alumni_Directory'!T6:T350, \"Yes\")");
  tocSheet.getRange('D6').setFormula("=COUNTA('Memories_&_Tributes'!B6:B60)");
  tocSheet.getRange('E6').setFormula("=COUNTA('Mobile_Auth_Registry'!C6:C100)");
  tocSheet.getRange('F6').setFormula("=COUNTA('Chat'!A6:A500)");

  // 1b. Connect Clickable Navigation Link to Feedback tab (B21)
  try {
    var fbSheet = ss.getSheetByName('Feedback');
    if (fbSheet) {
      var fbGid = fbSheet.getSheetId();
      var fbBtnCell = tocSheet.getRange('B21');
      fbBtnCell.setFormula('=HYPERLINK("#gid=' + fbGid + '", "👉 Open Feedback & Reviews")');
      try {
        var rt = SpreadsheetApp.newRichTextValue()
          .setText("👉 Open Feedback & Reviews")
          .setLinkUrl("#gid=" + fbGid)
          .build();
        fbBtnCell.setRichTextValue(rt);
      } catch (e) {}
    }
  } catch (err) {}

  // 2. Update Live Timestamp on Row 7
  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var formattedTime = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss");
  tocSheet.getRange('A7').setValue('🔄 Status: Live Auto-Sync Active • Refreshed: ' + formattedTime + ' IST (All 11 Modules & Formulas Recalculated)');

  // 3. Flush to ensure immediate visual recalculation in browser
  SpreadsheetApp.flush();

  // 4. Toast notification to user
  ss.toast('Table of Contents metrics and formulas refreshed successfully!', '🔄 ACAS_Database', 4);
}

/**
 * Creates and formats the "Daily_Log" tab in Google Sheets automatically.
 */
function setupDailyLogTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  if (!sheet) {
    sheet = ss.insertSheet('Daily_Log');
  }

  sheet.getRange('A1:G1').merge();
  sheet.getRange('A1').setValue('ADITANAR COLLEGE OF ARTS AND SCIENCE (ACAS) • DAILY LOG & AUDIT TRAIL')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:G2').merge();
  sheet.getRange('A2').setValue('ACAS_Database Daily Change Logs, Master Synchronization & Security Audit Records')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:G3').merge();
  sheet.getRange('C3').setValue('💡 Reference: All administrative modifications, alumni roster syncs, and security revisions are recorded here.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#0f172a').setBackground('#e0f2fe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    'Log ID', 'Timestamp (IST)', 'Operator / Role', 'Action Category',
    'Target Sheet / Module', 'Detailed Description & Modifications', 'Sync Status'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(11).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle')
    .setWrap(true);
  sheet.setRowHeight(5, 28);

  sheet.autoResizeColumns(1, headers.length);
  sheet.activate();
  ss.toast('Daily_Log tab initialized successfully!', 'ACAS_Database', 5);
}

/**
 * Creates and formats the "Mobile_Auth_Registry" tab in Google Sheets.
 */
function setupMobileAuthRegistryTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Mobile_Auth_Registry');
  if (!sheet) {
    sheet = ss.insertSheet('Mobile_Auth_Registry');
  }

  sheet.getRange('A1:I1').merge();
  sheet.getRange('A1').setValue('ADITANAR COLLEGE OF ARTS AND SCIENCE (ACAS) • ALUMNI MOBILE AUTHENTICATION & IDENTITY REGISTRY')
    .setFontFamily('Calibri').setFontSize(13).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:I2').merge();
  sheet.getRange('A2').setValue('Virapandianpatnam, Tiruchendur • Instant OTP-Verified Mobile Logins & Cloud Registry')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 22);

  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:I3').merge();
  sheet.getRange('C3').setValue('💡 Reference: All mobile numbers verified through OTP authentication are logged here with live identity linkage.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#0f172a').setBackground('#e0f2fe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    "Log ID", "Verified Timestamp (IST)", "Mobile Number (E.164)", "Country Code",
    "Authentication Status", "Alumni ID", "Registered Full Name", "Batch & Degree", "Database Sync State"
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(11).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(5, 28);

  sheet.autoResizeColumns(1, headers.length);
  sheet.activate();
  ss.toast('Mobile_Auth_Registry tab initialized successfully!', 'ACAS_Database', 4);
}

/**
 * Creates and formats the "Chat" tab in Google Sheets for Conference & Live Chat Stream.
 */
function setupChatTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Chat');
  if (!sheet) {
    sheet = ss.insertSheet('Chat');
  }

  sheet.getRange('A1:K1').merge();
  sheet.getRange('A1').setValue('ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • ALUMNI LIVE CHAT & CONFERENCE ARCHIVE')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:K2').merge();
  sheet.getRange('A2').setValue('ACAS_Database Live Chat Stream • Instant Cloud Synchronization with Web Portal Conference & Chat')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:K3').merge();
  sheet.getRange('C3').setValue('💡 Reference: All messages sent across alumni channels (#acas-general, #science-faculty, etc.) and live meeting halls sync here in real time.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#0f172a').setBackground('#e0f2fe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    'Message ID', 'Timestamp (IST)', 'Channel / Room', 'Sender Name', 'Sender Role / Degree',
    'Sender Mobile / Badge', 'Message Content / Text', 'Media / Attachment Type', 'Reply To',
    'Anti-Deletion / Audit Status', 'Cloud Sync State'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(11).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle')
    .setWrap(true);
  sheet.setRowHeight(5, 28);

  sheet.autoResizeColumns(1, headers.length);
  sheet.activate();
  ss.toast('Chat tab initialized successfully!', 'ACAS_Database', 4);
}

/**
 * Creates and formats the "Event_RSVP" tab in Google Sheets.
 */
function setupEventRsvpTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Event_RSVP');
  if (!sheet) {
    sheet = ss.insertSheet('Event_RSVP');
  }

  sheet.getRange('A1:K1').merge();
  sheet.getRange('A1').setValue('ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • DIAMOND JUBILEE & REUNION EVENT RSVP')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:K2').merge();
  sheet.getRange('A2').setValue('Master Registrations for Diamond Jubilee Meet 2026, Alumni Day & Annual Department Symposia')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 22);

  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:K3').merge();
  sheet.getRange('C3').setValue('💡 Reference: All RSVPs submitted for on-campus reunions and virtual webinars sync live into this registry.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#0f172a').setBackground('#e0f2fe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    "RSVP ID", "Event Title", "Event Date", "Alumnus Full Name", "Degree & Batch",
    "Mobile / WhatsApp", "Email Address", "Attendance Mode", "Accompanying Guests",
    "Dietary Preference", "RSVP Status"
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(11).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(5, 28);

  sheet.autoResizeColumns(1, headers.length);
  sheet.activate();
  ss.toast('Event_RSVP tab initialized successfully!', 'ACAS_Database', 4);
}

/**
 * Creates and formats the "Donations_&_Giving" tab in Google Sheets.
 */
function setupDonationsTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Donations_&_Giving');
  if (!sheet) {
    sheet = ss.insertSheet('Donations_&_Giving');
  }

  sheet.getRange('A1:J1').merge();
  sheet.getRange('A1').setValue('ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • ALUMNI ENDOWMENT, SCHOLARSHIPS & GIVING BACK')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:J2').merge();
  sheet.getRange('A2').setValue('Student Scholarships, Library Endowment, Science Lab Modernization & Sports Coaching Funds')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 22);

  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:J3').merge();
  sheet.getRange('C3').setValue('💡 Reference: All philanthropic pledges, student financial aid contributions, and endowment receipts are documented here.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#0f172a').setBackground('#e0f2fe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    "Contribution ID", "Date", "Donor Full Name", "Degree & Batch", "Contribution Category",
    "Target Endowment / Purpose", "Pledged Amount (INR)", "Payment / Transaction Ref",
    "Public Wall Recognition", "Receipt & Audit Status"
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(11).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(5, 28);

  sheet.autoResizeColumns(1, headers.length);
  sheet.activate();
  ss.toast('Donations_&_Giving tab initialized successfully!', 'ACAS_Database', 4);
}

/**
 * Creates and formats the "Job_Board" tab in Google Sheets.
 */
function setupJobBoardTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Job_Board');
  if (!sheet) {
    sheet = ss.insertSheet('Job_Board');
  }

  sheet.getRange('A1:K1').merge();
  sheet.getRange('A1').setValue('ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • CAREER OPPORTUNITIES & JOB REFERRAL BOARD')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:K2').merge();
  sheet.getRange('A2').setValue('Alumni-Sponsored Placements, Corporate Referrals, IT Software & Professional Opportunities')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 22);

  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:K3').merge();
  sheet.getRange('C3').setValue('💡 Reference: All alumni job postings, hiring opportunities, and student placement referrals are archived here.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#0f172a').setBackground('#e0f2fe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    "Job ID", "Date Posted", "Job Title", "Hiring Organization / Company", "Work Location",
    "Domain / Stream", "Experience Required", "Contact / Referral Alumnus", "Alumnus Batch & Email",
    "Application Link / WhatsApp", "Status"
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(11).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(5, 28);

  sheet.autoResizeColumns(1, headers.length);
  sheet.activate();
  ss.toast('Job_Board tab initialized successfully!', 'ACAS_Database', 4);
}

// Navigation Jump Shortcuts
function goToTableOfContents() { activateSheet_('Table_of_Contents', 'A1'); }
function goToAlumniDirectory() { activateSheet_('Alumni_Directory', 'A5'); }
function goToBatches() { activateSheet_('Batches_&_Coordinators', 'A5'); }
function goToMemories() { activateSheet_('Memories_&_Tributes', 'A5'); }
function goToMentorship() { activateSheet_('Mentorship_Tracks', 'A5'); }
function goToPatronOverview() { activateSheet_('Patron_&_Portal_Overview', 'A1'); }
function goToDailyLog() { activateSheet_('Daily_Log', 'A5'); }
function goToChatLog() { activateSheet_('Chat', 'A5'); }
function goToMobileAuthRegistry() { activateSheet_('Mobile_Auth_Registry', 'A5'); }
function goToEventRsvp() { activateSheet_('Event_RSVP', 'A5'); }
function goToDonations() { activateSheet_('Donations_&_Giving', 'A5'); }
function goToJobBoard() { activateSheet_('Job_Board', 'A5'); }
function goToFeedbackTab() { activateSheet_('Feedback', 'A5'); }

/**
 * 1-Click Setup: Creates and styles the "Feedback" Tab in ACAS_Database
 */
function setupFeedbackTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedback');
  
  if (!sheet) {
    sheet = ss.insertSheet('Feedback');
  }

  // Title Banners
  sheet.getRange('A1:N1').merge();
  sheet.getRange('A1').setValue('ADITANAR COLLEGE OF ARTS & SCIENCE • ALUMNI WEBAPP COMMUNITY FEEDBACK & REVIEWS REGISTRY')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:N2').merge();
  sheet.getRange('A2').setValue('Aditanar College of Arts & Science, Tiruchendur | Live Portal Reviews, Ratings & Threaded Community Discussion Log')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef3c7')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  // Return button / Navigation tip
  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#fef3c7')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:N3').merge();
  sheet.getRange('C3').setValue('💡 Reference: All webapp ratings, user reviews, threaded community replies, and attached Google Drive files are recorded here.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#0f172a').setBackground('#e0f2fe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  // Headers (Row 5)
  var headers = [
    'Feedback / Reply ID', 'Logged Timestamp (IST)', 'Entry Type', 'Parent Feedback ID',
    'Author Name', 'Author Role / Status', 'Alumni ID', 'Degree & Batch',
    'Star Rating (1-5)', 'Category / Topic', 'Review / Reply Content', 'Helpful Upvotes', 'Verification State',
    'Media Attachments (Google Drive URLs)'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(11).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle')
    .setWrap(true);
  sheet.setRowHeight(5, 28);

  // Set column widths
  var colWidths = [140, 160, 120, 140, 180, 160, 140, 180, 120, 180, 380, 110, 140];
  for (var i = 0; i < colWidths.length; i++) {
    sheet.setColumnWidth(i + 1, colWidths[i]);
  }

  // Freeze top 5 rows
  sheet.setFrozenRows(5);

  SpreadsheetApp.flush();
  ss.toast('Sheet "Feedback" is ready for real-time reviews & threaded discussions!', '⭐ ACAS Setup', 4);
}

/**
 * Interactive Sheet Navigation Event Handler (1-click TOC jumps)
 */
function onSelectionChange(e) {
  try {
    var range = e.range;
    var sheet = range.getSheet();
    if (sheet.getName() === 'Table_of_Contents') {
      var row = range.getRow();
      var col = range.getColumn();
      if (col === 2 || col === 1) {
        if (row === 21) goToFeedbackTab();
        else if (row === 10) goToAlumniDirectory();
        else if (row === 11) goToBatches();
        else if (row === 12) goToMemories();
        else if (row === 13) goToMentorship();
        else if (row === 14) goToPatronOverview();
        else if (row === 15) goToDailyLog();
        else if (row === 16) goToChatLog();
        else if (row === 17) goToMobileAuthRegistry();
        else if (row === 18) goToEventRsvp();
        else if (row === 19) goToDonations();
        else if (row === 20) goToJobBoard();
      }
    }
  } catch (err) {}
}

function activateSheet_(name, cell) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (sheet) {
    ss.setActiveSheet(sheet);
    if (cell) sheet.getRange(cell).activate();
  }
}

/**
 * Option to clear daily logs in Google Sheet and record an audit reset marker.
 */
function clearDailyLog() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  if (!sheet) {
    SpreadsheetApp.getUi().alert('Daily_Log tab was not found.');
    return;
  }
  var ui = SpreadsheetApp.getUi();
  var res = ui.alert('Clear Daily Logs', 'Are you sure you want to clear all operational entries in the Daily Log? An audit reset marker will be recorded.', ui.ButtonSet.YES_NO);
  if (res === ui.Button.YES) {
    var lastRow = sheet.getLastRow();
    if (lastRow > 5) {
      sheet.getRange(6, 1, lastRow - 5, 7).clearContent();
    }
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var now = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss");
    sheet.getRange(6, 1, 1, 7).setValues([[
      'LOG-RESET', now + ' IST', 'Super Admin (vira)', 'Maintenance', 'Daily_Log',
      'Daily log entries cleared by Super Admin (vira). Fresh operational logging session active.', 'Active'
    ]]);
    ss.toast('Daily logs cleared successfully in sheet!', 'Daily_Log', 4);
  }
}

/**
 * Updates the timestamp without modifying existing formulas.
 */
function updateRefreshTimestamp() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  if (tocSheet) {
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var formattedTime = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss");
    tocSheet.getRange('A7').setValue('🔄 Status: Live Auto-Sync Active • Timestamp: ' + formattedTime + ' IST');
    ss.toast('Timestamp updated: ' + formattedTime, 'ACAS Sync', 3);
  }
}

/**
 * Verifies the Contact Email in Patron_&_Portal_Overview (cell B15)
 * and Table_of_Contents (cell D25), ensuring they are synchronized.
 */
function verifyContactEmail() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var overviewSheet = ss.getSheetByName('Patron_&_Portal_Overview');
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  var email = "";

  if (overviewSheet) {
    email = overviewSheet.getRange('B15').getValue();
  }
  if (!email && tocSheet) {
    email = tocSheet.getRange('D25').getValue();
  }

  email = (email || "").toString().trim();
  if (!email || email === "dummy@dummy.com") {
    email = "aditanarcollege@aei.edu.in";
  }

  if (tocSheet) {
    tocSheet.getRange('D25').setValue(email);
  }
  if (overviewSheet) {
    overviewSheet.getRange('B15').setValue(email);
  }

  SpreadsheetApp.getUi().alert(
    'ACAS Contact Email Verified',
    'Active Official Email: ' + email + '\n\n' +
    'This email is linked with the web portal footer icon.\n' +
    'To allow automatic zero-auth cloud synchronization with the web portal, ensure this sheet is shared with "Anyone with the link can view".',
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}

/**
 * Web App endpoints: Handles GET and POST requests for Two-Way Cloud Sync & Live Webhooks.
 */
function doGet(e) {
  return handleIncomingRequest(e);
}

function doPost(e) {
  return handleIncomingRequest(e);
}

function handleIncomingRequest(e) {
  var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "overview";
  var callback = (e && e.parameter && e.parameter.callback) ? e.parameter.callback : null;

  function parseData(req) {
    var d = null;
    if (req && req.parameter && req.parameter.data) {
      try { d = JSON.parse(req.parameter.data); } catch (err) {}
    }
    if (!d && req && req.postData && req.postData.contents) {
      try { d = JSON.parse(req.postData.contents); } catch (err) {}
    }
    if (!d && req && req.parameter) {
      d = req.parameter;
    }
    return d;
  }

  function respond(res) {
    var jsonStr = JSON.stringify(res);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // 1. Alumnus Registration
  if (action === "register" || action === "registerAlumnus") {
    var data = parseData(e);
    return respond(recordAlumnusToDatabase(data));
  }

  // 2. Conference & Chat Messages
  if (action === "recordChatMessage" || action === "sendChatMessage" || action === "chat" || action === "recordChat") {
    var data = parseData(e);
    return respond(recordChatMessageToDatabase(data));
  }

  // 3. Mobile Authentication Registry
  if (action === "recordMobileVerification" || action === "verifyMobile") {
    var data = parseData(e);
    return respond(recordMobileVerificationToDatabase(data));
  }

  // 4. Memory Wall Tribute
  if (action === "recordMemory" || action === "submitMemory") {
    var data = parseData(e);
    return respond(recordMemoryToDatabase(data));
  }

  // Handle Memory Deletion (Super Admin Moderation)
  if (action === "deleteMemory" || action === "removeMemory") {
    var data = parseData(e);
    return respond(deleteMemoryFromDatabase(data));
  }

  // 5. Event RSVP
  if (action === "recordEventRsvp" || action === "rsvpEvent") {
    var data = parseData(e);
    return respond(recordEventRsvpToDatabase(data));
  }

  // 6. Donations & Giving
  if (action === "recordDonation" || action === "submitDonation") {
    var data = parseData(e);
    return respond(recordDonationToDatabase(data));
  }

  // 7. Job Board & Referrals
  if (action === "recordJobPosting" || action === "submitJob") {
    var data = parseData(e);
    return respond(recordJobPostingToDatabase(data));
  }

  // 8. Community Feedback & Reviews
  if (action === "recordFeedback" || action === "submitFeedback" || action === "saveFeedback") {
    var data = parseData(e);
    return respond(recordFeedbackToDatabase(data));
  }

  // 9. Threaded Feedback Reply
  if (action === "recordFeedbackReply" || action === "submitFeedbackReply" || action === "replyFeedback") {
    var data = parseData(e);
    return respond(recordFeedbackReplyToDatabase(data));
  }

  // Handle Feedback Deletion
  if (action === "deleteFeedback" || action === "removeFeedback") {
    var data = parseData(e);
    return respond(deleteFeedbackFromDatabase(data));
  }

  // Handle Threaded Reply Deletion
  if (action === "deleteFeedbackReply" || action === "removeFeedbackReply") {
    var data = parseData(e);
    return respond(deleteFeedbackReplyFromDatabase(data));
  }

  // Handle Helpful Upvote on Feedback / Reply
  if (action === "upvoteFeedback" || action === "likeFeedback" || action === "recordFeedbackUpvote") {
    var data = parseData(e);
    return respond(upvoteFeedbackInDatabase(data));
  }

  // Handle Community File / Media Upload to Google Drive (Zero Extra Cost)
  if (action === "uploadCommunityFile" || action === "uploadFile" || action === "uploadMedia") {
    var data = parseData(e);
    return respond(uploadCommunityFileToDrive(data));
  }

  // Handle Fetching Community Files from Community_Files Tab
  if (action === "getCommunityFiles" || action === "listCommunityFiles") {
    return respond(getCommunityFilesList());
  }

  // Handle Purging Community Media from Google Drive & Registry (Super Admin Storage Clearing)
  if (action === "purgeCommunityMedia" || action === "clearCommunityMedia") {
    var data = parseData(e);
    return respond(purgeCommunityMediaFiles(data));
  }

  // Handle Getting Storage Statistics
  if (action === "getStorageStats" || action === "storageStats") {
    return respond(getStorageStatistics());
  }

  // 10. 1-Click Feedback Tab Setup
  if (action === "setupFeedbackTab") {
    setupFeedbackTab();
    return respond({ status: "success", message: "Feedback tab created and formatted in ACAS_Database" });
  }

  // 8. Contact Email Update
  if (action === "updateContactEmail" || action === "setEmail") {
    var email = (e && e.parameter && e.parameter.email) ? e.parameter.email : null;
    if (!email && e && e.parameter && e.parameter.data) {
      try {
        var parsed = JSON.parse(e.parameter.data);
        email = parsed.email || parsed.officialEmail;
      } catch (err) {}
    }
    return respond(updateContactEmailInDatabase(email));
  }

  // 9. Daily Log Submission
  if (action === "addDailyLog" || action === "logAction") {
    var data = parseData(e);
    return respond(addDailyLogToDatabase(data));
  }

  // Handle Cleaning / Pruning Irrelevant Sync Logs from Daily Log
  if (action === "cleanDailyLogs" || action === "purgeIrrelevantLogs" || action === "pruneDailyLog") {
    return respond(cleanIrrelevantDailyLogsFromApi());
  }

  // Handle Clearing All Daily Logs
  if (action === "clearDailyLog" || action === "clearLogs") {
    return respond(clearDailyLogFromApi());
  }

  // 10. Full Database JSON Export
  if (action === "getFullDatabase" || action === "exportAll") {
    return respond(getFullDatabase());
  }

  // Jobs & Career Opportunities CRUD
  if (action === "recordJob" || action === "recordJobComment" || action === "upvoteJob" || action === "deleteJob" || action === "deleteJobComment") {
    var data = parseData(e);
    if (data && data.data !== undefined) data = data.data;
    return respond(handleJobAction(action, data));
  }

  // 11. Health Ping
  if (action === "ping") {
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    return respond({
      status: "online",
      message: "ACAS_Database Cloud Sync Bridge is 100% active and connected across all 11 modules",
      timestamp: Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST",
      spreadsheetId: SpreadsheetApp.getActiveSpreadsheet().getId()
    });
  }

  // Default: Overview
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var overviewSheet = ss.getSheetByName('Patron_&_Portal_Overview');
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  var email = "";
  if (overviewSheet) email = overviewSheet.getRange('B15').getValue();
  if (!email && tocSheet) email = tocSheet.getRange('D25').getValue();
  email = (email || "").toString().trim() || "aditanarcollege@aei.edu.in";

  return respond({
    status: "success",
    college: "Aditanar College of Arts and Science",
    location: "Virapandianpatnam, Tiruchendur",
    officialEmail: email,
    modulesAvailable: 11,
    updatedAt: new Date().toISOString()
  });
}

/**
 * Appends or updates a chat message in the Chat tab of ACAS_Database.
 */
function recordChatMessageToDatabase(data) {
  if (!data || (!data.text && !data.mediaType && !data.isVoiceNote)) {
    return { status: "error", message: "Missing required chat message content" };
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var chatSheet = ss.getSheetByName('Chat');
  if (!chatSheet) {
    setupChatTab();
    chatSheet = ss.getSheetByName('Chat');
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
  var msgId = data.messageId || data.id || ("msg-" + String(Date.now()));
  var roomId = data.roomId || data.channelName || "#acas-general";
  var senderName = (data.senderName || "Alumni Member").trim();
  var senderRole = data.senderRole || "Aditanar College";
  var senderBadge = data.senderBadge || data.senderPhone || "Verified Alumni";
  var text = data.text ? data.text.trim() : "";
  var mediaType = data.mediaType || (data.isVoiceNote ? ("Voice Note (" + (data.voiceDuration || 0) + "s)") : "Text");
  var replyTo = data.replyTo || "-";
  var auditStatus = data.auditStatus || data.status || "Active";
  var syncState = "Live Synced & Verified";

  var newRow = [
    msgId, nowStr, roomId, senderName, senderRole, senderBadge,
    text, mediaType, replyTo, auditStatus, syncState
  ];

  var lastRow = chatSheet.getLastRow();
  var targetRow = lastRow + 1;
  for (var r = 6; r <= lastRow; r++) {
    var existingId = String(chatSheet.getRange(r, 1).getValue() || "").trim();
    if (existingId && existingId.toLowerCase() === msgId.toLowerCase()) {
      targetRow = r;
      break;
    }
  }

  chatSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  chatSheet.setRowHeight(targetRow, 26);

  try { refreshTableOfContents(); } catch (e) {}

  return { status: "success", messageId: msgId, message: "Chat message recorded into ACAS_Database Chat tab", row: targetRow };
}

/**
 * Appends or updates an alumnus record in the Alumni_Directory tab of ACAS_Database.
 */
function recordAlumnusToDatabase(data) {
  if (!data || !data.fullName) {
    return { status: "error", message: "Missing required alumni fields (fullName)" };
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var dirSheet = ss.getSheetByName('Alumni_Directory');
  if (!dirSheet) {
    return { status: "error", message: "Alumni_Directory tab not found" };
  }

  var batchYear = parseInt(data.batchYear, 10) || 2026;
  var regId = data.id || ("ACAS-" + batchYear + "-" + String(Date.now()).slice(-4));
  var dateStr = data.regDate || Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "GMT+5:30", "MM/dd/yyyy");

  var decadeStr = "2020s Cohort";
  if (batchYear < 1970) decadeStr = "1960s Cohort";
  else if (batchYear < 1980) decadeStr = "1970s Cohort";
  else if (batchYear < 1990) decadeStr = "1980s Cohort";
  else if (batchYear < 2000) decadeStr = "1990s Cohort";
  else if (batchYear < 2010) decadeStr = "2000s Cohort";
  else if (batchYear < 2020) decadeStr = "2010s Cohort";

  var contributionsStr = "";
  if (Array.isArray(data.contributions)) contributionsStr = data.contributions.join("; ");
  else if (data.contributions) contributionsStr = String(data.contributions);

  var isMentor = (contributionsStr.indexOf("Mentorship") !== -1 || (data.availableMentor && data.availableMentor.toLowerCase() === "yes")) ? "Yes" : "Open";

  // Master 23-column row aligning exactly with ACAS_Database Alumni_Directory
  var newRow = [
    regId,
    data.salutation || "Thiru.",
    data.fullName.trim(),
    data.degree || "B.Sc. Computer Science",
    batchYear,
    decadeStr,
    data.rollNo || "",
    data.mentorName || "Prof. Dr. Madhavan Yegnanarayanan",
    data.specialization || "",
    data.currentDesignation || "Alumni Member",
    data.organization || "",
    data.sector || "Information Technology & Software",
    data.city || "",
    data.country || "India",
    data.email || "",
    data.phone || "",
    data.linkedin || "",
    isMentor,
    contributionsStr,
    data.willingToFund || "Yes - Student Scholarships",
    data.memoriesNote || "",
    dateStr,
    "Verified Active Member"
  ];

  var lastRow = dirSheet.getLastRow();
  var targetRow = lastRow + 1;
  var matchedExistingId = null;
  var cleanPhone = String(data.phone || "").replace(/\D/g, "");

  for (var r = 6; r <= lastRow; r++) {
    var existingId = String(dirSheet.getRange(r, 1).getValue() || "").trim();
    var existingName = String(dirSheet.getRange(r, 3).getValue() || "").trim();
    var existingBatch = parseInt(dirSheet.getRange(r, 5).getValue(), 10);
    var existingEmail = String(dirSheet.getRange(r, 15).getValue() || "").trim();
    var existingPhone = String(dirSheet.getRange(r, 16).getValue() || "").replace(/\D/g, "");

    var isIdMatch = existingId && data.id && existingId.toLowerCase() === String(data.id).toLowerCase();
    var isPhoneMatch = cleanPhone && cleanPhone.length >= 10 && existingPhone && (cleanPhone.slice(-10) === existingPhone.slice(-10));
    var isEmailMatch = existingEmail && data.email && existingEmail.toLowerCase() === String(data.email).toLowerCase();
    var isNameBatchMatch = existingName && data.fullName && existingName.toLowerCase() === String(data.fullName).trim().toLowerCase() && existingBatch === batchYear;

    if (isIdMatch || isPhoneMatch || isEmailMatch || isNameBatchMatch) {
      targetRow = r;
      matchedExistingId = existingId;
      break;
    }
  }

  // Preserve existing directory ID if found - Never duplicate profiles!
  if (matchedExistingId) {
    regId = matchedExistingId;
    newRow[0] = matchedExistingId;
  }

  dirSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  dirSheet.setRowHeight(targetRow, 22);

  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
    var actionType = (targetRow <= lastRow) ? "Directory Profile Update (In-Place)" : "Alumni Registration";
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6), nowStr, "Super Admin (vira)", actionType,
      "Alumni_Directory", (targetRow <= lastRow ? "Updated existing profile " : "Registered ") + data.fullName + " (" + batchYear + ", " + regId + "). Synced to ACAS_Database without duplicate.", "Verified Active"
    ]);
  }

  try { refreshTableOfContents(); } catch (e) {}

  return { status: "success", message: (targetRow <= lastRow ? "Alumnus updated in-place without duplicate" : "Alumnus recorded in ACAS_Database"), regId: regId, row: targetRow };
}

/**
 * Appends or updates a verified mobile number in Mobile_Auth_Registry.
 */
function recordMobileVerificationToDatabase(data) {
  if (!data || !data.phone) {
    return { status: "error", message: "Missing required mobile number" };
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var authSheet = ss.getSheetByName('Mobile_Auth_Registry');
  if (!authSheet) {
    setupMobileAuthRegistryTab();
    authSheet = ss.getSheetByName('Mobile_Auth_Registry');
  }

  var timestampStr = data.timestamp || Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "GMT+5:30", "yyyy-MM-dd HH:mm:ss") + " IST";
  var phoneStr = String(data.phone).trim();
  var cleanPhone = phoneStr.replace(/\D/g, "");
  var countryCode = data.countryCode || "+91";
  var status = data.status || "Verified Active";
  var alumnusId = data.alumnusId || "Pending Registration";
  var fullName = data.fullName || (data.name ? data.name : "New User");
  var batchDegree = (data.batchYear ? data.batchYear + " " + (data.degree || "") : "Pending Registration");
  var syncState = "Live Synced & Verified";

  // Auto-capture existing directory profile if alumnusId is pending or new user
  if ((!alumnusId || alumnusId === "Pending Registration" || fullName === "New User") && cleanPhone.length >= 10) {
    var dirSheet = ss.getSheetByName('Alumni_Directory');
    if (dirSheet) {
      var dLast = dirSheet.getLastRow();
      for (var dr = 6; dr <= dLast; dr++) {
        var dPhone = String(dirSheet.getRange(dr, 16).getValue() || "").replace(/\D/g, "");
        if (dPhone && (dPhone === cleanPhone || dPhone.slice(-10) === cleanPhone.slice(-10))) {
          alumnusId = String(dirSheet.getRange(dr, 1).getValue() || "").trim();
          fullName = String(dirSheet.getRange(dr, 3).getValue() || "").trim();
          var dBatch = dirSheet.getRange(dr, 5).getValue();
          var dDegree = String(dirSheet.getRange(dr, 4).getValue() || "").trim();
          batchDegree = dBatch + " " + dDegree;
          status = "Verified Registered";
          break;
        }
      }
    }
  }

  var lastRow = authSheet.getLastRow();
  var foundRow = -1;
  for (var r = 6; r <= lastRow; r++) {
    var existingPhone = String(authSheet.getRange(r, 3).getValue() || "").replace(/\D/g, "");
    if (existingPhone && cleanPhone && (existingPhone === cleanPhone || existingPhone.slice(-10) === cleanPhone.slice(-10))) {
      foundRow = r;
      break;
    }
  }

  if (foundRow !== -1) {
    authSheet.getRange(foundRow, 2).setValue(timestampStr);
    if (phoneStr && phoneStr.indexOf("+") === 0) {
      authSheet.getRange(foundRow, 3).setNumberFormat('@').setValue(phoneStr);
    }
    if (countryCode) {
      authSheet.getRange(foundRow, 4).setNumberFormat('@').setValue(countryCode);
    }
    authSheet.getRange(foundRow, 5).setValue(status);
    if (alumnusId !== "Pending Registration") authSheet.getRange(foundRow, 6).setValue(alumnusId);
    if (fullName !== "New User") authSheet.getRange(foundRow, 7).setValue(fullName);
    if (batchDegree !== "Pending Registration") authSheet.getRange(foundRow, 8).setValue(batchDegree);
    authSheet.getRange(foundRow, 9).setValue(syncState);
  } else {
    var newLogId = "AUTH-" + ("000" + (Math.max(1, lastRow - 4))).slice(-3);
    authSheet.appendRow([
      newLogId, timestampStr, phoneStr, countryCode, status,
      alumnusId, fullName, batchDegree, syncState
    ]);
    var appendedRow = authSheet.getLastRow();
    authSheet.getRange(appendedRow, 3).setNumberFormat('@').setValue(phoneStr);
    authSheet.getRange(appendedRow, 4).setNumberFormat('@').setValue(countryCode);
  }

  try { refreshTableOfContents(); } catch (e) {}

  return { status: "success", phone: phoneStr, message: "Mobile number updated in Mobile_Auth_Registry", timestamp: timestampStr };
}

/**
 * Appends a Memory Wall tribute to Memories_&_Tributes (Supports Photo Media).
 */
function recordMemoryToDatabase(data) {
  if (!data || (!data.text && !data.story) || !data.author) {
    return { status: "error", message: "Missing required memory fields (author, text)" };
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var memSheet = ss.getSheetByName('Memories_&_Tributes');
  if (!memSheet) return { status: "error", message: "Memories_&_Tributes tab not found" };

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var now = new Date();
  var dateStr = Utilities.formatDate(now, timeZone, "yyyy-MM-dd");
  var memId = data.id || ("MEM-" + String(Date.now()).slice(-4));
  var targetRow = memSheet.getLastRow() + 1;
  var textContent = (data.text || data.story || "").trim();

  // If photo media is attached, upload directly to My Drive > VIRA > Apps > Databases > Alumni > ACAS > Media
  var fileId = "";
  var driveViewUrl = "";
  if (data.base64Data || data.dataUrl) {
    try {
      var uploadRes = uploadCommunityFileToDrive({
        base64Data: data.base64Data || data.dataUrl,
        mimeType: data.mimeType || "image/jpeg",
        fileName: data.fileName || (memId + ".jpg"),
        uploaderName: data.author,
        category: data.category || "Campus Memory"
      });
      if (uploadRes && uploadRes.fileId) {
        fileId = uploadRes.fileId;
        driveViewUrl = uploadRes.viewUrl;
      }
    } catch (upErr) {}
  }

  var newRow = [
    memId, data.author.trim(), data.batch || "Aditanar Scholar",
    data.location || "India", textContent, dateStr, (driveViewUrl ? ("Photo: " + driveViewUrl) : "Published on Wall")
  ];
  memSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  memSheet.setRowHeight(targetRow, 24);

  try { refreshTableOfContents(); } catch (e) {}

  return { status: "success", id: memId, fileId: fileId, viewUrl: driveViewUrl, message: "Memory tribute recorded into Memories_&_Tributes" };
}

/**
 * Deletes a Memory and its Google Drive Media file (Super Admin Moderation).
 */
function deleteMemoryFromDatabase(data) {
  var id = (data && (data.id || data.memoryId)) ? (data.id || data.memoryId) : null;
  var fileId = (data && data.fileId) ? data.fileId : null;
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Memories_&_Tributes');
  var deleted = false;
  if (sheet && id) {
    var rows = sheet.getDataRange().getValues();
    for (var i = rows.length - 1; i >= 1; i--) {
      if (String(rows[i][0]).toLowerCase() === String(id).toLowerCase() || (rows[i][4] && String(rows[i][4]).indexOf(String(id)) > -1)) {
        sheet.deleteRow(i + 1);
        deleted = true;
        break;
      }
    }
  }
  if (fileId) {
    try {
      DriveApp.getFileById(fileId).setTrashed(true);
    } catch (e) {}
  }
  try { refreshTableOfContents(); } catch (e) {}
  return { status: "success", deleted: deleted, message: "Memory and associated media deleted successfully" };
}

/**
 * Appends an Event RSVP to Event_RSVP tab.
 */
function recordEventRsvpToDatabase(data) {
  if (!data || !data.name) return { status: "error", message: "Missing attendee name" };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var rsvpSheet = ss.getSheetByName('Event_RSVP');
  if (!rsvpSheet) {
    setupEventRsvpTab();
    rsvpSheet = ss.getSheetByName('Event_RSVP');
  }

  var rsvpId = data.rsvpId || ("RSVP-" + String(Date.now()).slice(-6));
  var dateStr = data.date || Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "GMT+5:30", "yyyy-MM-dd");
  var targetRow = rsvpSheet.getLastRow() + 1;

  var newRow = [
    rsvpId, data.event || "ACAS Diamond Jubilee Grand Homecoming 2026", dateStr,
    data.name.trim(), data.batch || "Alumni", data.phone || "", data.email || "",
    data.mode || "In-Person", data.guests || 0, data.diet || "Standard", "Confirmed Active"
  ];

  rsvpSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  rsvpSheet.setRowHeight(targetRow, 26);

  try { refreshTableOfContents(); } catch (e) {}

  return { status: "success", rsvpId: rsvpId, message: "Event RSVP recorded into Event_RSVP tab" };
}

/**
 * Appends a donation / scholarship contribution to Donations_&_Giving.
 */
function recordDonationToDatabase(data) {
  if (!data || !data.name) return { status: "error", message: "Missing donor name" };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var donSheet = ss.getSheetByName('Donations_&_Giving');
  if (!donSheet) {
    setupDonationsTab();
    donSheet = ss.getSheetByName('Donations_&_Giving');
  }

  var donId = data.donationId || ("DON-" + String(Date.now()).slice(-6));
  var dateStr = data.date || Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "GMT+5:30", "yyyy-MM-dd");
  var targetRow = donSheet.getLastRow() + 1;

  var newRow = [
    donId, dateStr, data.name.trim(), data.batch || "Alumni Supporter",
    data.category || "Student Scholarship", data.purpose || "Financial aid for students",
    data.amount || "Pledged", data.reference || ("TXN-" + String(Date.now()).slice(-8)),
    data.recognition || "Yes (Public Wall)", "Verified & Recorded"
  ];

  donSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  donSheet.setRowHeight(targetRow, 26);

  try { refreshTableOfContents(); } catch (e) {}

  return { status: "success", donationId: donId, message: "Donation pledge recorded into Donations_&_Giving tab" };
}

/**
 * Appends a job posting / career referral to Job_Board.
 */
function recordJobPostingToDatabase(data) {
  if (!data || !data.title) return { status: "error", message: "Missing job title" };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var jobSheet = ss.getSheetByName('Job_Board');
  if (!jobSheet) {
    setupJobBoardTab();
    jobSheet = ss.getSheetByName('Job_Board');
  }

  var jobId = data.jobId || ("JOB-" + String(Date.now()).slice(-6));
  var dateStr = data.date || Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "GMT+5:30", "yyyy-MM-dd");
  var targetRow = jobSheet.getLastRow() + 1;

  var newRow = [
    jobId, dateStr, data.title.trim(), data.organization || "Corporate Partner",
    data.location || "Tamil Nadu / Remote", data.domain || "General",
    data.experience || "Freshers / Experienced", data.contactName || "Alumni Lead",
    data.email || "", data.applyUrl || "", "Active Open"
  ];

  jobSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  jobSheet.setRowHeight(targetRow, 26);

  try { refreshTableOfContents(); } catch (e) {}

  return { status: "success", jobId: jobId, message: "Job opportunity recorded into Job_Board tab" };
}

/**
 * Updates the Official Contact Email in Patron_&_Portal_Overview and Table_of_Contents.
 */
function updateContactEmailInDatabase(email) {
  if (!email || typeof email !== "string" || email.indexOf("@") === -1) {
    return { status: "error", message: "Invalid email address" };
  }
  var clean = email.trim();
  if (clean.toLowerCase().indexOf("dummy@") !== -1) clean = "aditanarcollege@aei.edu.in";

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  var overviewSheet = ss.getSheetByName('Patron_&_Portal_Overview');
  if (tocSheet) tocSheet.getRange('D25').setValue(clean);
  if (overviewSheet) overviewSheet.getRange('B15').setValue(clean);

  SpreadsheetApp.flush();
  return { status: "success", officialEmail: clean, message: "Official contact email synchronized into ACAS_Database" };
}

/**
 * Appends an administrative or security audit log directly to Daily_Log tab.
 * Filters out irrelevant spam logs and suppresses sequential duplicate logs.
 */
function addDailyLogToDatabase(data) {
  if (!data || !data.desc) return { status: "error", message: "Missing required log description" };
  var desc = String(data.desc).trim();
  var cat = String(data.category || "").trim();
  var title = String(data.title || "").trim();

  // 1. RELEVANCY FILTER: Block routine sync pings and email spam
  var catLower = cat.toLowerCase();
  var descLower = desc.toLowerCase();
  var titleLower = title.toLowerCase();

  if (catLower === "sync event" || catLower === "polling" || catLower === "heartbeat") {
    return { status: "ignored", message: "Routine sync events omitted from audit trail" };
  }
  if (titleLower.indexOf("sync event") !== -1 || titleLower.indexOf("contact email sync") !== -1 || titleLower.indexOf("email synchronized") !== -1) {
    return { status: "ignored", message: "Routine email sync omitted from audit trail" };
  }
  if (descLower.indexOf("official contact email updated to") !== -1 && (descLower.indexOf("live sync") !== -1 || descLower.indexOf("sync event") !== -1 || descLower.indexOf("synchronized with portal footer") !== -1 || descLower.indexOf("acas_database") !== -1)) {
    return { status: "ignored", message: "Routine email live sync omitted from audit trail" };
  }
  if (desc.indexOf("principal@aditanarcollege.edu.in") !== -1 && (desc.indexOf("Live Sync") !== -1 || desc.indexOf("checking") !== -1)) {
    return { status: "ignored", message: "Routine email sync notice ignored" };
  }
  if (cat.toLowerCase() === "authentication" || desc.indexOf("Mobile number") !== -1) {
    return { status: "ignored", message: "Mobile auth belongs to Mobile_Auth_Registry" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var logSheet = ss.getSheetByName('Daily_Log');
  if (!logSheet) return { status: "error", message: "Daily_Log tab not found" };

  // 2. DUPLICATE CHECK: Prevent duplicate sequential logs
  var lastRow = logSheet.getLastRow();
  if (lastRow >= 6) {
    var lastDesc = String(logSheet.getRange(lastRow, 6).getValue() || "").trim();
    if (lastDesc === desc) {
      return { status: "duplicate", message: "Sequential duplicate log suppressed" };
    }
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
  var logId = data.id || ("LOG-" + String(Date.now()).slice(-6));

  logSheet.appendRow([
    logId, nowStr, data.role || "Super Admin (vira)", data.category || "General",
    data.target || "ACAS_Database", desc, data.status || "Verified Active"
  ]);

  return { status: "success", id: logId, message: "Log entry added to Daily_Log" };
}

/**
 * Prunes irrelevant polling spam and duplicate rows from Daily_Log sheet.
 */
function pruneDailyLog() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var logSheet = ss.getSheetByName('Daily_Log');
  if (!logSheet) {
    SpreadsheetApp.getUi().alert('Daily_Log tab was not found.');
    return;
  }
  var lastRow = logSheet.getLastRow();
  if (lastRow < 6) {
    ss.toast('Daily_Log has no data rows to prune.', 'ACAS Tools', 3);
    return;
  }
  var range = logSheet.getRange(6, 1, lastRow - 5, 7);
  var values = range.getValues();
  var seen = {};
  var cleanRows = [];
  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var desc = String(row[5] || "").trim();
    if (!desc) continue;
    var catLower = String(row[3] || "").toLowerCase();
    var descLower = desc.toLowerCase();
    
    // Remove polling email sync spam & sync events
    if (catLower === "sync event" || catLower === "polling" || catLower === "heartbeat") {
      continue;
    }
    if (descLower.indexOf("official contact email updated to") !== -1 && (descLower.indexOf("live sync") !== -1 || descLower.indexOf("sync event") !== -1 || descLower.indexOf("synchronized with portal footer") !== -1 || descLower.indexOf("acas_database") !== -1)) {
      continue;
    }
    if (desc.indexOf("principal@aditanarcollege.edu.in") !== -1 && desc.indexOf("Live Sync") !== -1) {
      continue;
    }
    // Remove authentication logs that belong to Mobile_Auth_Registry
    if (catLower === "authentication" || desc.indexOf("Mobile number") !== -1) {
      continue;
    }
    // Remove duplicate descriptions
    if (seen[desc]) {
      continue;
    }
    seen[desc] = true;
    cleanRows.push(row);
  }

  logSheet.getRange(6, 1, Math.max(1, lastRow - 5), 7).clearContent();
  if (cleanRows.length > 0) {
    logSheet.getRange(6, 1, cleanRows.length, 7).setValues(cleanRows);
  }
  ss.toast('Daily_Log pruned successfully! Only relevant audit entries preserved.', 'ACAS Tools', 4);
}

// Alias for menu naming compatibility
function cleanIrrelevantDailyLogs() {
  pruneDailyLog();
}

function cleanIrrelevantDailyLogsFromApi() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var logSheet = ss.getSheetByName('Daily_Log');
  if (!logSheet) return { status: "error", message: "Daily_Log tab not found" };
  var lastRow = logSheet.getLastRow();
  if (lastRow < 6) return { status: "success", deletedCount: 0, message: "No data rows to clean" };

  var range = logSheet.getRange(6, 1, lastRow - 5, 7);
  var values = range.getValues();
  var seen = {};
  var cleanRows = [];
  var deletedCount = 0;

  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var desc = String(row[5] || "").trim();
    if (!desc) { deletedCount++; continue; }
    var catLower = String(row[3] || "").toLowerCase();
    var descLower = desc.toLowerCase();

    if (catLower === "sync event" || catLower === "polling" || catLower === "heartbeat" ||
        (descLower.indexOf("official contact email updated to") !== -1 && (descLower.indexOf("live sync") !== -1 || descLower.indexOf("sync event") !== -1 || descLower.indexOf("synchronized with portal footer") !== -1 || descLower.indexOf("acas_database") !== -1)) ||
        (desc.indexOf("principal@aditanarcollege.edu.in") !== -1 && desc.indexOf("Live Sync") !== -1) ||
        catLower === "authentication" || desc.indexOf("Mobile number") !== -1 ||
        seen[desc]) {
      deletedCount++;
      continue;
    }
    seen[desc] = true;
    cleanRows.push(row);
  }

  logSheet.getRange(6, 1, Math.max(1, lastRow - 5), 7).clearContent();
  if (cleanRows.length > 0) {
    logSheet.getRange(6, 1, cleanRows.length, 7).setValues(cleanRows);
  }
  SpreadsheetApp.flush();
  return { status: "success", deletedCount: deletedCount, remainingCount: cleanRows.length, message: "Purged " + deletedCount + " irrelevant sync logs" };
}

function clearDailyLogFromApi() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  if (!sheet) return { status: "error", message: "Daily_Log tab not found" };
  var lastRow = sheet.getLastRow();
  if (lastRow > 5) {
    sheet.getRange(6, 1, lastRow - 5, 7).clearContent();
  }
  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var now = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss");
  sheet.getRange(6, 1, 1, 7).setValues([[
    'LOG-RESET', now + ' IST', 'Super Admin (vira)', 'Maintenance', 'Daily_Log',
    'Daily log entries cleared by Super Admin (vira). Fresh operational logging session active.', 'Active'
  ]]);
  SpreadsheetApp.flush();
  return { status: "success", message: "Daily logs cleared successfully in sheet" };
}

/**
 * Full JSON export of ACAS_Database for complete backup and instant sync across all sheets.
 */
function getFullDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var result = {
    spreadsheetId: ss.getId(),
    spreadsheetName: ss.getName(),
    timestamp: new Date().toISOString(),
    sheets: {}
  };

  var allSheets = ss.getSheets();
  for (var i = 0; i < allSheets.length; i++) {
    var sh = allSheets[i];
    var name = sh.getName();
    var lastRow = sh.getLastRow();
    var lastCol = sh.getLastColumn();
    if (lastRow > 0 && lastCol > 0) {
      result.sheets[name] = sh.getRange(1, 1, lastRow, lastCol).getValues();
    } else {
      result.sheets[name] = [];
    }
  }

  return { status: "success", database: result };
}

/**
 * Appends a primary review or rating to Feedback tab with instant real-time sync.
 */
function recordFeedbackToDatabase(data) {
  if (!data || (!data.content && !data.text)) {
    return { status: "error", message: "Missing required feedback content" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedback');
  if (!sheet) {
    setupFeedbackTab();
    sheet = ss.getSheetByName('Feedback');
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
  var fbId = data.id || ("FB-" + String(Date.now()).slice(-6));
  var ratingVal = data.rating ? parseInt(data.rating, 10) : 5;

  var attachmentsJson = "";
  if (data.attachments && Array.isArray(data.attachments) && data.attachments.length > 0) {
    try { attachmentsJson = JSON.stringify(data.attachments); } catch (e) { attachmentsJson = ""; }
  }

  var newRow = [
    fbId,
    data.timestamp || nowStr,
    "Primary Review",
    "", // No parent ID
    data.authorName || data.name || "Anonymous Visitor",
    data.authorStatus || (data.alumnusId ? "Registered Alumnus" : "Guest / Community Visitor"),
    data.alumnusId || "",
    data.batchDegree || data.batch || "ACAS Community",
    ratingVal,
    data.category || "Platform Experience",
    data.content || data.text || "",
    data.upvotes || 0,
    "Verified Published",
    attachmentsJson
  ];

  sheet.appendRow(newRow);
  var targetRow = sheet.getLastRow();
  sheet.getRange(targetRow, 1, 1, newRow.length).setFontFamily('Calibri').setFontSize(10);
  sheet.setRowHeight(targetRow, 24);

  SpreadsheetApp.flush();

  return {
    status: "success",
    message: "Feedback recorded successfully in ACAS_Database",
    feedbackId: fbId,
    row: targetRow
  };
}

/**
 * Appends an inline threaded reply to an existing feedback thread in Feedback tab.
 */
function recordFeedbackReplyToDatabase(data) {
  if (!data || (!data.content && !data.text) || !data.parentId) {
    return { status: "error", message: "Missing required reply content or parentId" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedback');
  if (!sheet) {
    setupFeedbackTab();
    sheet = ss.getSheetByName('Feedback');
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
  var replyId = data.id || ("REPLY-" + String(Date.now()).slice(-6));

  var attachmentsJson = "";
  if (data.attachments && Array.isArray(data.attachments) && data.attachments.length > 0) {
    try { attachmentsJson = JSON.stringify(data.attachments); } catch (e) { attachmentsJson = ""; }
  }

  var newRow = [
    replyId,
    data.timestamp || nowStr,
    "Thread Reply",
    data.parentId,
    data.authorName || data.name || "Anonymous Visitor",
    data.authorStatus || (data.alumnusId ? "Registered Alumnus" : "Guest / Community Visitor"),
    data.alumnusId || "",
    data.batchDegree || data.batch || "ACAS Community",
    "", // Replies don't have separate star rating
    "Discussion Reply",
    data.content || data.text || "",
    data.upvotes || 0,
    "Verified Published",
    attachmentsJson
  ];

  sheet.appendRow(newRow);
  var targetRow = sheet.getLastRow();
  sheet.getRange(targetRow, 1, 1, newRow.length).setFontFamily('Calibri').setFontSize(10);
  sheet.setRowHeight(targetRow, 22);

  SpreadsheetApp.flush();

  return {
    status: "success",
    message: "Community reply recorded successfully in ACAS_Database",
    replyId: replyId,
    parentId: data.parentId,
    row: targetRow
  };
}

/**
 * Deletes a primary feedback review (and any associated threaded replies) from the Feedback tab.
 */
function deleteFeedbackFromDatabase(data) {
  var id = data ? (data.id || data.feedbackId) : null;
  if (!id) return { status: "error", message: "Missing feedback ID to delete" };

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedback') || ss.getSheetByName('Feedbacks');
  if (!sheet) return { status: "error", message: "Feedback sheet not found" };

  var dataRange = sheet.getDataRange();
  var values = dataRange.getValues();
  var deletedCount = 0;

  for (var r = values.length - 1; r >= 5; r--) {
    var rowId = String(values[r][0] || "").trim();
    var parentId = String(values[r][3] || "").trim();
    if (rowId === id || parentId === id) {
      sheet.deleteRow(r + 1);
      deletedCount++;
    }
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = (data && data.timestamp) ? data.timestamp : (Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST");
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    var logId = "LOG-" + Utilities.formatDate(new Date(), timeZone, "yyyyMMdd") + "-" + String(Date.now()).slice(-4);
    logSheet.appendRow([
      logId,
      nowStr,
      "Super Admin / System",
      "Feedback Deletion",
      (sheet ? sheet.getName() : "Feedback"),
      "Deleted review " + id + " (" + deletedCount + " row(s) removed including threaded replies).",
      "Verified Deleted"
    ]);
  }

  SpreadsheetApp.flush();
  return { status: "success", id: id, deletedCount: deletedCount, message: "Feedback deleted successfully from ACAS_Database" };
}

/**
 * Deletes an individual threaded reply from the Feedback tab.
 */
function deleteFeedbackReplyFromDatabase(data) {
  var replyId = data ? (data.replyId || data.id) : null;
  if (!replyId) return { status: "error", message: "Missing reply ID to delete" };

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedback') || ss.getSheetByName('Feedbacks');
  if (!sheet) return { status: "error", message: "Feedback sheet not found" };

  var dataRange = sheet.getDataRange();
  var values = dataRange.getValues();
  var deletedCount = 0;

  for (var r = values.length - 1; r >= 5; r--) {
    var rowId = String(values[r][0] || "").trim();
    if (rowId === replyId) {
      sheet.deleteRow(r + 1);
      deletedCount++;
    }
  }

  SpreadsheetApp.flush();
  return { status: "success", replyId: replyId, deletedCount: deletedCount, message: "Thread reply deleted successfully from ACAS_Database" };
}

/**
 * Updates the helpful upvote count for a feedback or reply in the Feedback tab.
 */
function upvoteFeedbackInDatabase(data) {
  var id = data ? (data.id || data.feedbackId || data.replyId) : null;
  if (!id) return { status: "error", message: "Missing feedback ID to upvote" };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedback') || ss.getSheetByName('Feedbacks');
  if (!sheet) return { status: "error", message: "Feedback sheet not found" };

  var dataRange = sheet.getDataRange();
  var values = dataRange.getValues();
  for (var r = 5; r < values.length; r++) {
    if (values[r][0] && String(values[r][0]).trim() === String(id).trim()) {
      var currentUpvotes = parseInt(values[r][11], 10) || 0;
      var newUpvotes = (data.upvotes !== undefined && data.upvotes !== null) ? parseInt(data.upvotes, 10) : (currentUpvotes + 1);
      sheet.getRange(r + 1, 12).setValue(newUpvotes);
      SpreadsheetApp.flush();
      return { status: "success", id: id, upvotes: newUpvotes, message: "Upvote synchronized in ACAS_Database" };
    }
  }
  return { status: "error", message: "Feedback ID not found: " + id };
}

// ==========================================
// 17. ZERO-COST COMMUNITY MEDIA STORAGE (GOOGLE DRIVE INTEGRATION)
// Target Drive Path: My Drive > VIRA > Apps > Databases > Alumni > ACAS > Media
// ==========================================

function getProjectTargetMediaFolder(projectCode) {
  var pathSegments = ["VIRA", "Apps", "Databases", "Alumni", projectCode, "Media"];
  var currentFolder = DriveApp.getRootFolder();
  var found = true;
  for (var i = 0; i < pathSegments.length; i++) {
    var seg = pathSegments[i];
    var subFolders = currentFolder.getFoldersByName(seg);
    if (subFolders.hasNext()) {
      currentFolder = subFolders.next();
    } else {
      found = false;
      break;
    }
  }
  if (found) {
    try { currentFolder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    return currentFolder;
  }
  
  // Fallback: Check direct parent folder by projectCode, then its "Media" child
  var pFolders = DriveApp.getFoldersByName(projectCode);
  while (pFolders.hasNext()) {
    var pf = pFolders.next();
    var mediaSubs = pf.getFoldersByName("Media");
    if (mediaSubs.hasNext()) {
      var mf = mediaSubs.next();
      try { mf.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
      return mf;
    }
  }

  // Create path if not existing: My Drive > VIRA > Apps > Databases > Alumni > [projectCode] > Media
  var cur = DriveApp.getRootFolder();
  for (var j = 0; j < pathSegments.length; j++) {
    var name = pathSegments[j];
    var subs = cur.getFoldersByName(name);
    if (subs.hasNext()) {
      cur = subs.next();
    } else {
      cur = cur.createFolder(name);
    }
  }
  try { cur.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  return cur;
}

function uploadCommunityFileToDrive(data) {
  if (!data || (!data.base64Data && !data.dataUrl)) {
    return { status: "error", message: "Missing required file data or base64Data" };
  }

  try {
    var targetFolder = getProjectTargetMediaFolder("ACAS");

    try {
      targetFolder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (shareErr) {}

    var contentType = data.mimeType || "application/octet-stream";
    var rawBase64 = data.base64Data || data.dataUrl;
    if (rawBase64.indexOf(",") > -1) {
      rawBase64 = rawBase64.split(",")[1];
    }
    var decodedBytes = Utilities.base64Decode(rawBase64);
    var rawFileName = data.fileName || data.name || ("file_" + Date.now());
    var cleanFileName = rawFileName.replace(/[<>:"/\\|?*]/g, "_");
    var blob = Utilities.newBlob(decodedBytes, contentType, cleanFileName);

    var file = targetFolder.createFile(blob);
    try {
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (fileShareErr) {}

    var fileId = file.getId();
    var fileSize = file.getSize();
    var formattedSize = formatByteSize(fileSize);

    var viewUrl = (contentType.indexOf("image/") === 0)
      ? ("https://lh3.googleusercontent.com/d/" + fileId)
      : ("https://drive.google.com/file/d/" + fileId + "/view?usp=sharing");
    var downloadUrl = "https://drive.google.com/uc?export=download&id=" + fileId;
    var driveViewUrl = "https://drive.google.com/file/d/" + fileId + "/view?usp=sharing";

    var fileType = "doc";
    if (contentType.indexOf("image/") === 0) fileType = "image";
    else if (contentType.indexOf("audio/") === 0) fileType = "audio";

    recordFileToCommunityFilesTab({
      fileId: fileId,
      fileName: cleanFileName,
      fileType: fileType,
      fileSize: formattedSize,
      uploaderName: data.uploaderName || data.authorName || "Community Member",
      alumnusId: data.alumnusId || "",
      category: data.category || "Community Discussion",
      discussionId: data.discussionId || data.threadId || "",
      viewUrl: viewUrl,
      downloadUrl: downloadUrl
    });

    return {
      status: "success",
      fileId: fileId,
      name: cleanFileName,
      type: fileType,
      mimeType: contentType,
      size: formattedSize,
      bytes: fileSize,
      url: viewUrl,
      downloadUrl: downloadUrl,
      driveViewUrl: driveViewUrl
    };
  } catch (err) {
    return { status: "error", message: "Failed to upload to Google Drive: " + err.toString() };
  }
}

function formatByteSize(bytes) {
  if (!bytes || bytes === 0) return "0 KB";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1048576).toFixed(2) + " MB";
}

function recordFileToCommunityFilesTab(fileInfo) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Community_Files') || ss.getSheetByName('Community_Media');
    if (!sheet) {
      setupCommunityFilesTab();
      sheet = ss.getSheetByName('Community_Files') || ss.getSheetByName('Community_Media');
    }
    if (!sheet) return;

    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";

    var newRow = [
      fileInfo.fileId,
      nowStr,
      fileInfo.fileName,
      fileInfo.fileType.toUpperCase(),
      fileInfo.fileSize,
      fileInfo.uploaderName,
      fileInfo.alumnusId,
      fileInfo.category,
      fileInfo.discussionId,
      fileInfo.viewUrl,
      fileInfo.downloadUrl,
      "Active • Available on Drive"
    ];

    sheet.appendRow(newRow);
    var lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 1, 1, newRow.length)
      .setFontFamily('Calibri').setFontSize(10).setFontWeight('normal')
      .setVerticalAlignment('middle').setWrap(false);
    sheet.setRowHeight(lastRow, 24);
  } catch (e) {
    console.error("Error logging to Community_Files tab:", e);
  }
}

function setupCommunityFilesTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Community_Files');
  if (!sheet) {
    sheet = ss.insertSheet('Community_Files');
  }

  sheet.getRange('A1:L1').merge();
  sheet.getRange('A1').setValue('ADITANAR COLLEGE OF ARTS & SCIENCE • ALUMNI COMMUNITY MEDIA & FILES VAULT')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:L2').merge();
  sheet.getRange('A2').setValue('Aditanar College of Arts & Science, Tiruchendur | Zero-Cost Cloud Storage (Google Drive: ACAS_Community_Media_Vault)')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  sheet.getRange('A3:C3').merge();
  sheet.getRange('A3').setValue('🔙 Return to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#fef3c7')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('D3:L3').merge();
  sheet.getRange('D3').setValue('💡 All documents, pictures, and voice notes shared in Community Discussions are stored in Google Drive and cataloged here.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#0f172a').setBackground('#e0f2fe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    'File ID', 'Uploaded Timestamp (IST)', 'File Name', 'Media Type',
    'File Size', 'Uploader Name', 'Alumni ID', 'Discussion Category',
    'Discussion ID', 'Public View / Stream Link', 'Direct Download Link', 'Storage Status'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(11).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle')
    .setWrap(true);
  sheet.setRowHeight(5, 28);
  sheet.setFrozenRows(5);
}

function getCommunityFilesList() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Community_Files') || ss.getSheetByName('Community_Media');
    if (!sheet) return { status: "success", files: [] };

    var values = sheet.getDataRange().getValues();
    if (values.length <= 5) return { status: "success", files: [] };

    var files = [];
    for (var r = 5; r < values.length; r++) {
      var row = values[r];
      if (!row || !row[0] || String(row[0]).startsWith("File ID")) continue;

      files.push({
        fileId: String(row[0]).trim(),
        timestamp: String(row[1]).trim(),
        fileName: String(row[2]).trim(),
        fileType: String(row[3]).trim().toLowerCase(),
        fileSize: String(row[4]).trim(),
        uploaderName: String(row[5]).trim(),
        alumnusId: String(row[6]).trim(),
        category: String(row[7]).trim(),
        discussionId: String(row[8]).trim(),
        viewUrl: String(row[9]).trim(),
        downloadUrl: String(row[10]).trim(),
        status: String(row[11]).trim()
      });
    }

    return { status: "success", count: files.length, files: files };
  } catch (err) {
    return { status: "error", message: err.toString(), files: [] };
  }
}

function purgeCommunityMediaFiles(data) {
  var filter = (data && data.filter) ? String(data.filter).toLowerCase() : "all";
  var purgedCount = 0;
  var purgedBytes = 0;
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var filesSheet = ss.getSheetByName('Community_Files') || ss.getSheetByName('Community_Media');
  
  try {
    if (filesSheet && filesSheet.getLastRow() > 5) {
      var numRows = filesSheet.getLastRow() - 5;
      var dataRange = filesSheet.getRange(6, 1, numRows, 12);
      var values = dataRange.getValues();
      var now = Date.now();
      var ninetyDaysMs = 90 * 24 * 60 * 60 * 1000;
      var rowsToKeep = [];

      for (var i = 0; i < values.length; i++) {
        var row = values[i];
        var fileId = String(row[0]).trim();
        var timestampStr = String(row[1]).trim();
        var fileType = String(row[3]).trim().toUpperCase();
        var fileSizeStr = String(row[4]).trim();
        
        var shouldPurge = false;
        if (filter === "all") {
          shouldPurge = true;
        } else if (filter === "voice_notes" && (fileType === "AUDIO" || fileType.indexOf("VOICE") !== -1)) {
          shouldPurge = true;
        } else if (filter === "old_90") {
          var fileDate = new Date(timestampStr).getTime();
          if (!isNaN(fileDate) && (now - fileDate > ninetyDaysMs)) {
            shouldPurge = true;
          }
        } else if (filter === "docs_large") {
          if (fileSizeStr.indexOf("MB") !== -1) {
            var mb = parseFloat(fileSizeStr);
            if (mb > 10) shouldPurge = true;
          }
        }

        if (shouldPurge && fileId) {
          try {
            var driveFile = DriveApp.getFileById(fileId);
            if (driveFile) {
              driveFile.setTrashed(true);
              purgedBytes += driveFile.getSize();
            }
          } catch (e) {}
          purgedCount++;
        } else {
          rowsToKeep.push(row);
        }
      }

      filesSheet.getRange(6, 1, Math.max(numRows, 1), 12).clearContent();
      if (rowsToKeep.length > 0) {
        filesSheet.getRange(6, 1, rowsToKeep.length, 12).setValues(rowsToKeep)
          .setFontFamily('Calibri').setFontSize(10).setVerticalAlignment('middle');
      }
    }

    if (filter === "all") {
      var fbSheet = ss.getSheetByName('Feedback') || ss.getSheetByName('Feedbacks');
      if (fbSheet && fbSheet.getLastRow() > 5) {
        var fbRows = fbSheet.getLastRow() - 5;
        var attRange = fbSheet.getRange(6, 14, fbRows, 1);
        var emptyAtts = [];
        for (var f = 0; f < fbRows; f++) emptyAtts.push([""]);
        attRange.setValues(emptyAtts);
      }
    }

    var logSheet = ss.getSheetByName('Daily_Log');
    if (logSheet) {
      var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
      var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
      var logId = "LOG-" + Utilities.formatDate(new Date(), timeZone, "yyyyMMdd") + "-" + String(Date.now()).slice(-4);
      logSheet.appendRow([
        logId,
        nowStr,
        "Super Admin",
        "Storage Maintenance",
        "ACAS_Community_Media_Vault",
        "Purged " + purgedCount + " media files from Google Drive (Filter: " + filter + "). Freed " + formatByteSize(purgedBytes) + " of space.",
        "Verified Completed"
      ]);
    }

    return {
      status: "success",
      purgedCount: purgedCount,
      purgedBytes: purgedBytes,
      formattedPurgedSize: formatByteSize(purgedBytes),
      filter: filter,
      message: "Successfully purged " + purgedCount + " media files. Google Drive storage cleared!"
    };
  } catch (err) {
    return { status: "error", message: "Error purging media: " + err.toString() };
  }
}

function getStorageStatistics() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Community_Files') || ss.getSheetByName('Community_Media');
    var totalFiles = 0;
    var photoCount = 0;
    var docCount = 0;
    var audioCount = 0;
    var totalBytes = 0;
    var folderUrl = "";

    try {
      var folders = DriveApp.getFoldersByName("ACAS_Community_Media_Vault");
      if (folders.hasNext()) {
        folderUrl = folders.next().getUrl();
      }
    } catch (e) {}

    if (sheet && sheet.getLastRow() > 5) {
      var values = sheet.getRange(6, 1, sheet.getLastRow() - 5, 12).getValues();
      totalFiles = values.length;
      for (var i = 0; i < values.length; i++) {
        var r = values[i];
        var type = String(r[3]).toUpperCase();
        var sizeStr = String(r[4]);
        if (type === "IMAGE") photoCount++;
        else if (type === "AUDIO") audioCount++;
        else docCount++;

        if (sizeStr.indexOf("KB") !== -1) totalBytes += parseFloat(sizeStr) * 1024;
        else if (sizeStr.indexOf("MB") !== -1) totalBytes += parseFloat(sizeStr) * 1048576;
      }
    }

    return {
      status: "success",
      totalFiles: totalFiles,
      photoCount: photoCount,
      docCount: docCount,
      audioCount: audioCount,
      totalBytes: totalBytes,
      formattedTotalSize: formatByteSize(totalBytes),
      folderUrl: folderUrl
    };
  } catch (err) {
    return { status: "error", message: err.toString() };
  }
}

function setupJobOpportunitiesTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Job_Opportunities');
  if (!sheet) {
    sheet = ss.insertSheet('Job_Opportunities');
  }
  if (sheet.getLastRow() >= 5) return sheet;

  sheet.getRange('A1:R1').merge();
  sheet.getRange('A1').setValue('ALUMNI JOBS, WALK-INS & CAREER OPPORTUNITIES (WITH BENEFITED COMMENTS)')
    .setFontFamily('Calibri').setFontSize(13).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e293b')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 34);

  sheet.getRange('A2:R2').merge();
  sheet.getRange('A2').setValue('All Alumni-Uploaded Flyers, Walk-In Notices, Referrals & Benefited Outcome Comments Synced Live')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#e0e7ff')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  var headers = [
    'Entry ID', 'Timestamp (IST)', 'Entry Type', 'Parent Job ID',
    'Author Name', 'Author Batch', 'Job Title', 'Category / Outcome',
    'Company', 'Location', 'Description / Comment', 'Experience',
    'Qualification', 'Contact', 'Flyer Images JSON', 'Apply URL',
    'Event / Walk-In Date', 'Benefited Count'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  sheet.setRowHeight(5, 28);
  sheet.setFrozenRows(5);
  return sheet;
}

function handleJobAction(action, data) {
  if (!data) return { status: "error", message: "Missing job payload" };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Job_Opportunities') || setupJobOpportunitiesTab();
  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = data.timestamp || (Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST");

  if (action === "recordJob") {
    var jobId = data.id || ("JOB-" + String(Date.now()).slice(-6));
    var imgs = Array.isArray(data.images) ? JSON.stringify(data.images) : (data.imageUrl || "");
    sheet.appendRow([
      jobId, nowStr, "Job Opening", "",
      data.postedBy || "Alumnus", data.postedBatch || "",
      data.title || "", data.category || "full-time",
      data.company || "", data.location || "",
      data.description || "", data.experience || "",
      data.qualification || "", data.contact || "",
      imgs, data.applyUrl || "",
      data.eventDate || "", parseInt(data.benefitedCount, 10) || 1
    ]);
    return { status: "success", jobId: jobId, message: "Job opening saved to Job_Opportunities" };
  }

  if (action === "recordJobComment") {
    var cId = data.id || ("JCOM-" + String(Date.now()).slice(-6));
    sheet.appendRow([
      cId, nowStr, "Benefited Comment", data.jobId || "",
      data.authorName || "Alumni Member", data.authorBatch || "",
      "", data.outcome || "benefited",
      "", "", data.comment || "", "", "", "", "", "", "", 0
    ]);
    return { status: "success", commentId: cId, message: "Job comment saved to Job_Opportunities" };
  }

  if (action === "upvoteJob") {
    var targetId = data.id;
    var vals = sheet.getDataRange().getValues();
    for (var r = 5; r < vals.length; r++) {
      if (String(vals[r][0]).trim() === String(targetId).trim()) {
        var cur = parseInt(vals[r][17], 10) || 0;
        var nextVal = data.benefitedCount ? Math.max(cur, parseInt(data.benefitedCount, 10)) : (cur + 1);
        sheet.getRange(r + 1, 18).setValue(nextVal);
        return { status: "success", jobId: targetId, benefitedCount: nextVal };
      }
    }
    return { status: "not_found", jobId: targetId };
  }

  if (action === "deleteJob" || action === "deleteJobComment") {
    var delId = data.id;
    var values = sheet.getDataRange().getValues();
    for (var i = values.length - 1; i >= 5; i--) {
      if (String(values[i][0]).trim() === String(delId).trim() || (action === "deleteJob" && String(values[i][3]).trim() === String(delId).trim())) {
        sheet.deleteRow(i + 1);
      }
    }
    return { status: "success", deletedId: delId };
  }

  return { status: "error", message: "Unsupported job action" };
}