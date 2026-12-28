Add-Type -AssemblyName System.Drawing

$baseDir = "c:\SRIMATHI RADHARANI\SRI RADHA KRSNA\SATHYABAMA\android OS\apps creation\ACAS"

function Create-OgPreviewImage {
    param(
        [string]$outputPathPng,
        [string]$outputPathJpg
    )

    $width = 1200
    $height = 630

    $bmp = New-Object System.Drawing.Bitmap $width, $height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    # 1. Background Gradient - Deep Royal Navy
    $p1 = New-Object System.Drawing.PointF 0.0, 0.0
    $p2 = New-Object System.Drawing.PointF ([float]$width), ([float]$height)
    $cTop = [System.Drawing.Color]::FromArgb(255, 10, 37, 64)   # #0a2540
    $cBot = [System.Drawing.Color]::FromArgb(255, 3, 12, 24)    # #030c18
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $p1, $p2, $cTop, $cBot
    $g.FillRectangle($bgBrush, 0, 0, $width, $height)
    $bgBrush.Dispose()

    # 2. Subtle radial glows (Amber on top-left, Cyan/Teal on bottom-right)
    $glowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $glowPath.AddEllipse(30, -60, 520, 520)
    $pbg = New-Object System.Drawing.Drawing2D.PathGradientBrush $glowPath
    $pbg.CenterColor = [System.Drawing.Color]::FromArgb(60, 245, 158, 11)
    $pbg.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 3, 12, 24))
    $g.FillPath($pbg, $glowPath)
    $pbg.Dispose()
    $glowPath.Dispose()

    $glowPath2 = New-Object System.Drawing.Drawing2D.GraphicsPath
    $glowPath2.AddEllipse(760, 240, 540, 540)
    $pbg2 = New-Object System.Drawing.Drawing2D.PathGradientBrush $glowPath2
    $pbg2.CenterColor = [System.Drawing.Color]::FromArgb(45, 14, 165, 233)
    $pbg2.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 3, 12, 24))
    $g.FillPath($pbg2, $glowPath2)
    $pbg2.Dispose()
    $glowPath2.Dispose()

    # Outer decorative golden frame
    $framePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, 217, 119, 6), 3)
    $g.DrawRectangle($framePen, 24, 24, ($width - 48), ($height - 48))
    $innerFramePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(70, 251, 191, 36), 1)
    $g.DrawRectangle($innerFramePen, 32, 32, ($width - 64), ($height - 64))

    # Top Badge: Established 1965 • Tiruchendur • MSU Affiliated
    $badgeRect = New-Object System.Drawing.RectangleF 70, 55, 520, 42
    $badgeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 245, 158, 11))
    $badgePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(200, 245, 158, 11), 1.5)
    $g.FillRectangle($badgeBrush, $badgeRect)
    $g.DrawRectangle($badgePen, [int]$badgeRect.X, [int]$badgeRect.Y, [int]$badgeRect.Width, [int]$badgeRect.Height)

    $badgeFont = New-Object System.Drawing.Font "Arial", ([float]13), ([System.Drawing.FontStyle]::Bold)
    $badgeTextBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))
    $sfLeft = New-Object System.Drawing.StringFormat
    $sfLeft.Alignment = [System.Drawing.StringAlignment]::Center
    $sfLeft.LineAlignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString("ESTD 1965 • VIRAPANDIANPATNAM, TIRUCHENDUR • MSU AFFILIATED", $badgeFont, $badgeTextBrush, $badgeRect, $sfLeft)

    # Main Title
    $titleFont = New-Object System.Drawing.Font "Arial", ([float]34), ([System.Drawing.FontStyle]::Bold)
    $titleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $titleRect = New-Object System.Drawing.RectangleF 70, 115, 840, 95
    $g.DrawString("ADITANAR COLLEGE OF ARTS & SCIENCE", $titleFont, $titleBrush, $titleRect)

    # Subtitle
    $subTitleFont = New-Object System.Drawing.Font "Arial", ([float]21), ([System.Drawing.FontStyle]::Bold)
    $subTitleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $g.DrawString("Official Global Alumni Connect & Directory Network", $subTitleFont, $subTitleBrush, ([float]70), ([float]220))

    # Motto & Tribute
    $descFont = New-Object System.Drawing.Font "Arial", ([float]14.5), ([System.Drawing.FontStyle]::Regular)
    $descBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 203, 213, 225))
    $descText = "Founded by Thiru Si. Pa. Aditanar • Under Patronage of Padmashri Dr. B. Sivanthi Adityan`nUniting 60+ Batches (1965–2026+) Across Sciences, Arts, Commerce, IT & Research."
    $g.DrawString($descText, $descFont, $descBrush, ([float]70), ([float]270))

    # Highlights 4 Cards
    $cards = @(
        @{ Title = "60+ BATCHES"; Sub = "1965 – 2026+ Era" },
        @{ Title = "45,000+ ALUMNI"; Sub = "Worldwide Network" },
        @{ Title = "14+ MAJORS"; Sub = "B.Sc, B.Com, B.A, Ph.D" },
        @{ Title = "HD CHAT & MEET"; Sub = "Live Conference Hall" }
    )

    $startX = 70
    $cardY = 365
    $cardW = 180
    $cardH = 88
    $gap = 22

    for ($i = 0; $i -lt $cards.Count; $i++) {
        $cx = $startX + ($i * ($cardW + $gap))
        $cRect = New-Object System.Drawing.RectangleF $cx, $cardY, $cardW, $cardH
        $cBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(35, 255, 255, 255))
        $cPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(90, 245, 158, 11), 1.2)
        $g.FillRectangle($cBg, $cRect)
        $g.DrawRectangle($cPen, [int]$cx, [int]$cardY, [int]$cardW, [int]$cardH)

        $cTitleFont = New-Object System.Drawing.Font "Arial", ([float]13), ([System.Drawing.FontStyle]::Bold)
        $cTitleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))
        $g.DrawString($cards[$i].Title, $cTitleFont, $cTitleBrush, ([float]($cx + 12)), ([float]($cardY + 14)))

        $cSubFont = New-Object System.Drawing.Font "Arial", ([float]11), ([System.Drawing.FontStyle]::Regular)
        $cSubBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 226, 232, 240))
        $g.DrawString($cards[$i].Sub, $cSubFont, $cSubBrush, ([float]($cx + 12)), ([float]($cardY + 44)))
    }

    # Bottom domain bar (Exact target domain: https://aditanar-alumni.pages.dev)
    $urlFont = New-Object System.Drawing.Font "Arial", ([float]15), ([System.Drawing.FontStyle]::Bold)
    $urlBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
    $g.DrawString("🌐 https://aditanar-alumni.pages.dev • Manonmaniam Sundaranar University, Tamil Nadu", $urlFont, $urlBrush, ([float]70), ([float]520))

    # Right Side Emblem / Crest
    $emblemX = 930
    $emblemY = 165
    $emblemSize = 205

    $eGlow = New-Object System.Drawing.Drawing2D.GraphicsPath
    $eGlow.AddEllipse(($emblemX - 20), ($emblemY - 20), ($emblemSize + 40), ($emblemSize + 40))
    $eGlowBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush $eGlow
    $eGlowBrush.CenterColor = [System.Drawing.Color]::FromArgb(70, 245, 158, 11)
    $eGlowBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 10, 37, 64))
    $g.FillPath($eGlowBrush, $eGlow)

    $eRingPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(240, 245, 158, 11), 5)
    $g.DrawEllipse($eRingPen, $emblemX, $emblemY, $emblemSize, $emblemSize)

    $eInnerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, 251, 191, 36), 2)
    $g.DrawEllipse($eInnerPen, ($emblemX + 12), ($emblemY + 12), ($emblemSize - 24), ($emblemSize - 24))

    # Center Flame in Crest
    $flameCx = $emblemX + ($emblemSize / 2)
    $flameCy = $emblemY + ($emblemSize * 0.42)
    $fBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF($flameCx, ($flameCy - 38))),
        (New-Object System.Drawing.PointF($flameCx, ($flameCy + 15))),
        [System.Drawing.Color]::FromArgb(255, 254, 240, 138),
        [System.Drawing.Color]::FromArgb(255, 234, 88, 12)
    )
    $fPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $fPath.AddBezier(
        (New-Object System.Drawing.PointF($flameCx, ($flameCy - 40))),
        (New-Object System.Drawing.PointF(($flameCx + 22), ($flameCy - 12))),
        (New-Object System.Drawing.PointF(($flameCx + 16), ($flameCy + 14))),
        (New-Object System.Drawing.PointF($flameCx, ($flameCy + 20)))
    )
    $fPath.AddBezier(
        (New-Object System.Drawing.PointF($flameCx, ($flameCy + 20))),
        (New-Object System.Drawing.PointF(($flameCx - 16), ($flameCy + 14))),
        (New-Object System.Drawing.PointF(($flameCx - 22), ($flameCy - 12))),
        (New-Object System.Drawing.PointF($flameCx, ($flameCy - 40)))
    )
    $g.FillPath($fBrush, $fPath)

    # Base Lamp / Book
    $lampBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $g.FillPie($lampBrush, ($flameCx - 32), ($flameCy + 15), 64, 30, 0, 180)

    # Emblem Text
    $eFont = New-Object System.Drawing.Font "Arial", ([float]18), ([System.Drawing.FontStyle]::Bold)
    $eBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $sfEmblem = New-Object System.Drawing.StringFormat
    $sfEmblem.Alignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString("ACAS", $eFont, $eBrush, ([float]$flameCx), ([float]($emblemY + 140)), $sfEmblem)

    $eSubFont = New-Object System.Drawing.Font "Arial", ([float]9.5), ([System.Drawing.FontStyle]::Bold)
    $eSubBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 245, 158, 11))
    $g.DrawString("TIRUCHENDUR • 1965", $eSubFont, $eSubBrush, ([float]$flameCx), ([float]($emblemY + 166)), $sfEmblem)

    $g.Dispose()
    $bmp.Save($outputPathPng, [System.Drawing.Imaging.ImageFormat]::Png)

    # Save as JPG with High Quality
    $jpgEncoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters 1
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 95L
    $bmp.Save($outputPathJpg, $jpgEncoder, $encParams)
    $bmp.Dispose()
    Write-Output "Created High-Res Preview: $outputPathPng and $outputPathJpg"
}

