# Create ACAS Alumni Registration Excel Workbook with Interactive Table of Contents
param(
    [string]$OutputPath = "$PSScriptRoot\ACAS_Database.xlsx"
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
    $COLOR_GREEN_CARD  = 15004386  # Light Emerald
    $COLOR_BLUE_CARD   = 16643297  # Soft Ice Blue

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
        $cell.Borders.Color = $COLOR_GOLD_ACCENT
    }

    # ==========================================
    # SHEET 1: Table of Contents (TOC)
    # ==========================================
    $wsTOC = $workbook.Worksheets.Item(1)
    $wsTOC.Name = "Table_of_Contents"
    $wsTOC.Tab.Color = $COLOR_GOLD_ACCENT

    # Title Block
    $wsTOC.Range("A1:G1").Merge()
    $wsTOC.Range("A1").Value = "ADITANAR COLLEGE OF ARTS & SCIENCE, TIRUCHENDUR"
    $wsTOC.Range("A1").Font.Name = "Calibri"
    $wsTOC.Range("A1").Font.Size = 18
    $wsTOC.Range("A1").Font.Bold = $true
    $wsTOC.Range("A1").Font.Color = $COLOR_WHITE
    $wsTOC.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $wsTOC.Range("A1").HorizontalAlignment = -4108
    $wsTOC.Range("A1").VerticalAlignment = -4108
    $wsTOC.Rows.Item(1).RowHeight = 35

    $wsTOC.Range("A2:G2").Merge()
    $wsTOC.Range("A2").Value = "Official Master Alumni Database & Register • Estd 1965 • Manonmaniam Sundaranar University"
    $wsTOC.Range("A2").Font.Name = "Calibri"
    $wsTOC.Range("A2").Font.Size = 11
    $wsTOC.Range("A2").Font.Color = $COLOR_GOLD_ACCENT
    $wsTOC.Range("A2").Interior.Color = $COLOR_NAVY_DARK
    $wsTOC.Range("A2").HorizontalAlignment = -4108
    $wsTOC.Rows.Item(2).RowHeight = 22

    # KPI Summary Cards
    $cards = @(
        @{ Title = "TOTAL ALUMNI"; Val = "45,000+"; Sub = "Spanning 6 Decades" },
        @{ Title = "REGISTERED SEED"; Val = "54"; Sub = "Verified Profiles" },
        @{ Title = "ACADEMIC MAJORS"; Val = "14+"; Sub = "B.Sc, B.Com, B.A, Ph.D" },
        @{ Title = "GLOBAL REACH"; Val = "30+"; Sub = "Countries Represented" }
    )

    $startCol = 2
    for ($i = 0; $i -lt $cards.Count; $i++) {
        $c = $cards[$i]
        $colLetter = [char](65 + $startCol + ($i * 1))
        $cellTitle = $wsTOC.Range("${colLetter}4")
        $cellVal = $wsTOC.Range("${colLetter}5")
        $cellSub = $wsTOC.Range("${colLetter}6")

        $cellTitle.Value = $c.Title
        $cellTitle.Font.Size = 9
        $cellTitle.Font.Bold = $true
        $cellTitle.Font.Color = $COLOR_NAVY_HEADER
        $cellTitle.Interior.Color = $COLOR_LIGHT_BLUE
        $cellTitle.HorizontalAlignment = -4108

        $cellVal.Value = $c.Val
        $cellVal.Font.Size = 16
        $cellVal.Font.Bold = $true
        $cellVal.Font.Color = $COLOR_GOLD_DARK
        $cellVal.Interior.Color = $COLOR_LIGHT_BLUE
        $cellVal.HorizontalAlignment = -4108

        $cellSub.Value = $c.Sub
        $cellSub.Font.Size = 8
        $cellSub.Font.Color = 5592405
        $cellSub.Interior.Color = $COLOR_LIGHT_BLUE
        $cellSub.HorizontalAlignment = -4108
    }

    # TOC Table Header
    $tocHeaders = @("No.", "Sheet Name", "Description", "Record Count", "Quick Navigation")
    for ($col = 0; $col -lt $tocHeaders.Count; $col++) {
        $cell = $wsTOC.Cells.Item(8, $col + 2)
        $cell.Value = $tocHeaders[$col]
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
    }
    $wsTOC.Rows.Item(8).RowHeight = 24

    $sheetsMeta = @(
        @{ Num = 1; Name = "Alumni_Directory"; Desc = "Master alumni database across 60+ batches (1965-2026+)"; Count = "54 Profiles" },
        @{ Num = 2; Name = "Batches_&_Coordinators"; Desc = "Chronicle of 6 decades and designated batch anchors"; Count = "6 Eras" },
        @{ Num = 3; Name = "Memories_&_Tributes"; Desc = "Cherished college memories, volleyball championships & tributes"; Count = "6 Tributes" },
        @{ Num = 4; Name = "Mentorship_Tracks"; Desc = "Civil Services, IT Software, Banking, Research & Sports"; Count = "5 Programs" },
        @{ Num = 5; Name = "Patron_&_Portal_Overview"; Desc = "Founder Thiru Si. Pa. Aditanar & Principal details"; Count = "Vision Document" },
        @{ Num = 6; Name = "Daily_Log"; Desc = "Audit trail of alumni registrations and synchronization"; Count = "Real-time Log" }
    )

    for ($row = 0; $row -lt $sheetsMeta.Count; $row++) {
        $sm = $sheetsMeta[$row]
        $r = 9 + $row
        $wsTOC.Cells.Item($r, 2).Value2 = "$($sm.Num)"
        $wsTOC.Cells.Item($r, 2).HorizontalAlignment = -4108

        $wsTOC.Cells.Item($r, 3).Value2 = "$($sm.Name)"
        $wsTOC.Cells.Item($r, 3).Font.Bold = $true

        $wsTOC.Cells.Item($r, 4).Value2 = "$($sm.Desc)"
        $wsTOC.Cells.Item($r, 5).Value2 = "$($sm.Count)"
        $wsTOC.Cells.Item($r, 5).HorizontalAlignment = -4108

        Set-NavButton $wsTOC.Cells.Item($r, 6) $sm.Name "Open Sheet ->"
        $wsTOC.Rows.Item($r).RowHeight = 22
    }

    $wsTOC.Columns.Item(2).ColumnWidth = 6
    $wsTOC.Columns.Item(3).ColumnWidth = 24
    $wsTOC.Columns.Item(4).ColumnWidth = 55
    $wsTOC.Columns.Item(5).ColumnWidth = 16
    $wsTOC.Columns.Item(6).ColumnWidth = 18

    # ==========================================
    # SHEET 2: Alumni_Directory
    # ==========================================
    $wsAlumni = $workbook.Worksheets.Add([System.Reflection.Missing]::Value, $wsTOC)
    $wsAlumni.Name = "Alumni_Directory"
    $wsAlumni.Tab.Color = $COLOR_NAVY_HEADER

    $alumniHeaders = @(
        "ID", "Salutation", "Full Name", "Degree / Program", "Batch Year", "Period",
        "Roll No", "Guide / Professor", "Specialization", "Designation",
        "Organization", "City", "State", "Country", "Email", "Phone",
        "Industry Sector", "Contributions Offered", "Memories / Notes"
    )

    for ($c = 0; $c -lt $alumniHeaders.Count; $c++) {
        $cell = $wsAlumni.Cells.Item(1, $c + 1)
        $cell.Value = $alumniHeaders[$c]
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
    }
    $wsAlumni.Rows.Item(1).RowHeight = 26

    # Load seed alumni JSON
    $seedData = Get-Content -Path (Join-Path $PSScriptRoot "seed_data_acas.json") -Raw -Encoding UTF8 | ConvertFrom-Json
    $r = 2
    foreach ($a in $seedData) {
        $wsAlumni.Cells.Item($r, 1).Value2 = "$($a.id)"
        $wsAlumni.Cells.Item($r, 2).Value2 = "$($a.salutation)"
        $wsAlumni.Cells.Item($r, 3).Value2 = "$($a.fullName)"
        $wsAlumni.Cells.Item($r, 4).Value2 = "$($a.degree)"
        $wsAlumni.Cells.Item($r, 5).Value2 = "$($a.batchYear)"
        $wsAlumni.Cells.Item($r, 6).Value2 = "$($a.batchPeriod)"
        $wsAlumni.Cells.Item($r, 7).Value2 = "$($a.rollNo)"
        $wsAlumni.Cells.Item($r, 8).Value2 = "$($a.mentorName)"
        $wsAlumni.Cells.Item($r, 9).Value2 = "$($a.specialization)"
        $wsAlumni.Cells.Item($r, 10).Value2 = "$($a.currentDesignation)"
        $wsAlumni.Cells.Item($r, 11).Value2 = "$($a.organization)"
        $wsAlumni.Cells.Item($r, 12).Value2 = "$($a.city)"
        $wsAlumni.Cells.Item($r, 13).Value2 = "$($a.state)"
        $wsAlumni.Cells.Item($r, 14).Value2 = "$($a.country)"
        $wsAlumni.Cells.Item($r, 15).Value2 = "$($a.email)"
        $wsAlumni.Cells.Item($r, 16).Value2 = "$($a.phone)"
        $wsAlumni.Cells.Item($r, 17).Value2 = "$($a.sector)"
        $wsAlumni.Cells.Item($r, 18).Value2 = "$($a.contributions -join '; ')"
        $wsAlumni.Cells.Item($r, 19).Value2 = "$($a.memoriesNote)"

        if ($r % 2 -eq 0) {
            $wsAlumni.Range("A$r:S$r").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
        $r++
    }
    $wsAlumni.Columns.AutoFit()

    # ==========================================
    # SHEET 3: Batches_&_Coordinators
    # ==========================================
    $wsBatches = $workbook.Worksheets.Add([System.Reflection.Missing]::Value, $wsAlumni)
    $wsBatches.Name = "Batches_&_Coordinators"
    $wsBatches.Tab.Color = $COLOR_GOLD_DARK

    $bHeaders = @("Decade Era", "Period", "Academic Programs Offered", "Key Historical Milestone", "Designated Batch Coordinators")
    for ($c = 0; $c -lt $bHeaders.Count; $c++) {
        $cell = $wsBatches.Cells.Item(1, $c + 1)
        $cell.Value = $bHeaders[$c]
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
    }
    $wsBatches.Rows.Item(1).RowHeight = 26

    $bData = Get-Content -Path (Join-Path $PSScriptRoot "batch_chronicle_acas.json") -Raw -Encoding UTF8 | ConvertFrom-Json
    $br = 2
    foreach ($b in $bData) {
        $wsBatches.Cells.Item($br, 1).Value2 = "$($b.decade)"
        $wsBatches.Cells.Item($br, 2).Value2 = "$($b.period)"
        $wsBatches.Cells.Item($br, 3).Value2 = "$($b.programs)"
        $wsBatches.Cells.Item($br, 4).Value2 = "$($b.milestone)"
        $wsBatches.Cells.Item($br, 5).Value2 = "$($b.coordinator)"
        $br++
    }
    $wsBatches.Columns.AutoFit()

    # ==========================================
    # SHEET 4: Memories_&_Tributes
    # ==========================================
    $wsMem = $workbook.Worksheets.Add([System.Reflection.Missing]::Value, $wsBatches)
    $wsMem.Name = "Memories_&_Tributes"
    $wsMem.Tab.Color = $COLOR_GOLD_ACCENT

    $mHeaders = @("ID", "Author", "Batch & Major", "Location", "Memory / Tribute Note")
    for ($c = 0; $c -lt $mHeaders.Count; $c++) {
        $cell = $wsMem.Cells.Item(1, $c + 1)
        $cell.Value2 = "$($mHeaders[$c])"
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
    }
    $wsMem.Rows.Item(1).RowHeight = 26

    $mData = Get-Content -Path (Join-Path $PSScriptRoot "seed_memories_acas.json") -Raw -Encoding UTF8 | ConvertFrom-Json
    $mr = 2
    foreach ($m in $mData) {
        $wsMem.Cells.Item($mr, 1).Value2 = "$($m.id)"
        $wsMem.Cells.Item($mr, 2).Value2 = "$($m.author)"
        $wsMem.Cells.Item($mr, 3).Value2 = "$($m.batch)"
        $wsMem.Cells.Item($mr, 4).Value2 = "$($m.location)"
        $wsMem.Cells.Item($mr, 5).Value2 = "$($m.text)"
        $mr++
    }
    $wsMem.Columns.AutoFit()

    # Save workbook
    if (Test-Path $OutputPath) { Remove-Item $OutputPath -Force }
    $workbook.SaveAs($OutputPath)
    Write-Host "Successfully generated: $OutputPath"
}
finally {
    if ($workbook) { $workbook.Close($false) }
    if ($excel) {
        $excel.Quit()
        [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null
    }
}
