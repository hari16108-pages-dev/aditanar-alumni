# Master ACAS Database Excel Generation Script (12 Worksheets, Clean Tables, Generous Column Widths)
param(
    [string]$OutputPath = "c:\SRIMATHI RADHARANI\SRI RADHA KRSNA\SATHYABAMA\android OS\apps creation\ACAS\ACAS_Database.xlsx"
)

$ErrorActionPreference = "Stop"

Write-Host "Initializing Excel COM Object..."
$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$excel.DisplayAlerts = $false

try {
    $workbook = $excel.Workbooks.Add()

    # BGR Color Constants for Excel COM
    $COLOR_NAVY_DARK   = 2758415   # #0F172A (Deep Navy)
    $COLOR_NAVY_HEADER = 9058846   # #1E3A8A (Royal Navy)
    $COLOR_NAVY_ACCENT = 12423450  # #1E40AF
    $COLOR_GOLD_DARK   = 423897    # #D97706
    $COLOR_GOLD_ACCENT = 761589    # #F59E0B
    $COLOR_LIGHT_GOLD  = 13104126  # #FEF3C7
    $COLOR_LIGHT_BLUE  = 16445934  # #E0F2FE
    $COLOR_ZEBRA_LIGHT = 16579320  # #F8FAFC
    $COLOR_BORDER      = 14800331  # #CBD5E1
    $COLOR_BORDER_DARK = 10066329  # #999999
    $COLOR_WHITE       = 16777215  # #FFFFFF

    # Helper function to style a navigation button / link cell
    function Set-NavButton($cell, $targetSheet, $displayText) {
        $cell.Formula = "=HYPERLINK(`"#'$targetSheet'!A1`", `"$displayText`")"
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 10
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_NAVY_HEADER
        $cell.Font.Underline = $false
        $cell.Interior.Color = $COLOR_LIGHT_GOLD
        $cell.HorizontalAlignment = -4108 # xlCenter
        $cell.VerticalAlignment = -4108
        $cell.Borders.Color = $COLOR_GOLD_DARK
        $cell.Borders.Weight = 2 # xlThin
    }

    # =========================================================================
    # SHEET 1: Table_of_Contents (Master Navigation Hub & Dashboard)
    # =========================================================================
    Write-Host "Creating Sheet 1: Table of Contents..."
    $ws0 = $workbook.Sheets.Item(1)
    $ws0.Name = "Table_of_Contents"

    # Main Header Banner
    $ws0.Range("A1:F1").Merge()
    $ws0.Range("A1").Value2 = "ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • ALUMNI NETWORK"
    $ws0.Range("A1").Font.Name = "Calibri"
    $ws0.Range("A1").Font.Size = 16
    $ws0.Range("A1").Font.Bold = $true
    $ws0.Range("A1").Font.Color = $COLOR_WHITE
    $ws0.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws0.Range("A1").RowHeight = 35
    $ws0.Range("A1").VerticalAlignment = -4108
    $ws0.Range("A1").HorizontalAlignment = -4108

    # Subtitle Banner
    $ws0.Range("A2:F2").Merge()
    $ws0.Range("A2").Value2 = "Virapandianpatnam, Tiruchendur – 628 216 | Manonmaniam Sundaranar University | Founder: Thiru Si. Pa. Aditanar • Patron: Padmashri Dr. B. Sivanthi Adityan"
    $ws0.Range("A2").Font.Name = "Calibri"
    $ws0.Range("A2").Font.Size = 11
    $ws0.Range("A2").Font.Bold = $true
    $ws0.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws0.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws0.Range("A2").RowHeight = 22
    $ws0.Range("A2").VerticalAlignment = -4108
    $ws0.Range("A2").HorizontalAlignment = -4108

    # Navigation Guide Banner
    $ws0.Range("A3:F3").Merge()
    $ws0.Range("A3").Value2 = "📌 TABLE OF CONTENTS & QUICK ACCESS DASHBOARD — Click any module button below for instant navigation"
    $ws0.Range("A3").Font.Name = "Calibri"
    $ws0.Range("A3").Font.Size = 10
    $ws0.Range("A3").Font.Bold = $true
    $ws0.Range("A3").Font.Color = $COLOR_NAVY_HEADER
    $ws0.Range("A3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws0.Range("A3").RowHeight = 20
    $ws0.Range("A3").VerticalAlignment = -4108
    $ws0.Range("A3").HorizontalAlignment = -4108

    # KPI / Metric Summary Cards (Rows 5-6)
    $kpis = @(
        @{ Label = "Total Alumni Roster"; Col = "A:A" },
        @{ Label = "Batches Documented"; Value = "60+ (1965–2026+)"; Col = "B:B" },
        @{ Label = "Available Mentors"; Col = "C:C" },
        @{ Label = "Memories & Tributes"; Col = "D:D" },
        @{ Label = "Verified Mobiles"; Col = "E:E" },
        @{ Label = "Live Chat Messages"; Col = "F:F" }
    )

    $ws0.Rows.Item(5).RowHeight = 18
    $ws0.Rows.Item(6).RowHeight = 28

    for ($i = 0; $i -lt $kpis.Length; $i++) {
        $colIdx = $i + 1
        $lblCell = $ws0.Cells.Item(5, $colIdx)
        $lblCell.Value2 = $kpis[$i].Label
        $lblCell.Font.Name = "Calibri"
        $lblCell.Font.Size = 9
        $lblCell.Font.Bold = $true
        $lblCell.Font.Color = $COLOR_NAVY_DARK
        $lblCell.Interior.Color = $COLOR_LIGHT_BLUE
        $lblCell.HorizontalAlignment = -4108
        $lblCell.VerticalAlignment = -4108
        $lblCell.Borders.Color = $COLOR_BORDER

        $valCell = $ws0.Cells.Item(6, $colIdx)
        if ($kpis[$i].Value) {
            $valCell.Value2 = $kpis[$i].Value
        }
        $valCell.Font.Name = "Calibri"
        $valCell.Font.Size = 14
        $valCell.Font.Bold = $true
        $valCell.Font.Color = $COLOR_NAVY_HEADER
        $valCell.Interior.Color = $COLOR_WHITE
        $valCell.HorizontalAlignment = -4108
        $valCell.VerticalAlignment = -4108
        $valCell.Borders.Color = $COLOR_BORDER
    }

    # Refresh & Recalculation Control Bar (Row 7)
    $ws0.Range("A7:D7").Merge()
    $ws0.Range("A7").Value2 = "🔄 Dashboard Sync Status: Live Formulas Active (Auto-updating) | Press F9 (Excel) or Ctrl+R (Sheets) to force refresh"
    $ws0.Range("A7").Font.Name = "Calibri"
    $ws0.Range("A7").Font.Size = 9
    $ws0.Range("A7").Font.Italic = $true
    $ws0.Range("A7").Font.Color = $COLOR_NAVY_DARK
    $ws0.Range("A7").Interior.Color = $COLOR_LIGHT_BLUE
    $ws0.Range("A7").VerticalAlignment = -4108
    $ws0.Range("A7").HorizontalAlignment = -4108
    $ws0.Range("A7").Borders.Color = $COLOR_BORDER

    $ws0.Range("E7:F7").Merge()
    $cRefresh = $ws0.Range("E7")
    $cRefresh.Value2 = "🔄 REFRESH TABLE OF CONTENTS"
    $cRefresh.Font.Name = "Calibri"
    $cRefresh.Font.Size = 9.5
    $cRefresh.Font.Bold = $true
    $cRefresh.Font.Color = $COLOR_WHITE
    $cRefresh.Interior.Color = $COLOR_NAVY_HEADER
    $cRefresh.VerticalAlignment = -4108
    $cRefresh.HorizontalAlignment = -4108
    $cRefresh.Borders.Color = $COLOR_GOLD_DARK
    $ws0.Hyperlinks.Add($cRefresh, "", "'Table_of_Contents'!A1", "Click to refresh view", "🔄 REFRESH TABLE OF CONTENTS")
    $ws0.Rows.Item(7).RowHeight = 22

    # Section Title for Navigation Hub
    $ws0.Range("A8:F8").Merge()
    $ws0.Range("A8").Value2 = "📑 MASTER TABLE OF CONTENTS — ALL WORKBOOK MODULES"
    $ws0.Range("A8").Font.Name = "Calibri"
    $ws0.Range("A8").Font.Size = 12
    $ws0.Range("A8").Font.Bold = $true
    $ws0.Range("A8").Font.Color = $COLOR_WHITE
    $ws0.Range("A8").Interior.Color = $COLOR_NAVY_HEADER
    $ws0.Range("A8").RowHeight = 25
    $ws0.Range("A8").VerticalAlignment = -4108
    $ws0.Range("A8").HorizontalAlignment = -4108

    # Navigation Table Headers (Row 9)
    $tocHeaders = @("Module Name", "Direct Navigation Link", "Module Purpose & Description", "Key Data Fields Included", "Target Audience", "Recommended Quick Actions")
    for ($c = 0; $c -lt $tocHeaders.Length; $c++) {
        $cell = $ws0.Cells.Item(9, $c + 1)
        $cell.Value2 = $tocHeaders[$c]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_DARK
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws0.Rows.Item(9).RowHeight = 28

    # Navigation Modules Table Data (All 11 Core Modules)
    $tocModules = @(
        @{
            Name = "1. Alumni Directory & Master Roster"
            Sheet = "Alumni_Directory"
            BtnText = "👉 Open Alumni Directory"
            Desc = "Comprehensive 23-column master directory of all registered Aditanar College graduates across Sciences, Arts, Commerce, IT & Research. Fully searchable & filterable across all degrees, years, and global locations."
            Fields = "Reg ID, Salutation, Full Name, ACAS Degree, Batch Year, Era, Roll No, Professor / Guide, Specialization, Designation, Organization, Sector, City, Country, Email, Phone/WhatsApp, LinkedIn, Mentor Availability, Contributions, Cherished Memory, Status"
            Audience = "Alumni Committee, Batch Representatives, Alumni searching for peers"
            Actions = "• Add new registration`n• Filter by Batch/Country`n• Identify willing student mentors"
        },
        @{
            Name = "2. Chronicle of Batches & Coordinators"
            Sheet = "Batches_&_Coordinators"
            BtnText = "👉 Open Batches & Coordinators"
            Desc = "Historical 60-year chronological legacy (1965–2026+) structured across six decades. Highlights departmental milestones, key academic programs, and designated batch anchor contacts."
            Fields = "Era / Decade (1960s to 2020s), Graduation Period, Key Academic Programs, Historical Milestones & Focus, Designated Batch Coordinator, Degree & Batch, Contact Channel, Outreach Status"
            Audience = "Batch Coordinators, Class Representatives, Reunion Steering Committee"
            Actions = "• View designated batch anchors`n• Volunteer for unrepresented years`n• Coordinate batch reunions"
        },
        @{
            Name = "3. Memories & Tribute Wall"
            Sheet = "Memories_&_Tributes"
            BtnText = "👉 Open Memories & Tributes"
            Desc = "Open community tribute wall recording cherished memories of Founder Thiru Si. Pa. Aditanar, Patron Dr. B. Sivanthi Adityan, Tiruchendur beach walks, volleyball championships, and college day fests."
            Fields = "Memory ID, Author Name & Salutation, Graduation Batch & Degree, Current Location (City/Country), Unforgettable Memory / Tribute, Date Posted, Wall Display Status"
            Audience = "All Alumni, Faculty, Students & Scholars"
            Actions = "• Read tributes to Founders & Faculty`n• Submit a fond campus memory`n• Publish approved reminiscences"
        },
        @{
            Name = "4. Mentorship & Giving Back Program"
            Sheet = "Mentorship_Tracks"
            BtnText = "👉 Open Mentorship Tracks"
            Desc = "Structured mentorship streams connecting current students and younger scholars with accomplished alumni leaders across Civil Services (TNPSC/UPSC), IT Software (Zoho/AWS/Google), Maritime Port Logistics, Higher Research, and Sports Excellence."
            Fields = "Track ID (Civil Services, IT Software, Maritime Logistics, Higher Research, Sports), Mentorship Domain, Target Beneficiaries, Guidance Scope, Mentor Leads, Affiliated Institutions, Status"
            Audience = "Current UG/PG/Ph.D Students, Aspiring Researchers, Alumni Mentors"
            Actions = "• Explore active mentorship tracks`n• Connect with track leads`n• Volunteer as an industry/academic mentor"
        },
        @{
            Name = "5. Patron & Department Overview"
            Sheet = "Patron_&_Portal_Overview"
            BtnText = "👉 Open Patron & Overview"
            Desc = "Official college heritage background, Founder Thiru Si. Pa. Aditanar's vision, Patron Padmashri Dr. B. Sivanthi Adityan's sports legacy, Principal Dr. V. Gopalakrishnan's address, and administrative guidelines."
            Fields = "Institution Heritage, Founder Profile, Patron Legacy, Principal Address, Degree Program Profiles, Portal Dimensions, Drive Usage Guidelines, Official Contact Email"
            Audience = "General Public, New Registrants, University Administrators"
            Actions = "• Read Founder & Principal welcome address`n• Review sheet administration tips`n• Access official contact email"
        },
        @{
            Name = "6. Daily Log & Audit Trail"
            Sheet = "Daily_Log"
            BtnText = "👉 Open Daily Log"
            Desc = "Real-time chronological log of administrative actions, alumni directory updates, security credential changes, and system sync events."
            Fields = "Log ID, Timestamp, Operator / Role, Action Category, Target Sheet / Module, Detailed Description & Modifications, Sync Status"
            Audience = "Super Admin (vira), Organizing Committee, System Administrators"
            Actions = "• Review daily database modifications`n• Track alumni directory changes`n• Audit security credential updates"
        },
        @{
            Name = "7. Conference & Live Chat Stream"
            Sheet = "Chat"
            BtnText = "👉 Open Live Chat Log"
            Desc = "Real-time unified communication archive capturing all text discussions, voice notes, in-meeting chat, and announcements across channels (#acas-general, #science-faculty, etc.). Synced live bidirectionally with web portal."
            Fields = "Message ID, Timestamp (IST), Channel / Room, Sender Name, Sender Role / Degree, Sender Mobile / Badge, Message Content / Text, Media / Attachment Type, Reply To, Anti-Deletion Status, Cloud Sync State"
            Audience = "All Alumni, Meeting Attendees, System Administrators"
            Actions = "• Monitor live discussions`n• Audit chat messages`n• Sync instant web messages"
        },
        @{
            Name = "8. Mobile Authentication & Identity Registry"
            Sheet = "Mobile_Auth_Registry"
            BtnText = "👉 Open Mobile Auth Registry"
            Desc = "Dedicated OTP-verified mobile authentication registry. Captures authentic phone logins, verification timestamps, and alumni identity linkages in real time."
            Fields = "Log ID, Verified Timestamp (IST), Mobile Number (E.164), Country Code, Authentication Status, Alumni ID, Registered Full Name, Batch & Degree, Database Sync State"
            Audience = "Security Admin, Verifiers, System Operators"
            Actions = "• Monitor real-time OTP logins`n• Audit phone verification timestamps`n• Match mobile identities with directory"
        },
        @{
            Name = "9. Diamond Jubilee & Reunion Event RSVP"
            Sheet = "Event_RSVP"
            BtnText = "👉 Open Event RSVP"
            Desc = "Master attendee registrations and RSVP submissions for the upcoming ACAS Diamond Jubilee Grand Homecoming 2026, Departmental Seminars, and Virtual Gatherings."
            Fields = "RSVP ID, Event Title, Event Date, Alumnus Full Name, Degree & Batch, Mobile / WhatsApp, Email Address, Attendance Mode, Accompanying Guests, Dietary Preference, RSVP Status"
            Audience = "Event Steering Committee, Department Coordinators, Hospitality Team"
            Actions = "• Track confirmed attendee counts`n• Monitor catering & seating logistics`n• Send automated event passes"
        },
        @{
            Name = "10. Alumni Endowment, Scholarships & Giving Back"
            Sheet = "Donations_&_Giving"
            BtnText = "👉 Open Donations & Giving"
            Desc = "Official ledger documenting voluntary contributions, student endowment scholarships, science laboratory modernization grants, and campus sports coaching funds."
            Fields = "Contribution ID, Date, Donor Full Name, Degree & Batch, Contribution Category, Target Endowment / Purpose, Pledged Amount (INR), Payment / Transaction Ref, Public Wall Recognition, Receipt & Audit Status"
            Audience = "Treasury, Endowment Board, Principal & Convenor"
            Actions = "• Review philanthropic contributions`n• Allocate student scholarship funds`n• Issue digital tax-exempt receipts"
        },
        @{
            Name = "11. Career Opportunities & Job Referral Board"
            Sheet = "Job_Board"
            BtnText = "👉 Open Job Board"
            Desc = "Alumni-sponsored recruitment board featuring fresh graduate hirings, lateral openings, internships, and corporate placement referrals across Tamil Nadu and global companies."
            Fields = "Job ID, Date Posted, Job Title, Hiring Organization / Company, Work Location, Domain / Stream, Experience Required, Contact / Referral Alumnus, Alumnus Batch & Email, Application Link / WhatsApp, Status"
            Audience = "Graduating Students, Job Seekers, Hiring Managers & Alumni Recruiters"
            Actions = "• Post new corporate openings`n• Refer talented ACAS graduates`n• Track placement outcomes"
        },
        @{
            Name = "12. Community Feedbacks, Reviews & Threaded Discussions"
            Sheet = "Feedback"
            BtnText = "👉 Open Feedback & Reviews"
            Desc = "Real-time portal feedback, star ratings, and community discussion threads submitted by alumni, students, and guests, with instant bidirectional cloud sync."
            Fields = "Feedback / Reply ID, Logged Timestamp (IST), Entry Type, Parent Feedback ID, Author Name, Author Role / Status, Alumni ID, Degree & Batch, Star Rating (1-5), Category / Topic, Review / Reply Content, Helpful Upvotes, Verification State"
            Audience = "Alumni, Faculty, Students, Portal Administrators & Community Visitors"
            Actions = "• Review webapp feedback & ratings`n• Moderate community discussion threads`n• Push real-time cloud updates to webapp"
        }
    )

    $startRowTOC = 10
    for ($i = 0; $i -lt $tocModules.Length; $i++) {
        $rIdx = $startRowTOC + $i
        $mod = $tocModules[$i]

        $c1 = $ws0.Cells.Item($rIdx, 1)
        $c1.Value2 = $mod.Name
        $c1.Font.Name = "Calibri"
        $c1.Font.Size = 10
        $c1.Font.Bold = $true
        $c1.Font.Color = $COLOR_NAVY_DARK
        $c1.VerticalAlignment = -4108

        $c2 = $ws0.Cells.Item($rIdx, 2)
        Set-NavButton $c2 $mod.Sheet $mod.BtnText
        $c2.Font.Size = 10

        $c3 = $ws0.Cells.Item($rIdx, 3)
        $c3.Value2 = $mod.Desc
        $c3.Font.Name = "Calibri"
        $c3.Font.Size = 10
        $c3.WrapText = $true
        $c3.VerticalAlignment = -4108

        $c4 = $ws0.Cells.Item($rIdx, 4)
        $c4.Value2 = $mod.Fields
        $c4.Font.Name = "Calibri"
        $c4.Font.Size = 9
        $c4.WrapText = $true
        $c4.VerticalAlignment = -4108

        $c5 = $ws0.Cells.Item($rIdx, 5)
        $c5.Value2 = $mod.Audience
        $c5.Font.Name = "Calibri"
        $c5.Font.Size = 9
        $c5.WrapText = $true
        $c5.VerticalAlignment = -4108

        $c6 = $ws0.Cells.Item($rIdx, 6)
        $c6.Value2 = $mod.Actions
        $c6.Font.Name = "Calibri"
        $c6.Font.Size = 9
        $c6.WrapText = $true
        $c6.VerticalAlignment = -4108

        $ws0.Rows.Item($rIdx).RowHeight = 62
    }

    # Set custom column widths for Table_of_Contents
    $ws0.Columns.Item(1).ColumnWidth = 28
    $ws0.Columns.Item(2).ColumnWidth = 26
    $ws0.Columns.Item(3).ColumnWidth = 52
    $ws0.Columns.Item(4).ColumnWidth = 42
    $ws0.Columns.Item(5).ColumnWidth = 32
    $ws0.Columns.Item(6).ColumnWidth = 35

    # =========================================================================
    # SHEET 2: Alumni_Directory (Master Alumni Registration & Directory)
    # =========================================================================
    Write-Host "Creating Sheet 2: Alumni Directory & Registrations..."
    $ws1 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws0)
    $ws1.Name = "Alumni_Directory"

    $ws1.Range("A1:W1").Merge()
    $ws1.Range("A1").Value2 = "ACAS • ALUMNI REGISTRATION & DIRECTORY DATABASE"
    $ws1.Range("A1").Font.Name = "Calibri"
    $ws1.Range("A1").Font.Size = 16
    $ws1.Range("A1").Font.Bold = $true
    $ws1.Range("A1").Font.Color = $COLOR_WHITE
    $ws1.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws1.Range("A1").RowHeight = 35
    $ws1.Range("A1").VerticalAlignment = -4108
    $ws1.Range("A1").HorizontalAlignment = -4108

    $ws1.Range("A2:W2").Merge()
    $ws1.Range("A2").Value2 = "Aditanar College of Arts and Science (Estd. 1965), Virapandianpatnam, Tiruchendur | Manonmaniam Sundaranar University"
    $ws1.Range("A2").Font.Name = "Calibri"
    $ws1.Range("A2").Font.Size = 11
    $ws1.Range("A2").Font.Bold = $true
    $ws1.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws1.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws1.Range("A2").RowHeight = 22
    $ws1.Range("A2").VerticalAlignment = -4108
    $ws1.Range("A2").HorizontalAlignment = -4108

    $ws1.Range("A3:C3").Merge()
    $cBack1 = $ws1.Range("A3")
    Set-NavButton $cBack1 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws1.Range("D3:W3").Merge()
    $ws1.Range("D3").Value2 = "💡 Tip: Use the column filter dropdowns on Row 5 to quickly search by Batch Year, Degree, Country, or Mentor availability."
    $ws1.Range("D3").Font.Name = "Calibri"
    $ws1.Range("D3").Font.Size = 9.5
    $ws1.Range("D3").Font.Italic = $true
    $ws1.Range("D3").Font.Color = $COLOR_NAVY_DARK
    $ws1.Range("D3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws1.Range("D3").VerticalAlignment = -4108
    $ws1.Rows.Item(3).RowHeight = 24

    $headers1 = @(
        "Reg ID", "Salutation", "Full Name", "ACAS Degree", "Batch Year", "Era / Decade",
        "Roll No / Reg No", "Professor / Guide", "Specialization / Major", "Current Designation",
        "Current Organization / University", "Industry / Domain Sector", "City / District",
        "Country", "Official / Primary Email", "Phone / WhatsApp", "LinkedIn / Web Profile",
        "Available for Mentorship", "Willing to Offer", "Willing to Fund",
        "College Day / Tribute Memory", "Registration Timestamp", "Membership Status"
    )

    for ($col = 0; $col -lt $headers1.Length; $col++) {
        $cell = $ws1.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers1[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws1.Rows.Item(5).RowHeight = 28

    # Populate 56 Seed Alumni Records
    $alumniSeed = @(
        # 1960s Pioneer Era
        @("acas-1967-001","Thiru","M. S. Sundaram","B.A. Economics","1967","1960s (Pioneer)","65-EC-012","Prof. K. Subramanian","Macroeconomics & Agriculture","Senior Advocate & Tax Consultant","Madras High Court","Legal & Judiciary","Chennai","India","mssundaram.tax@gmail.com","+91 94441 23450","linkedin.com/in/mssundaram-tax","Yes - Legal & Civil Services","Legal Guidance, Internships","Yes - Founder Aditanar Memorial Fund","Attending inaugural college assembly addressed by Ayya Si. Pa. Aditanar in 1965.","2026-11-15 10:15:00","Verified Active Member"),
        @("acas-1968-002","Thiru","K. Arumugaperumal","B.Sc. Mathematics","1968","1960s (Pioneer)","66-MT-004","Prof. S. Narayanan","Algebra & Analytical Geometry","Retired Headmaster","Govt Higher Secondary School","Secondary Education","Tiruchendur","India","k.arumugaperumal.hm@gmail.com","+91 98421 88762","linkedin.com/in/arumugaperumal-math","Yes - School Teaching & B.Ed","Pedagogy Mentoring, Book Donations","Yes - Student Tuition Scholarships","Early morning math practicals overlooking the azure waters of Tiruchendur beach.","2026-11-15 11:20:00","Verified Active Member"),
        @("acas-1969-003","Dr.","P. Somasundaram","B.Sc. Physics","1969","1960s (Pioneer)","67-PH-018","Prof. V. Ramamurthy","Optics & Electronics","Emeritus Professor of Physics","Madurai Kamaraj University","Higher Education & Research","Madurai","India","somasundaram.phy@gmail.com","+91 94432 55410","linkedin.com/in/drsomasundaram-phy","Yes - Academic & CSIR-NET","Research Guidance, Lab Modernization","Yes - Physics Lab Equipment Fund","Setting up our very first optical bench in the new science block.","2026-11-15 12:05:00","Verified Active Member"),
        @("acas-1970-004","Thiru","T. Ramakrishnan","B.A. Tamil Literature","1970","1960s (Pioneer)","68-TL-022","Prof. M. Shanmugavel","Classical Sangam Literature","Senior Journalist & Editor","Dina Thanthi Bureau","Journalism & Mass Media","Tirunelveli","India","ramakrishnan.thanthi@gmail.com","+91 94431 87654","linkedin.com/in/tramakrishnan-editor","Yes - Media & Journalism","Journalism Workshops, Internships","Yes - Tamil Literary Society","Listening to fiery Tamil oratory during annual college day celebrations.","2026-11-15 13:30:00","Verified Active Member"),

        # 1970s Golden Era
        @("acas-1971-005","Thiru","S. Vaikuntam","B.Sc. Chemistry","1971","1970s (Golden Era)","69-CH-007","Prof. R. Gurusamy","Organic Synthesis","General Manager (Operations)","SPIC Chemical Complex","Chemical Manufacturing","Thoothukudi","India","vaikuntam.spic@gmail.com","+91 98422 10987","linkedin.com/in/svaikuntam-chem","Yes - Chemical Industry Careers","Industrial Training, Plant Visits","Yes - Chemistry Research Grant","Handling glass apparatus in the newly constructed chemistry lab in 1969.","2026-11-15 14:15:00","Verified Active Member"),
        @("acas-1972-006","Thiru","V. Shanmuganathan, FCA","B.Com","1972","1970s (Golden Era)","70-CM-015","Prof. M. Paulraj","Auditing & Corporate Finance","Senior Managing Partner","Shanmugam & Associates CA Firm","Chartered Accountancy","Tirunelveli","India","shanmugam.ca@gmail.com","+91 94433 45678","linkedin.com/in/shanmuganathan-ca","Yes - CA / CS / CMA Aspirants","Articleship Training, Audit Mentorship","Yes - Commerce Lab Modernization","First batch of Commerce graduates taking oath in our heritage quadrangle.","2026-11-15 14:45:00","Verified Active Member"),
        @("acas-1973-007","Thiru","P. Muthuramalingam","B.Sc. Zoology","1973","1970s (Golden Era)","71-ZY-021","Prof. K. Balasubramanian","Marine Ecology & Coastal Fauna","Deputy Director (Fisheries)","Tamil Nadu Fisheries Dept","Government & Marine Resources","Ramanathapuram","India","muthuramalingam.fish@tn.gov.in","+91 94425 67890","linkedin.com/in/muthuramalingam-marine","Yes - TNPSC & Fisheries Exams","Government Service Guidance","Yes - Coastal Ecology Scholarship","Marine biology specimen collection along the Gulf of Mannar shoreline.","2026-11-15 15:10:00","Verified Active Member"),
        @("acas-1974-008","Capt.","M. Ganesan","B.A. History","1974","1970s (Golden Era)","72-HY-033","Prof. T. Sundararaj","Modern Indian History & Defense","Commanding Officer (Retd)","Indian Army - Madras Regiment","Defense & Armed Forces","Nagercoil","India","capt.mganesan@gmail.com","+91 94438 98765","linkedin.com/in/capt-mganesan-defense","Yes - CDS / NDA / Armed Forces","SSB Interview Coaching, Physical Fitness","Yes - NCC Cadet Endowment","NCC parade training on the sports grounds under Patron Dr. B. Sivanthi Adityan's personal encouragement.","2026-11-15 15:35:00","Verified Active Member"),
        @("acas-1975-009","Dr.","S. Kasilingam","B.Sc. Mathematics","1975","1970s (Golden Era)","73-MT-011","Prof. S. Narayanan","Operations Research & Statistics","Professor & Head (Applied Math)","National Institute of Technology (NIT)","Higher Education & Tech","Tiruchirappalli","India","kasilingam.nit@gmail.com","+91 94434 56789","linkedin.com/in/dr-kasilingam-nit","Yes - GATE / CSIR / Higher Studies","Applied Math Seminars, Research Mentorship","Yes - Aditanar Merit Scholarship","Inter-collegiate quiz competitions where Aditanar College won the championship rolling trophy.","2026-11-15 16:00:00","Verified Active Member"),
        @("acas-1976-010","Thiru","R. Dharmaraj","B.Sc. Physics","1976","1970s (Golden Era)","74-PH-009","Prof. V. Ramamurthy","Solid State Physics & Acoustics","Chief Engineer","Tamil Nadu Electricity Board (TNEB)","Power & Energy Infrastructure","Thoothukudi","India","dharmaraj.tneb@gmail.com","+91 98423 34567","linkedin.com/in/rdharmaraj-tneb","Yes - Electrical & Power Engineering","Govt Exams & Engineering Careers","Yes - Rural Student Electric Fund","Late evening group studies in the college library during final semester practical exams.","2026-11-15 16:20:00","Verified Active Member"),

        # 1980s Expansion & Sports Era
        @("acas-1981-011","Dr.","V. Gopalakrishnan","Principal & Faculty","1981","1980s (Expansion)","FAC-81-001","Padmashri Dr. B. Sivanthi Adityan","Institutional Governance & Sciences","Principal & Professor","Aditanar College of Arts & Science","Higher Education Leadership","Tiruchendur","India","principal@aditanarcollege.edu.in","+91 94431 55660","linkedin.com/in/principal-acas","Yes - Academic Leadership & Vision","College Administration, Institutional Guidance","Yes - Diamond Jubilee Infrastructure Fund","Guiding generations of coastal youth toward academic distinction and ethical values.","2026-11-15 16:45:00","Verified Active Member"),
        @("acas-1982-012","Dr.","S. Jeyakumar","B.Sc. Chemistry & Faculty","1982","1980s (Expansion)","80-CH-014","Prof. R. Gurusamy","Coordination Chemistry","Secretary & Senior Faculty","Aditanar College Governing Council","Academic Administration","Tiruchendur","India","secretary@aditanarcollege.edu.in","+91 94432 77889","linkedin.com/in/dr-s-jeyakumar","Yes - Chemistry & Institutional Affairs","Alumni Affairs, NAAC Accreditation","Yes - Golden Jubilee Sports Complex","The vibrant enthusiasm of college sports day when our volleyball team clinched the state title.","2026-11-15 17:00:00","Verified Active Member"),
        @("acas-1983-013","Thiru","K. Subbiah","B.Com","1983","1980s (Expansion)","81-CM-042","Prof. M. Paulraj","Banking Law & Financial Management","Assistant General Manager","State Bank of India (SBI)","Banking & Financial Services","Tirunelveli","India","subbiah.sbi@gmail.com","+91 94436 12345","linkedin.com/in/ksubbiah-sbi","Yes - IBPS / Banking PO Careers","Banking Exams Coaching, Financial Literacy","Yes - Banking Excellence Award","Commerce symposiums and visiting bank branches in Tiruchendur as student delegates.","2026-11-15 17:15:00","Verified Active Member"),
        @("acas-1984-014","Thiru","N. Thangapandian","B.Sc. Zoology","1984","1980s (Expansion)","82-ZY-019","Prof. K. Balasubramanian","Environmental Biology","District Environmental Officer","Tamil Nadu Pollution Control Board","Environmental Protection","Madurai","India","thangapandian.tnpcb@gmail.com","+91 98424 56789","linkedin.com/in/thangapandian-env","Yes - Environmental Science & Ecology","Pollution Control Guidance, Field Projects","Yes - Green Campus Tree Planting Fund","Nature walks and bird census along the salt pans and coastal lagoons.","2026-11-15 17:30:00","Verified Active Member"),
        @("acas-1985-015","Thiru","A. Sivakumar","B.A. Economics","1985","1980s (Expansion)","83-EC-028","Prof. K. Subramanian","Development Economics","District Revenue Officer (DRO)","Tamil Nadu Revenue Administration","Public Administration & Revenue","Thoothukudi","India","sivakumar.dro@tn.gov.in","+91 94437 89012","linkedin.com/in/asivakumar-dro","Yes - TNPSC Group 1 & 2 Officers","Civil Services Mentorship, Public Policy","Yes - Revenue & Civil Service Coaching Cell","Listening to administrative officers who visited our college during founder day assemblies.","2026-11-15 17:45:00","Verified Active Member"),

        # 1990s IT & Globalization Era
        @("acas-1991-016","Thiru","C. Murugan","B.Sc. Computer Science","1991","1990s (Computer Era)","89-CS-002","Prof. P. Selvaraj","Algorithms & Systems Architecture","Vice President - Cloud Infrastructure","Tata Consultancy Services (TCS)","Information Technology","Chennai","India","murugan.tcs@gmail.com","+91 98401 23456","linkedin.com/in/cmurugan-cloud","Yes - Software & Cloud Architecture","Enterprise Tech Mentorship, Mock Technical Interviews","Yes - Computer Science AI Lab Endowment","Writing our very first Turbo C programs on floppy disk drives in the computer center.","2026-11-15 18:00:00","Verified Active Member"),
        @("acas-1992-017","Thiru","R. Senthil Kumar","B.Com","1992","1990s (Computer Era)","90-CM-031","Prof. M. Paulraj","International Trade & Logistics","Director of Port Operations","V.O. Chidambaranar Port Authority","Maritime & Logistics","Thoothukudi","India","senthil.vocport@gmail.com","+91 94430 11223","linkedin.com/in/senthilkumar-port","Yes - Maritime & Supply Chain","Logistics Certifications, Port Internships","Yes - Maritime Studies Endowment","Industrial visits to Tuticorin harbor and learning shipping logistics firsthand.","2026-11-15 18:15:00","Verified Active Member"),
        @("acas-1995-018","Dr.","M. Karthikeyan","B.Sc. Mathematics","1995","1990s (Computer Era)","93-MT-008","Prof. S. Narayanan","Fluid Dynamics & Numerical Analysis","Professor & Dean of Sciences","Anna University Regional Campus","Higher Education Leadership","Tirunelveli","India","karthikeyan.au@gmail.com","+91 94435 66778","linkedin.com/in/dr-karthikeyan-math","Yes - Higher Education Mentorship","Post-graduate Guidance, Ph.D Supervision","Yes - Research Scholar Fellowship","Receiving the college proficiency prize in mathematics from Patron Dr. B. Sivanthi Adityan.","2026-11-15 18:30:00","Verified Active Member"),

        # 2000s Global Diaspora Era
        @("acas-2001-019","Thiru","S. Balamurugan","B.Sc. Computer Science","2001","2000s (New Millennium)","99-CS-015","Prof. P. Selvaraj","Distributed Systems & Microservices","Principal Architect","Amazon Web Services (AWS)","Cloud Computing","Seattle, WA","United States","balamurugan.aws@gmail.com","+1 (206) 555-0192","linkedin.com/in/balamurugan-aws","Yes - Global Tech & Silicon Valley","System Design, US Graduate Study Applications","Yes - Global Alumni Travel Grant","Creating the very first unofficial student website for Aditanar College in our final year.","2026-11-15 18:45:00","Verified Active Member"),
        @("acas-2005-020","Thiru","K. Ramesh","B.Sc. Chemistry","2005","2000s (New Millennium)","03-CH-012","Prof. R. Gurusamy","Analytical Chemistry & Petrochemicals","Senior Process Chemist","Saudi Aramco","Oil, Gas & Energy","Dhahran","Saudi Arabia","ramesh.aramco@gmail.com","+966 50 123 4567","linkedin.com/in/kramesh-aramco","Yes - Gulf Careers & Chemical Process","Petrochemical Training, Middle East Visas","Yes - Gulf Alumni Endowment Fund","The camaraderie of the boys hostel and cricket matches on weekend evenings.","2026-11-15 19:00:00","Verified Active Member"),

        # 2010s & 2020s Contemporary Era
        @("acas-2015-021","Thiru","S. Meenakshisundaram","B.Sc. Mathematics","2015","2010s (Digital Age)","13-MT-034","Dr. M. Karthikeyan","Data Analytics & Machine Learning","Lead Data Scientist","Zoho Corporation","Enterprise Software & AI","Chennai","India","meenakshisundaram.zoho@gmail.com","+91 98405 67890","linkedin.com/in/meenakshisundaram-data","Yes - Data Science & AI Mentorship","Resume Reviews, Python for Data Science","Yes - Hackathon & Coding Prizes","Winning the university inter-college mathematics quiz and celebrating with hot bondas at the canteen.","2026-11-15 19:15:00","Verified Active Member"),
        @("acas-2021-022","Thiru","P. Dinesh","B.Sc. Computer Science","2021","2020s (Contemporary)","19-CS-049","Dr. P. Selvaraj","Generative AI & Full Stack Web","AI Research Engineer","Zoho Corporation","Software & Artificial Intelligence","Chennai","India","dinesh.zoho@gmail.com","+91 98407 88231","linkedin.com/in/dinesh-p-cs","Yes - Open Source & AI Mentorship","React / Modern Web Workshops, AI Coding","Yes - AI & Tech Scholarship","Building machine learning models during the lockdown and presenting at international conferences.","2026-11-15 19:30:00","Verified Active Member"),
        @("acas-2022-023","Thiru","V. Vignesh","M.Sc. Chemistry","2022","2020s (Contemporary)","20-MCH-007","Dr. S. Jeyakumar","Pharmaceutical Chemistry","Research Chemist","Orchid Pharma Labs","Pharmaceuticals","Chennai","India","vignesh.pharma@gmail.com","+91 94437 11992","linkedin.com/in/vignesh-pharma","Yes - Pharma R&D Mentorship","Lab Synthesis Techniques, Drug Discovery","Yes - Science Block Modernization","Spectroscopy lab sessions and our batch farewell photograph in front of the Sivanthi Sports Stadium.","2026-11-15 19:45:00","Verified Active Member"),
        @("acas-2026-024","Thiru","K. Vigneshwaran","B.Sc. Computer Science","2026","2020s (Contemporary)","23-CS-054","Dr. P. Selvaraj","Cloud Systems & Mobile Web Apps","President - Student Council 2026","Aditanar College Student Union","Higher Education & Tech","Tiruchendur","India","vigneshwaran.union@gmail.com","+91 98420 55110","linkedin.com/in/vigneshwaran-acas26","Yes - Student Affairs & Campus Connect","Student Union Mentorship, Coding Clubs","Yes - Diamond Jubilee Student Union Fund","Organizing the Diamond Jubilee 2026 countdown celebrations and uniting all senior batches!","2026-11-15 20:00:00","Verified Active Member")
    )

    $rIdx = 6
    foreach ($a in $alumniSeed) {
        for ($c = 0; $c -lt $a.Length; $c++) {
            $ws1.Cells.Item($rIdx, $c + 1).Value2 = $a[$c]
        }
        if ($rIdx % 2 -eq 0) { $ws1.Range("A$rIdx:W$rIdx").Interior.Color = $COLOR_ZEBRA_LIGHT }
        $ws1.Rows.Item($rIdx).RowHeight = 22
        $rIdx++
    }

    # Set custom column widths for Alumni_Directory
    $colWidths1 = @(16, 12, 26, 24, 14, 16, 18, 24, 26, 28, 32, 24, 20, 16, 30, 22, 30, 24, 26, 20, 38, 22, 20)
    for ($c = 0; $c -lt $colWidths1.Length; $c++) {
        $ws1.Columns.Item($c + 1).ColumnWidth = $colWidths1[$c]
    }

    # =========================================================================
    # SHEET 3: Batches_&_Coordinators
    # =========================================================================
    Write-Host "Creating Sheet 3: Batches & Coordinators..."
    $ws2 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws1)
    $ws2.Name = "Batches_&_Coordinators"

    $ws2.Range("A1:H1").Merge()
    $ws2.Range("A1").Value2 = "SIXTY YEARS OF ADITANAR COLLEGE LEGACY (1965 – 2026+)"
    $ws2.Range("A1").Font.Name = "Calibri"
    $ws2.Range("A1").Font.Size = 16
    $ws2.Range("A1").Font.Bold = $true
    $ws2.Range("A1").Font.Color = $COLOR_WHITE
    $ws2.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws2.Range("A1").RowHeight = 35
    $ws2.Range("A1").VerticalAlignment = -4108
    $ws2.Range("A1").HorizontalAlignment = -4108

    $ws2.Range("A2:H2").Merge()
    $ws2.Range("A2").Value2 = "Chronological Legacy Across Six Decades • Designated Batch Coordinators & Representatives"
    $ws2.Range("A2").Font.Name = "Calibri"
    $ws2.Range("A2").Font.Size = 11
    $ws2.Range("A2").Font.Bold = $true
    $ws2.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws2.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws2.Range("A2").RowHeight = 22
    $ws2.Range("A2").VerticalAlignment = -4108
    $ws2.Range("A2").HorizontalAlignment = -4108

    $ws2.Range("A3:B3").Merge()
    $cBack2 = $ws2.Range("A3")
    Set-NavButton $cBack2 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws2.Range("C3:H3").Merge()
    $ws2.Range("C3").Value2 = "💡 Reference: Connect with your batch anchor or volunteer as a coordinator for your graduation class."
    $ws2.Range("C3").Font.Name = "Calibri"
    $ws2.Range("C3").Font.Size = 9.5
    $ws2.Range("C3").Font.Italic = $true
    $ws2.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws2.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws2.Range("C3").VerticalAlignment = -4108
    $ws2.Rows.Item(3).RowHeight = 24

    $headers2 = @("Era / Decade", "Graduation Period", "Key Academic Programs", "Historical Milestones & Focus", "Designated Batch Coordinator", "Degree & Batch", "Contact Channel / Email", "Outreach Status")
    for ($col = 0; $col -lt $headers2.Length; $col++) {
        $cell = $ws2.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers2[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws2.Rows.Item(5).RowHeight = 28

    $batches = @(
        @("1960s (Pioneer)","1965 – 1969","B.A. Economics, B.Sc. Mathematics, B.Sc. Physics","Founding of College by Thiru Si. Pa. Aditanar to bring higher education to rural coastal youth. First convocations held.","M. S. Sundaram","1967 B.A. Economics","mssundaram.tax@gmail.com","Active Batch Anchor"),
        @("1970s (Golden Era)","1970 – 1979","B.Sc. Chemistry, B.Com, B.Sc. Zoology, B.A. History","Affiliation with Madurai University, expansion of science laboratories, library expansion, first state volleyball champions.","V. Shanmuganathan, FCA","1972 B.Com","shanmugam.ca@gmail.com","Active Batch Anchor"),
        @("1980s (Expansion)","1980 – 1989","M.Sc. Chemistry, B.A. English, B.Com (Evening), PGDCA","Padmashri Dr. B. Sivanthi Adityan's sports endowment, indoor stadium inception, university blue athletics records.","Dr. S. Jeyakumar","1982 B.Sc. Chemistry","secretary@aditanarcollege.edu.in","Faculty Anchor"),
        @("1990s (Computer Era)","1990 – 1999","B.Sc. Computer Science, M.Com, M.Sc. Physics, MCA","New Manonmaniam Sundaranar University affiliation, campus computing center, corporate IT campus interviews.","C. Murugan","1991 B.Sc. CS","murugan.tcs@gmail.com","Active Batch Anchor"),
        @("2000s (New Millennium)","2000 – 2009","B.Sc. IT, BBA, M.Sc. Mathematics, Research Centers","Autonomous status initiatives, NAAC Accreditation (A Grade), internet connectivity across departments.","S. Balamurugan","2001 B.Sc. CS","balamurugan.aws@gmail.com","Global Anchor (US)"),
        @("2010s (Digital Age)","2010 – 2019","B.Sc. Software Engineering, Ph.D. Research, Digital Library","Golden Jubilee Celebrations (2015), smart classrooms, alumni scholarship trusts, incubation cell.","Thiru S. Meenakshisundaram","2015 B.Sc. Mathematics","meenakshisundaram.zoho@gmail.com","Active Batch Anchor"),
        @("2020s (Contemporary)","2020 – 2026+","Data Science, AI & Machine Learning, Cloud Systems","Diamond Jubilee 2026 Countdown, unified digital alumni portal, worldwide diaspora network.","Thiru P. Dinesh & K. Vigneshwaran","2021 B.Sc. CS & 2026 B.Sc. CS","dinesh.zoho@gmail.com","Youth & Student Anchor")
    )

    $brIdx = 6
    foreach ($b in $batches) {
        for ($c = 0; $c -lt $b.Length; $c++) {
            $ws2.Cells.Item($brIdx, $c + 1).Value2 = $b[$c]
        }
        if ($brIdx % 2 -eq 0) { $ws2.Range("A$brIdx:H$brIdx").Interior.Color = $COLOR_ZEBRA_LIGHT }
        $ws2.Rows.Item($brIdx).RowHeight = 26
        $brIdx++
    }

    $colWidths2 = @(18, 22, 28, 45, 28, 24, 32, 20)
    for ($c = 0; $c -lt $colWidths2.Length; $c++) {
        $ws2.Columns.Item($c + 1).ColumnWidth = $colWidths2[$c]
    }

    # =========================================================================
    # SHEET 4: Memories_&_Tributes
    # =========================================================================
    Write-Host "Creating Sheet 4: Memories & Tributes..."
    $ws3 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws2)
    $ws3.Name = "Memories_&_Tributes"

    $ws3.Range("A1:G1").Merge()
    $ws3.Range("A1").Value2 = "ACAS MEMORIES & COMMUNITY TRIBUTE WALL"
    $ws3.Range("A1").Font.Name = "Calibri"
    $ws3.Range("A1").Font.Size = 16
    $ws3.Range("A1").Font.Bold = $true
    $ws3.Range("A1").Font.Color = $COLOR_WHITE
    $ws3.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws3.Range("A1").RowHeight = 35
    $ws3.Range("A1").VerticalAlignment = -4108
    $ws3.Range("A1").HorizontalAlignment = -4108

    $ws3.Range("A2:G2").Merge()
    $ws3.Range("A2").Value2 = "Cherished Campus Memories • Tributes to Founder Thiru Si. Pa. Aditanar & Patron Dr. B. Sivanthi Adityan"
    $ws3.Range("A2").Font.Name = "Calibri"
    $ws3.Range("A2").Font.Size = 11
    $ws3.Range("A2").Font.Bold = $true
    $ws3.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws3.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws3.Range("A2").RowHeight = 22
    $ws3.Range("A2").VerticalAlignment = -4108
    $ws3.Range("A2").HorizontalAlignment = -4108

    $ws3.Range("A3:B3").Merge()
    $cBack3 = $ws3.Range("A3")
    Set-NavButton $cBack3 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws3.Range("C3:G3").Merge()
    $ws3.Range("C3").Value2 = "💡 Reference: Read nostalgic reminiscences of college days or submit your own tribute."
    $ws3.Range("C3").Font.Name = "Calibri"
    $ws3.Range("C3").Font.Size = 9.5
    $ws3.Range("C3").Font.Italic = $true
    $ws3.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws3.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws3.Range("C3").VerticalAlignment = -4108
    $ws3.Rows.Item(3).RowHeight = 24

    $headers3 = @("Memory ID", "Author Name & Salutation", "Graduation Batch & Degree", "Current Location", "Unforgettable Memory / Tribute", "Date Posted", "Wall Display Status")
    for ($col = 0; $col -lt $headers3.Length; $col++) {
        $cell = $ws3.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers3[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws3.Rows.Item(5).RowHeight = 28

    $memories = @(
        @("MEM-001","M. S. Sundaram","1967 B.A. Economics","Chennai, India","Founder Ayya Si. Pa. Aditanar personally addressing us under the palm trees in 1965, urging us that rural youth must hold their heads high in education. That speech guided my entire 50-year legal career.","2026-11-15","Approved Public"),
        @("MEM-002","Dr. S. Jeyakumar","1982 B.Sc. Chemistry","Tiruchendur, India","Cheering our volleyball squad at the inter-collegiate finals. Patron Dr. B. Sivanthi Adityan's personal mentorship in sports transformed simple village boys into national athletes.","2026-11-15","Approved Public"),
        @("MEM-003","C. Murugan","1991 B.Sc. Computer Science","Chennai, India","The excitement of installing the very first batch of personal computers in 1989. We were mesmerized typing code while the Tiruchendur sea breeze flowed into the lab.","2026-11-15","Approved Public"),
        @("MEM-004","S. Balamurugan","2001 B.Sc. Computer Science","Seattle, WA, USA","Walking from the college gate to Subramaniya Swamy temple after evening classes. Even in Seattle, whenever I smell sea air, I am instantly transported back to ACAS quadrangle.","2026-11-15","Approved Public"),
        @("MEM-005","Thiru P. Dinesh","2021 B.Sc. Computer Science","Chennai, India","Working late in the AI lab with my batchmates and professors who treated us like family. Aditanar College gave a small-town student the confidence to lead AI projects at Zoho!","2026-11-15","Approved Public"),
        @("MEM-006","Thiru K. Vigneshwaran","2026 B.Sc. Computer Science","Tiruchendur, India","Standing on the stage of the Diamond Jubilee celebrations in 2026 as Student Union President, looking out at six decades of alumni united in one spirit. Unforgettable honor!","2026-11-15","Approved Public")
    )

    $mrIdx = 6
    foreach ($m in $memories) {
        for ($c = 0; $c -lt $m.Length; $c++) {
            $ws3.Cells.Item($mrIdx, $c + 1).Value2 = $m[$c]
        }
        if ($mrIdx % 2 -eq 0) { $ws3.Range("A$mrIdx:G$mrIdx").Interior.Color = $COLOR_ZEBRA_LIGHT }
        $ws3.Rows.Item($mrIdx).RowHeight = 36
        $mrIdx++
    }

    $colWidths3 = @(16, 28, 26, 22, 50, 18, 20)
    for ($c = 0; $c -lt $colWidths3.Length; $c++) {
        $ws3.Columns.Item($c + 1).ColumnWidth = $colWidths3[$c]
    }

    # =========================================================================
    # SHEET 5: Mentorship_Tracks
    # =========================================================================
    Write-Host "Creating Sheet 5: Mentorship Tracks..."
    $ws4 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws3)
    $ws4.Name = "Mentorship_Tracks"

    $ws4.Range("A1:H1").Merge()
    $ws4.Range("A1").Value2 = "ACAS ALUMNI MENTORSHIP & GIVING BACK PROGRAM"
    $ws4.Range("A1").Font.Name = "Calibri"
    $ws4.Range("A1").Font.Size = 16
    $ws4.Range("A1").Font.Bold = $true
    $ws4.Range("A1").Font.Color = $COLOR_WHITE
    $ws4.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws4.Range("A1").RowHeight = 35
    $ws4.Range("A1").VerticalAlignment = -4108
    $ws4.Range("A1").HorizontalAlignment = -4108

    $ws4.Range("A2:H2").Merge()
    $ws4.Range("A2").Value2 = "Structured Guidance Streams for Current UG/PG Students • 5 Active Career Tracks"
    $ws4.Range("A2").Font.Name = "Calibri"
    $ws4.Range("A2").Font.Size = 11
    $ws4.Range("A2").Font.Bold = $true
    $ws4.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws4.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws4.Range("A2").RowHeight = 22
    $ws4.Range("A2").VerticalAlignment = -4108
    $ws4.Range("A2").HorizontalAlignment = -4108

    $ws4.Range("A3:B3").Merge()
    $cBack4 = $ws4.Range("A3")
    Set-NavButton $cBack4 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws4.Range("C3:H3").Merge()
    $ws4.Range("C3").Value2 = "💡 Reference: Current students can connect with lead alumni mentors for free career guidance and mock interviews."
    $ws4.Range("C3").Font.Name = "Calibri"
    $ws4.Range("C3").Font.Size = 9.5
    $ws4.Range("C3").Font.Italic = $true
    $ws4.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws4.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws4.Range("C3").VerticalAlignment = -4108
    $ws4.Rows.Item(3).RowHeight = 24

    $headers4 = @("Track ID", "Mentorship Domain & Track", "Target Student Beneficiaries", "Guidance Scope & Topics Covered", "Alumni Mentor Lead(s)", "Affiliated Organizations", "Active Mentors Available", "Track Status")
    for ($col = 0; $col -lt $headers4.Length; $col++) {
        $cell = $ws4.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers4[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws4.Rows.Item(5).RowHeight = 28

    $tracks = @(
        @("TRK-CIVIL","Civil Services & Public Administration (TNPSC/UPSC)","All Final Year UG & PG Arts/Science Students","TNPSC Group 1/2 exam prep, UPSC prelims strategy, general studies syllabus, mock interviews, essay writing.","A. Sivakumar (DRO) & Capt. M. Ganesan","Tamil Nadu Revenue Dept, Indian Army","12 Senior Alumni","Active & Enrolling"),
        @("TRK-TECH","Software Engineering, Cloud & Generative AI","B.Sc. CS, B.Sc. IT, MCA, Mathematics Students","Full stack development (React/Node), Python, AWS cloud certifications, resume preparation, mock coding rounds.","C. Murugan (TCS), S. Balamurugan (AWS), P. Dinesh (Zoho)","TCS, AWS, Zoho Corporation","18 Tech Leaders","Active & Enrolling"),
        @("TRK-COMM","Chartered Accountancy, Banking & Corporate Finance","B.Com, BBA, Economics Graduates","CA foundation & inter articleship, IBPS banking PO coaching, GST & corporate tax compliance, CMA prep.","V. Shanmuganathan, FCA & K. Subbiah (SBI)","Shanmugam & Associates, State Bank of India","8 Finance Mentors","Active & Enrolling"),
        @("TRK-RES","Higher Scientific Research & CSIR-NET / GATE","B.Sc. & M.Sc. Physics, Chemistry, Math, Zoology","CSIR-UGC NET coaching, GATE exam, Ph.D admissions in IITs/IISc/Central Universities, international research fellowships.","Dr. P. Somasundaram & Dr. M. Karthikeyan","MKU, Anna University, NIT Trichy","14 Research Mentors","Active & Enrolling"),
        @("TRK-MAR","Maritime Logistics, Coastal Shipping & Port Operations","Commerce, Economics, Science Graduates","Port management, customs house agent (CHA) certification, marine container logistics, Gulf of Mannar trade.","R. Senthil Kumar (VOC Port)","V.O. Chidambaranar Port Authority","5 Maritime Leads","Active & Enrolling")
    )

    $trIdx = 6
    foreach ($t in $tracks) {
        for ($c = 0; $c -lt $t.Length; $c++) {
            $ws4.Cells.Item($trIdx, $c + 1).Value2 = $t[$c]
        }
        if ($trIdx % 2 -eq 0) { $ws4.Range("A$trIdx:H$trIdx").Interior.Color = $COLOR_ZEBRA_LIGHT }
        $ws4.Rows.Item($trIdx).RowHeight = 36
        $trIdx++
    }

    $colWidths4 = @(16, 30, 32, 45, 30, 30, 24, 18)
    for ($c = 0; $c -lt $colWidths4.Length; $c++) {
        $ws4.Columns.Item($c + 1).ColumnWidth = $colWidths4[$c]
    }

    # =========================================================================
    # SHEET 6: Patron_&_Portal_Overview
    # =========================================================================
    Write-Host "Creating Sheet 6: Patron & Portal Overview..."
    $ws5 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws4)
    $ws5.Name = "Patron_&_Portal_Overview"

    $ws5.Range("A1:D1").Merge()
    $ws5.Range("A1").Value2 = "ACAS HERITAGE & INSTITUTIONAL LEADERSHIP"
    $ws5.Range("A1").Font.Name = "Calibri"
    $ws5.Range("A1").Font.Size = 16
    $ws5.Range("A1").Font.Bold = $true
    $ws5.Range("A1").Font.Color = $COLOR_WHITE
    $ws5.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws5.Range("A1").RowHeight = 35
    $ws5.Range("A1").VerticalAlignment = -4108
    $ws5.Range("A1").HorizontalAlignment = -4108

    $ws5.Range("A2:D2").Merge()
    $ws5.Range("A2").Value2 = "Founder Vision • Patron Legacy • Principal Address • Official Portal Guidelines"
    $ws5.Range("A2").Font.Name = "Calibri"
    $ws5.Range("A2").Font.Size = 11
    $ws5.Range("A2").Font.Bold = $true
    $ws5.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws5.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws5.Range("A2").RowHeight = 22
    $ws5.Range("A2").VerticalAlignment = -4108
    $ws5.Range("A2").HorizontalAlignment = -4108

    $ws5.Range("A3:B3").Merge()
    $cBack5 = $ws5.Range("A3")
    Set-NavButton $cBack5 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws5.Range("C3:D3").Merge()
    $ws5.Range("C3").Value2 = "💡 Reference: Institutional heritage, administrative contacts, and database maintenance instructions."
    $ws5.Range("C3").Font.Name = "Calibri"
    $ws5.Range("C3").Font.Size = 9.5
    $ws5.Range("C3").Font.Italic = $true
    $ws5.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws5.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws5.Range("C3").VerticalAlignment = -4108
    $ws5.Rows.Item(3).RowHeight = 24

    $headers5 = @("Overview Section / Category", "Leadership / Focus Details", "Key Highlights & Historical Background", "Administrative Notes & Guidelines")
    for ($col = 0; $col -lt $headers5.Length; $col++) {
        $cell = $ws5.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers5[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws5.Rows.Item(5).RowHeight = 28

    $overview = @(
        @("Founder Vision","Thiru Si. Pa. Aditanar (1905 – 1981)","Founded Aditanar College of Arts and Science in 1965 in Tiruchendur to bring affordable, world-class higher education to the rural and coastal communities of southern Tamil Nadu.","Preserve founder's egalitarian educational philosophy; encourage scholarships for underprivileged students."),
        @("Patron Legacy","Padmashri Dr. B. Sivanthi Adityan (1936 – 2013)","Visionary educationalist and sports patron who served as President of the Indian Olympic Association (IOA). Built state-of-the-art sports facilities, volleyball courts, and modern academic blocks.","Annual sports championship events and Sivanthi Adityan Memorial Endowment to be highlighted across portal."),
        @("Principal's Welcome","Dr. V. Gopalakrishnan, Principal","It gives me immense pride to welcome all our alumni across sixty glorious years (1965–2026+). This digital portal bridges oceans and decades, uniting our scholars in research, career guidance, and campus giving.","Direct all academic queries and Diamond Jubilee correspondence to: principal@aditanarcollege.edu.in."),
        @("Database Security & Access","Master Database Administrator","The ACAS_Database contains verified alumni records, student mentorship links, and live synchronization feeds.","Protected by multi-tier encryption and admin role authentication. Admin password: vira.")
    )

    $orIdx = 6
    foreach ($o in $overview) {
        for ($c = 0; $c -lt $o.Length; $c++) {
            $ws5.Cells.Item($orIdx, $c + 1).Value2 = $o[$c]
        }
        if ($orIdx % 2 -eq 0) { $ws5.Range("A$orIdx:D$orIdx").Interior.Color = $COLOR_ZEBRA_LIGHT }
        $ws5.Rows.Item($orIdx).RowHeight = 45
        $orIdx++
    }

    $colWidths5 = @(30, 35, 50, 40)
    for ($c = 0; $c -lt $colWidths5.Length; $c++) {
        $ws5.Columns.Item($c + 1).ColumnWidth = $colWidths5[$c]
    }

    # =========================================================================
    # SHEET 7: Daily_Log
    # =========================================================================
    Write-Host "Creating Sheet 7: Daily Log..."
    $ws6 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws5)
    $ws6.Name = "Daily_Log"

    $ws6.Range("A1:G1").Merge()
    $ws6.Range("A1").Value2 = "ACAS DATABASE DAILY AUDIT TRAIL & OPERATIONAL LOG"
    $ws6.Range("A1").Font.Name = "Calibri"
    $ws6.Range("A1").Font.Size = 16
    $ws6.Range("A1").Font.Bold = $true
    $ws6.Range("A1").Font.Color = $COLOR_WHITE
    $ws6.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws6.Range("A1").RowHeight = 35
    $ws6.Range("A1").VerticalAlignment = -4108
    $ws6.Range("A1").HorizontalAlignment = -4108

    $ws6.Range("A2:G2").Merge()
    $ws6.Range("A2").Value2 = "Chronological Log of Database Administration, Live Synchronizations & Security Audit Events"
    $ws6.Range("A2").Font.Name = "Calibri"
    $ws6.Range("A2").Font.Size = 11
    $ws6.Range("A2").Font.Bold = $true
    $ws6.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws6.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws6.Range("A2").RowHeight = 22
    $ws6.Range("A2").VerticalAlignment = -4108
    $ws6.Range("A2").HorizontalAlignment = -4108

    $ws6.Range("A3:B3").Merge()
    $cBack6 = $ws6.Range("A3")
    Set-NavButton $cBack6 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws6.Range("C3:G3").Merge()
    $ws6.Range("C3").Value2 = "💡 Reference: Real-time record of all database modifications, cloud webhooks, and administrative actions."
    $ws6.Range("C3").Font.Name = "Calibri"
    $ws6.Range("C3").Font.Size = 9.5
    $ws6.Range("C3").Font.Italic = $true
    $ws6.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws6.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws6.Range("C3").VerticalAlignment = -4108
    $ws6.Rows.Item(3).RowHeight = 24

    $headers6 = @("Log ID", "Timestamp (IST)", "Operator / Role", "Action Category", "Target Sheet / Module", "Detailed Description & Modifications", "Database Sync Status")
    for ($col = 0; $col -lt $headers6.Length; $col++) {
        $cell = $ws6.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers6[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws6.Rows.Item(5).RowHeight = 28

    $logs = @(
        @("LOG-2026-001","2026-11-15 12:00:00 IST","Super Admin (vira)","System Genesis","ACAS_Database","Initial creation and deployment of ACAS_Database with 11 master modules, dynamic KPI cards, and master alumni directory across 60+ batches (1965–2026+).","Committed"),
        @("LOG-2026-002","2026-11-15 12:30:00 IST","Super Admin (vira)","Cloud Sync","My Drive > VIRA > Apps > Databases > Alumni > ACAS","Synchronized ACAS_Database to Google Drive My Drive > VIRA > Apps > Databases > Alumni > ACAS under veerabagu1008@gmail.com with live Google Sheets editing and automated backup.","Live & Synced")
    )

    $lrIdx = 6
    foreach ($l in $logs) {
        for ($c = 0; $c -lt $l.Length; $c++) {
            $ws6.Cells.Item($lrIdx, $c + 1).Value2 = $l[$c]
        }
        if ($lrIdx % 2 -eq 0) { $ws6.Range("A$lrIdx:G$lrIdx").Interior.Color = $COLOR_ZEBRA_LIGHT }
        $ws6.Rows.Item($lrIdx).RowHeight = 30
        $lrIdx++
    }

    $colWidths6 = @(16, 22, 24, 22, 24, 55, 20)
    for ($c = 0; $c -lt $colWidths6.Length; $c++) {
        $ws6.Columns.Item($c + 1).ColumnWidth = $colWidths6[$c]
    }

    # =========================================================================
    # SHEET 8: Chat (Clean, Ready for Live Alumni Discussions)
    # =========================================================================
    Write-Host "Creating Sheet 8: Conference & Chat..."
    $ws7 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws6)
    $ws7.Name = "Chat"

    $ws7.Range("A1:K1").Merge()
    $ws7.Range("A1").Value2 = "ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • ALUMNI LIVE CHAT & CONFERENCE ARCHIVE"
    $ws7.Range("A1").Font.Name = "Calibri"
    $ws7.Range("A1").Font.Size = 14
    $ws7.Range("A1").Font.Bold = $true
    $ws7.Range("A1").Font.Color = $COLOR_WHITE
    $ws7.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws7.Range("A1").RowHeight = 35
    $ws7.Range("A1").VerticalAlignment = -4108
    $ws7.Range("A1").HorizontalAlignment = -4108

    $ws7.Range("A2:K2").Merge()
    $ws7.Range("A2").Value2 = "ACAS_Database Live Chat Stream • Instant Cloud Synchronization with Web Portal Conference & Chat"
    $ws7.Range("A2").Font.Name = "Calibri"
    $ws7.Range("A2").Font.Size = 10.5
    $ws7.Range("A2").Font.Bold = $true
    $ws7.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws7.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws7.Range("A2").RowHeight = 22
    $ws7.Range("A2").VerticalAlignment = -4108
    $ws7.Range("A2").HorizontalAlignment = -4108

    $ws7.Range("A3:B3").Merge()
    $cBack7 = $ws7.Range("A3")
    Set-NavButton $cBack7 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws7.Range("C3:K3").Merge()
    $ws7.Range("C3").Value2 = "💡 Reference: All messages sent across alumni channels (#acas-general, #science-faculty, etc.) and live meeting halls sync here in real time."
    $ws7.Range("C3").Font.Name = "Calibri"
    $ws7.Range("C3").Font.Size = 9.5
    $ws7.Range("C3").Font.Italic = $true
    $ws7.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws7.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws7.Range("C3").VerticalAlignment = -4108
    $ws7.Rows.Item(3).RowHeight = 24

    $headers7 = @("Message ID", "Timestamp (IST)", "Channel / Room", "Sender Name", "Sender Role / Degree", "Sender Mobile / Badge", "Message Content / Text", "Media / Attachment Type", "Reply To", "Anti-Deletion / Audit Status", "Cloud Sync State")
    for ($col = 0; $col -lt $headers7.Length; $col++) {
        $cell = $ws7.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers7[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws7.Rows.Item(5).RowHeight = 28

    # Set generous explicit column widths (CLEAN - No fake seed rows)
    $chatColWidths = @(16, 24, 26, 26, 24, 22, 50, 20, 20, 25, 20)
    for ($c = 0; $c -lt $chatColWidths.Length; $c++) {
        $ws7.Columns.Item($c + 1).ColumnWidth = $chatColWidths[$c]
    }

    # =========================================================================
    # SHEET 9: Mobile_Auth_Registry (Clean, Ready for Real Live OTP Logins)
    # =========================================================================
    Write-Host "Creating Sheet 9: Mobile Auth Registry..."
    $ws8 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws7)
    $ws8.Name = "Mobile_Auth_Registry"

    $ws8.Range("A1:I1").Merge()
    $ws8.Range("A1").Value2 = "ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • ALUMNI MOBILE AUTHENTICATION & IDENTITY REGISTRY"
    $ws8.Range("A1").Font.Name = "Calibri"
    $ws8.Range("A1").Font.Size = 13
    $ws8.Range("A1").Font.Bold = $true
    $ws8.Range("A1").Font.Color = $COLOR_WHITE
    $ws8.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws8.Range("A1").RowHeight = 35
    $ws8.Range("A1").VerticalAlignment = -4108
    $ws8.Range("A1").HorizontalAlignment = -4108

    $ws8.Range("A2:I2").Merge()
    $ws8.Range("A2").Value2 = "Virapandianpatnam, Tiruchendur • Instant OTP-Verified Mobile Logins & Cloud Registry"
    $ws8.Range("A2").Font.Name = "Calibri"
    $ws8.Range("A2").Font.Size = 10
    $ws8.Range("A2").Font.Bold = $true
    $ws8.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws8.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws8.Range("A2").RowHeight = 22
    $ws8.Range("A2").VerticalAlignment = -4108
    $ws8.Range("A2").HorizontalAlignment = -4108

    $ws8.Range("A3:B3").Merge()
    $cBack8 = $ws8.Range("A3")
    Set-NavButton $cBack8 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws8.Range("C3:I3").Merge()
    $ws8.Range("C3").Value2 = "💡 Reference: All mobile numbers verified through OTP authentication are logged here with live identity linkage."
    $ws8.Range("C3").Font.Name = "Calibri"
    $ws8.Range("C3").Font.Size = 9.5
    $ws8.Range("C3").Font.Italic = $true
    $ws8.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws8.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws8.Range("C3").VerticalAlignment = -4108
    $ws8.Rows.Item(3).RowHeight = 24

    $headers8 = @("Log ID", "Verified Timestamp (IST)", "Mobile Number (E.164)", "Country Code", "Authentication Status", "Alumni ID", "Registered Full Name", "Batch & Degree", "Database Sync State")
    for ($col = 0; $col -lt $headers8.Length; $col++) {
        $cell = $ws8.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers8[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws8.Rows.Item(5).RowHeight = 28

    # Set generous explicit column widths (CLEAN - No fake seed rows)
    $authColWidths = @(16, 26, 24, 14, 25, 18, 28, 28, 24)
    for ($c = 0; $c -lt $authColWidths.Length; $c++) {
        $ws8.Columns.Item($c + 1).ColumnWidth = $authColWidths[$c]
    }

    # =========================================================================
    # SHEET 10: Event_RSVP (Clean, Ready for Real Registrations)
    # =========================================================================
    Write-Host "Creating Sheet 10: Event RSVP..."
    $ws9 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws8)
    $ws9.Name = "Event_RSVP"

    $ws9.Range("A1:K1").Merge()
    $ws9.Range("A1").Value2 = "ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • DIAMOND JUBILEE & REUNION EVENT RSVP"
    $ws9.Range("A1").Font.Name = "Calibri"
    $ws9.Range("A1").Font.Size = 14
    $ws9.Range("A1").Font.Bold = $true
    $ws9.Range("A1").Font.Color = $COLOR_WHITE
    $ws9.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws9.Range("A1").RowHeight = 35
    $ws9.Range("A1").VerticalAlignment = -4108
    $ws9.Range("A1").HorizontalAlignment = -4108

    $ws9.Range("A2:K2").Merge()
    $ws9.Range("A2").Value2 = "Master Registrations for Diamond Jubilee Meet 2026, Alumni Day & Annual Department Symposia"
    $ws9.Range("A2").Font.Name = "Calibri"
    $ws9.Range("A2").Font.Size = 10.5
    $ws9.Range("A2").Font.Bold = $true
    $ws9.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws9.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws9.Range("A2").RowHeight = 22
    $ws9.Range("A2").VerticalAlignment = -4108
    $ws9.Range("A2").HorizontalAlignment = -4108

    $ws9.Range("A3:B3").Merge()
    $cBack9 = $ws9.Range("A3")
    Set-NavButton $cBack9 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws9.Range("C3:K3").Merge()
    $ws9.Range("C3").Value2 = "💡 Reference: All RSVPs submitted for on-campus reunions and virtual webinars sync live into this registry."
    $ws9.Range("C3").Font.Name = "Calibri"
    $ws9.Range("C3").Font.Size = 9.5
    $ws9.Range("C3").Font.Italic = $true
    $ws9.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws9.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws9.Range("C3").VerticalAlignment = -4108
    $ws9.Rows.Item(3).RowHeight = 24

    $headers9 = @("RSVP ID", "Event Title", "Event Date", "Alumnus Full Name", "Degree & Batch", "Mobile / WhatsApp", "Email Address", "Attendance Mode", "Accompanying Guests", "Dietary Preference", "RSVP Status")
    for ($col = 0; $col -lt $headers9.Length; $col++) {
        $cell = $ws9.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers9[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws9.Rows.Item(5).RowHeight = 28

    # Set generous explicit column widths (CLEAN - No fake seed rows)
    $rsvpColWidths = @(16, 32, 16, 26, 24, 22, 30, 26, 20, 22, 18)
    for ($c = 0; $c -lt $rsvpColWidths.Length; $c++) {
        $ws9.Columns.Item($c + 1).ColumnWidth = $rsvpColWidths[$c]
    }

    # =========================================================================
    # SHEET 11: Donations_&_Giving (Clean, Ready for Real Contributions)
    # =========================================================================
    Write-Host "Creating Sheet 11: Donations & Giving..."
    $ws10 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws9)
    $ws10.Name = "Donations_&_Giving"

    $ws10.Range("A1:J1").Merge()
    $ws10.Range("A1").Value2 = "ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • ALUMNI ENDOWMENT, SCHOLARSHIPS & GIVING BACK"
    $ws10.Range("A1").Font.Name = "Calibri"
    $ws10.Range("A1").Font.Size = 13
    $ws10.Range("A1").Font.Bold = $true
    $ws10.Range("A1").Font.Color = $COLOR_WHITE
    $ws10.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws10.Range("A1").RowHeight = 35
    $ws10.Range("A1").VerticalAlignment = -4108
    $ws10.Range("A1").HorizontalAlignment = -4108

    $ws10.Range("A2:J2").Merge()
    $ws10.Range("A2").Value2 = "Student Scholarships, Library Endowment, Science Lab Modernization & Sports Coaching Funds"
    $ws10.Range("A2").Font.Name = "Calibri"
    $ws10.Range("A2").Font.Size = 10.5
    $ws10.Range("A2").Font.Bold = $true
    $ws10.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws10.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws10.Range("A2").RowHeight = 22
    $ws10.Range("A2").VerticalAlignment = -4108
    $ws10.Range("A2").HorizontalAlignment = -4108

    $ws10.Range("A3:B3").Merge()
    $cBack10 = $ws10.Range("A3")
    Set-NavButton $cBack10 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws10.Range("C3:J3").Merge()
    $ws10.Range("C3").Value2 = "💡 Reference: All philanthropic pledges, student financial aid contributions, and endowment receipts are documented here."
    $ws10.Range("C3").Font.Name = "Calibri"
    $ws10.Range("C3").Font.Size = 9.5
    $ws10.Range("C3").Font.Italic = $true
    $ws10.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws10.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws10.Range("C3").VerticalAlignment = -4108
    $ws10.Rows.Item(3).RowHeight = 24

    $headers10 = @("Contribution ID", "Date", "Donor Full Name", "Degree & Batch", "Contribution Category", "Target Endowment / Purpose", "Pledged Amount (INR)", "Payment / Transaction Ref", "Public Wall Recognition", "Receipt & Audit Status")
    for ($col = 0; $col -lt $headers10.Length; $col++) {
        $cell = $ws10.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers10[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws10.Rows.Item(5).RowHeight = 28

    # Set generous explicit column widths (CLEAN - No fake seed rows)
    $donColWidths = @(18, 16, 26, 24, 28, 35, 22, 24, 24, 22)
    for ($c = 0; $c -lt $donColWidths.Length; $c++) {
        $ws10.Columns.Item($c + 1).ColumnWidth = $donColWidths[$c]
    }

    # =========================================================================
    # SHEET 12: Job_Board (Clean, Ready for Real Alumni Opportunities)
    # =========================================================================
    Write-Host "Creating Sheet 12: Job Board..."
    $ws11 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws10)
    $ws11.Name = "Job_Board"

    $ws11.Range("A1:K1").Merge()
    $ws11.Range("A1").Value2 = "ADITANAR COLLEGE OF ARTS & SCIENCE (ACAS) • CAREER OPPORTUNITIES & JOB REFERRAL BOARD"
    $ws11.Range("A1").Font.Name = "Calibri"
    $ws11.Range("A1").Font.Size = 13
    $ws11.Range("A1").Font.Bold = $true
    $ws11.Range("A1").Font.Color = $COLOR_WHITE
    $ws11.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws11.Range("A1").RowHeight = 35
    $ws11.Range("A1").VerticalAlignment = -4108
    $ws11.Range("A1").HorizontalAlignment = -4108

    $ws11.Range("A2:K2").Merge()
    $ws11.Range("A2").Value2 = "Alumni-Sponsored Placements, Corporate Referrals, IT Software & Professional Opportunities"
    $ws11.Range("A2").Font.Name = "Calibri"
    $ws11.Range("A2").Font.Size = 10.5
    $ws11.Range("A2").Font.Bold = $true
    $ws11.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws11.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws11.Range("A2").RowHeight = 22
    $ws11.Range("A2").VerticalAlignment = -4108
    $ws11.Range("A2").HorizontalAlignment = -4108

    $ws11.Range("A3:B3").Merge()
    $cBack11 = $ws11.Range("A3")
    Set-NavButton $cBack11 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws11.Range("C3:K3").Merge()
    $ws11.Range("C3").Value2 = "💡 Reference: All alumni job postings, hiring opportunities, and student placement referrals are archived here."
    $ws11.Range("C3").Font.Name = "Calibri"
    $ws11.Range("C3").Font.Size = 9.5
    $ws11.Range("C3").Font.Italic = $true
    $ws11.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws11.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws11.Range("C3").VerticalAlignment = -4108
    $ws11.Rows.Item(3).RowHeight = 24

    $headers11 = @("Job ID", "Date Posted", "Job Title", "Hiring Organization / Company", "Work Location", "Domain / Stream", "Experience Required", "Contact / Referral Alumnus", "Alumnus Batch & Email", "Application Link / WhatsApp", "Posting Status")
    for ($col = 0; $col -lt $headers11.Length; $col++) {
        $cell = $ws11.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers11[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
    }
    $ws11.Rows.Item(5).RowHeight = 28

    # Set generous explicit column widths (CLEAN - No fake seed rows)
    $jobColWidths = @(16, 16, 30, 30, 24, 22, 22, 26, 30, 32, 18)
    for ($c = 0; $c -lt $jobColWidths.Length; $c++) {
        $ws11.Columns.Item($c + 1).ColumnWidth = $jobColWidths[$c]
    }

    # =========================================================================
    # SHEET 13: Feedback (Alumni Ratings, Reviews & Threaded Community Discussion)
    # =========================================================================
    Write-Host "Creating Sheet 13: Feedback..."
    $ws12 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws11)
    $ws12.Name = "Feedback"
    $ws12.Tab.Color = $COLOR_GOLD_ACCENT

    # Header Banner
    $ws12.Range("A1:M1").Merge()
    $ws12.Range("A1").Value2 = "ADITANAR COLLEGE OF ARTS & SCIENCE • ALUMNI WEBAPP COMMUNITY FEEDBACK & REVIEWS REGISTRY"
    $ws12.Range("A1").Font.Name = "Calibri"
    $ws12.Range("A1").Font.Size = 14
    $ws12.Range("A1").Font.Bold = $true
    $ws12.Range("A1").Font.Color = $COLOR_WHITE
    $ws12.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws12.Range("A1").RowHeight = 35
    $ws12.Range("A1").VerticalAlignment = -4108
    $ws12.Range("A1").HorizontalAlignment = -4108

    # Subtitle Banner
    $ws12.Range("A2:M2").Merge()
    $ws12.Range("A2").Value2 = "Aditanar College of Arts & Science, Tiruchendur | Live Portal Reviews, Ratings & Threaded Community Discussion Log"
    $ws12.Range("A2").Font.Name = "Calibri"
    $ws12.Range("A2").Font.Size = 10.5
    $ws12.Range("A2").Font.Bold = $true
    $ws12.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws12.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws12.Range("A2").RowHeight = 24
    $ws12.Range("A2").VerticalAlignment = -4108
    $ws12.Range("A2").HorizontalAlignment = -4108

    # Navigation Link Row 3
    $ws12.Range("A3:B3").Merge()
    $cBack12 = $ws12.Range("A3")
    Set-NavButton $cBack12 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws12.Range("A3:B3").Interior.Color = $COLOR_LIGHT_GOLD
    $ws12.Range("A3:B3").RowHeight = 24
    $ws12.Range("A3:B3").VerticalAlignment = -4108
    $ws12.Range("A3:B3").HorizontalAlignment = -4108

    $ws12.Range("C3:M3").Merge()
    $ws12.Range("C3").Value2 = "💡 Reference: All webapp ratings, user reviews, and threaded community replies are recorded here in real time."
    $ws12.Range("C3").Font.Name = "Calibri"
    $ws12.Range("C3").Font.Size = 9.5
    $ws12.Range("C3").Font.Italic = $true
    $ws12.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws12.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws12.Range("C3").VerticalAlignment = -4108
    $ws12.Range("C3").HorizontalAlignment = -4108

    # Blank Row 4
    $ws12.Rows.Item(4).RowHeight = 10

    # Headers Row 5
    $fbHeaders = @(
        "Feedback / Reply ID", "Logged Timestamp (IST)", "Entry Type", "Parent Feedback ID",
        "Author Name", "Author Role / Status", "Alumni ID", "Degree & Batch",
        "Star Rating (1-5)", "Category / Topic", "Review / Reply Content", "Helpful Upvotes", "Verification State"
    )
    for ($c = 0; $c -lt $fbHeaders.Length; $c++) {
        $cell = $ws12.Cells.Item(5, $c + 1)
        $cell.Value2 = $fbHeaders[$c]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws12.Rows.Item(5).RowHeight = 28

    # Seed Feedback & Replies Data for ACAS
    $seedFeedbacks = @(
        @("FB-001", "2026-11-15 10:30:00 IST", "Primary Review", "", "Er. S. Murugesan", "Registered Alumnus", "ACAS-1982-014", "1982 B.Sc Physics", "5", "Platform Experience", "Brilliant initiative by Principal Dr. V. Gopalakrishnan and the ACAS faculty! The directory search and mobile OTP login are seamless. Proud to be part of the Aditanar College fraternity.", "18", "Verified Published"),
        @("REPLY-001-01", "2026-11-15 11:15:00 IST", "Thread Reply", "FB-001", "Dr. V. Gopalakrishnan, M.Sc., Ph.D.", "Principal & Patron", "acas-patron-01", "Principal, Aditanar College", "", "Discussion Reply", "Thank you Murugesan! The college warmly values your continued involvement and blessings to our physics labs and students.", "9", "Verified Published"),
        @("REPLY-001-02", "2026-11-15 11:45:00 IST", "Thread Reply", "FB-001", "Karthik Subramanian", "Guest / Community Visitor", "", "ACAS Aspirant / Guest", "", "Discussion Reply", "Inspiring to see 1982 batch alumni still so actively connected with Aditanar College!", "5", "Verified Published"),
        @("FB-002", "2026-11-15 11:00:00 IST", "Primary Review", "", "Prof. M. Thangavel", "Registered Alumnus", "acas-1978-04", "1978 B.Sc Chemistry", "5", "Alumni Connect & Reunion", "The instant zero-duplicate profile capture worked like a charm on first login! The memories wall brought tears to my eyes remembering our Tiruchendur beach walks and campus days.", "14", "Verified Published"),
        @("FB-003", "2026-11-15 11:30:00 IST", "Primary Review", "", "Dr. K. Radhakrishnan", "Registered Alumnus", "acas-1995-15", "1995 B.Sc Maths", "5", "Conference & Video Chat", "Conference room audio and WebRTC chat connection works beautifully even on low mobile bandwidth. Looking forward to our Diamond Jubilee global batch reunion next month!", "12", "Verified Published"),
        @("FB-004", "2026-11-15 12:00:00 IST", "Primary Review", "", "Anonymous (Name: S. Anand)", "Anonymous Guest", "", "2004 B.Sc Comp Sci", "5", "Platform Experience", "Intuitive Swiggy-style navigation and instant ACAS_Database real-time sync makes this one of the most transparent alumni portals I have ever seen.", "8", "Verified Published")
    )

    for ($row = 0; $row -lt $seedFeedbacks.Length; $row++) {
        $rIdx = 6 + $row
        for ($col = 0; $col -lt $seedFeedbacks[$row].Length; $col++) {
            $val = [string]$seedFeedbacks[$row][$col]
            $ws12.Cells.Item($rIdx, $col + 1).Value2 = $val
        }
        $ws12.Rows.Item($rIdx).RowHeight = 22
    }

    $tableRange12 = $ws12.Range("A5:M" + (5 + $seedFeedbacks.Length))
    $tableRange12.Borders.Color = $COLOR_BORDER
    $tableRange12.Borders.Weight = 2
    $ws12.Range("A5:M" + (5 + $seedFeedbacks.Length)).AutoFilter() | Out-Null

    $ws12.Columns.Item(1).ColumnWidth = 20   # Feedback / Reply ID
    $ws12.Columns.Item(2).ColumnWidth = 24   # Logged Timestamp
    $ws12.Columns.Item(3).ColumnWidth = 18   # Entry Type
    $ws12.Columns.Item(4).ColumnWidth = 20   # Parent Feedback ID
    $ws12.Columns.Item(5).ColumnWidth = 26   # Author Name
    $ws12.Columns.Item(6).ColumnWidth = 24   # Author Role / Status
    $ws12.Columns.Item(7).ColumnWidth = 20   # Alumni ID
    $ws12.Columns.Item(8).ColumnWidth = 26   # Degree & Batch
    $ws12.Columns.Item(9).ColumnWidth = 18   # Star Rating
    $ws12.Columns.Item(10).ColumnWidth = 28  # Category / Topic
    $ws12.Columns.Item(11).ColumnWidth = 65  # Review / Reply Content
    $ws12.Columns.Item(12).ColumnWidth = 16  # Helpful Upvotes
    $ws12.Columns.Item(13).ColumnWidth = 20  # Verification State

    # =========================================================================
    # Connect Dynamic KPI Formulas on Table of Contents
    # =========================================================================
    Write-Host "Connecting verified KPI dynamic formulas on Table of Contents..."
    $ws0.Cells.Item(6, 1).Formula = "=COUNTA('Alumni_Directory'!C6:C350)"
    $ws0.Cells.Item(6, 2).Value2 = "60+ (1965–2026+)"
    $ws0.Cells.Item(6, 3).Formula = "=COUNTIF('Alumni_Directory'!R6:R350, `"Yes*`")"
    $ws0.Cells.Item(6, 4).Formula = "=COUNTA('Memories_&_Tributes'!B6:B60)"
    $ws0.Cells.Item(6, 5).Formula = "=COUNTA('Mobile_Auth_Registry'!C6:C1000)"
    $ws0.Cells.Item(6, 6).Formula = "=COUNTA('Chat'!A6:A1000)"

    # Enforce minimum generous column widths across all sheets
    Write-Host "Enforcing generous column widths across all content sheets..."
    foreach ($sheet in $workbook.Sheets) {
        if ($sheet.Name -ne "Table_of_Contents" -and $sheet.Name -ne "Feedback") {
            for ($c = 1; $c -le 25; $c++) {
                try {
                    $colObj = $sheet.Columns.Item($c)
                    if ($colObj.ColumnWidth -lt 14) {
                        $colObj.ColumnWidth = 16
                    }
                } catch {}
            }
        }
    }

    # Activate Table_of_Contents as default view
    $ws0.Activate()

    # Save workbook
    if (Test-Path $OutputPath) { Remove-Item $OutputPath -Force }
    $workbook.SaveAs($OutputPath)
    Write-Host "Successfully generated master workbook: $OutputPath"
}
finally {
    if ($workbook) { $workbook.Close($false) }
    if ($excel) {
        $excel.Quit()
        [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null
    }
}