function Create-OgSquareImage {
    param(
        [string]$outputPathPng,
        [string]$outputPathJpg
    )

    # High-Resolution 800x800 for crystal-clear WhatsApp & Mobile previews
    $size = 800
    $bmp = New-Object System.Drawing.Bitmap $size, $size, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    # Background Gradient
    $p1 = New-Object System.Drawing.PointF 0.0, 0.0
    $p2 = New-Object System.Drawing.PointF ([float]$size), ([float]$size)
    $cTop = [System.Drawing.Color]::FromArgb(255, 10, 37, 64)
    $cBot = [System.Drawing.Color]::FromArgb(255, 3, 12, 24)
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $p1, $p2, $cTop, $cBot
    $g.FillRectangle($bgBrush, 0, 0, $size, $size)
    $bgBrush.Dispose()

    # Outer and Inner Gold Borders
    $framePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(220, 217, 119, 6), 4)
    $g.DrawRectangle($framePen, 24, 24, ($size - 48), ($size - 48))
    $innerFramePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(80, 251, 191, 36), 1.5)
    $g.DrawRectangle($innerFramePen, 34, 34, ($size - 68), ($size - 68))

    # Center Emblem
    $cx = $size / 2.0
    $cy = 280.0
    $rad = 145.0

    # Glow behind emblem
    $eGlow = New-Object System.Drawing.Drawing2D.GraphicsPath
    $eGlow.AddEllipse(($cx - $rad - 30), ($cy - $rad - 30), (($rad + 30) * 2), (($rad + 30) * 2))
    $eGlowBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush $eGlow
    $eGlowBrush.CenterColor = [System.Drawing.Color]::FromArgb(80, 245, 158, 11)
    $eGlowBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 10, 37, 64))
    $g.FillPath($eGlowBrush, $eGlow)

    # Outer & Inner Emblem Rings
    $eRingPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(245, 245, 158, 11), 5)
    $g.DrawEllipse($eRingPen, ($cx - $rad), ($cy - $rad), ($rad * 2), ($rad * 2))

    $eInnerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, 251, 191, 36), 2)
    $g.DrawEllipse($eInnerPen, ($cx - $rad + 14), ($cy - $rad + 14), (($rad - 14) * 2), (($rad - 14) * 2))

    # Radiant Flame
    $fBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF($cx, ($cy - 75))),
        (New-Object System.Drawing.PointF($cx, ($cy + 20))),
        [System.Drawing.Color]::FromArgb(255, 254, 240, 138),
        [System.Drawing.Color]::FromArgb(255, 234, 88, 12)
    )
    $fPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $fPath.AddBezier(
        (New-Object System.Drawing.PointF($cx, ($cy - 80))),
        (New-Object System.Drawing.PointF(($cx + 40), ($cy - 24))),
        (New-Object System.Drawing.PointF(($cx + 28), ($cy + 24))),
        (New-Object System.Drawing.PointF($cx, ($cy + 32)))
    )
    $fPath.AddBezier(
        (New-Object System.Drawing.PointF($cx, ($cy + 32))),
        (New-Object System.Drawing.PointF(($cx - 28), ($cy + 24))),
        (New-Object System.Drawing.PointF(($cx - 40), ($cy - 24))),
        (New-Object System.Drawing.PointF($cx, ($cy - 80)))
    )
    $g.FillPath($fBrush, $fPath)

    # Base Lamp / Open Book
    $lampBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $g.FillPie($lampBrush, ($cx - 58), ($cy + 24), 116, 48, 0, 180)

    # Emblem Brand Acronym
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center

    $eFont = New-Object System.Drawing.Font "Arial", ([float]36), ([System.Drawing.FontStyle]::Bold)
    $eBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $g.DrawString("ACAS", $eFont, $eBrush, ([float]$cx), ([float]485), $sf)

    # College Full Name
    $titleFont = New-Object System.Drawing.Font "Arial", ([float]19), ([System.Drawing.FontStyle]::Bold)
    $goldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $g.DrawString("ADITANAR COLLEGE OF ARTS & SCIENCE", $titleFont, $goldBrush, ([float]$cx), ([float]545), $sf)

    # Subtitle
    $subFont = New-Object System.Drawing.Font "Arial", ([float]15), ([System.Drawing.FontStyle]::Regular)
    $subBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 226, 232, 240))
    $g.DrawString("Virapandianpatnam, Tiruchendur • Estd 1965", $subFont, $subBrush, ([float]$cx), ([float]585), $sf)

    # Batches Banner
    $batchFont = New-Object System.Drawing.Font "Arial", ([float]14.5), ([System.Drawing.FontStyle]::Bold)
    $cyanBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
    $g.DrawString("60+ Batches (1965–2026+) • Global Alumni Connect", $batchFont, $cyanBrush, ([float]$cx), ([float]625), $sf)

    # Target Domain
    $urlFont = New-Object System.Drawing.Font "Arial", ([float]14), ([System.Drawing.FontStyle]::Bold)
    $urlBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))
    $g.DrawString("🌐 https://aditanar-alumni.pages.dev", $urlFont, $urlBrush, ([float]$cx), ([float]670), $sf)

    $g.Dispose()
    $bmp.Save($outputPathPng, [System.Drawing.Imaging.ImageFormat]::Png)

    $jpgEncoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters 1
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 95L
    $bmp.Save($outputPathJpg, $jpgEncoder, $encParams)
    $bmp.Dispose()
    Write-Output "Created High-Res Square Card: $outputPathPng and $outputPathJpg"
}

# Run generation
Create-OgPreviewImage "$baseDir\og-preview.png" "$baseDir\og-preview.jpg"
Create-OgSquareImage "$baseDir\og-preview-square.png" "$baseDir\og-preview-square.jpg"
Write-Host "All High-Resolution Social Preview & Logo Cards successfully generated!"
