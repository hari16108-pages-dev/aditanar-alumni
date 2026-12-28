Add-Type -AssemblyName System.Drawing

$baseDir = "c:\SRIMATHI RADHARANI\SRI RADHA KRSNA\SATHYABAMA\android OS\apps creation\ACAS"
$iconsDir = Join-Path $baseDir "icons"
if (-not (Test-Path $iconsDir)) { New-Item -ItemType Directory -Path $iconsDir -Force }

function Draw-AcasIcon([int]$size, [string]$filePath, [bool]$maskable = $false) {
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    # Background - Deep Royal Academic Navy Gradient
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF(0, 0)),
        (New-Object System.Drawing.PointF($size, $size)),
        [System.Drawing.Color]::FromArgb(255, 10, 37, 64),
        [System.Drawing.Color]::FromArgb(255, 4, 15, 30)
    )

    if ($maskable) {
        $g.FillRectangle($bgBrush, 0, 0, $size, $size)
    } else {
        $cornerRad = [int]($size * 0.22)
        $rect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
        $path = New-Object System.Drawing.Drawing2D.GraphicsPath
        $d = $cornerRad * 2
        $path.AddArc($rect.X, $rect.Y, $d, $d, 180, 90)
        $path.AddArc($rect.Right - $d, $rect.Y, $d, $d, 270, 90)
        $path.AddArc($rect.Right - $d, $rect.Bottom - $d, $d, $d, 0, 90)
        $path.AddArc($rect.X, $rect.Bottom - $d, $d, $d, 90, 90)
        $path.CloseFigure()
        $g.FillPath($bgBrush, $path)

        # Border - Radiant Gold
        $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(200, 217, 119, 6), [Math]::Max(1.5, $size * 0.02))
        $g.DrawPath($borderPen, $path)
    }

    $cx = $size / 2.0
    $cy = $size * 0.40

    # Draw Radiant Circular Crest Ring
    $goldPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(240, 245, 158, 11), [Math]::Max(2.0, $size * 0.028))
    $crestRad = $size * 0.24
    $g.DrawEllipse($goldPen, ($cx - $crestRad), ($cy - $crestRad), ($crestRad * 2), ($crestRad * 2))

    # Inner Glow Ring
    $amberPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(150, 251, 191, 36), [Math]::Max(1.0, $size * 0.012))
    $innerRad = $crestRad * 0.85
    $g.DrawEllipse($amberPen, ($cx - $innerRad), ($cy - $innerRad), ($innerRad * 2), ($innerRad * 2))

    # Draw Flame
    $flameBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF($cx, ($cy - $innerRad * 0.75))),
        (New-Object System.Drawing.PointF($cx, ($cy + $innerRad * 0.25))),
        [System.Drawing.Color]::FromArgb(255, 254, 240, 138),
        [System.Drawing.Color]::FromArgb(255, 234, 88, 12)
    )
    $flamePath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $flamePath.AddBezier(
        (New-Object System.Drawing.PointF($cx, ($cy - $innerRad * 0.75))),
        (New-Object System.Drawing.PointF(($cx + $innerRad * 0.35), ($cy - $innerRad * 0.3))),
        (New-Object System.Drawing.PointF(($cx + $innerRad * 0.25), ($cy + $innerRad * 0.15))),
        (New-Object System.Drawing.PointF($cx, ($cy + $innerRad * 0.25)))
    )
    $flamePath.AddBezier(
        (New-Object System.Drawing.PointF($cx, ($cy + $innerRad * 0.25))),
        (New-Object System.Drawing.PointF(($cx - $innerRad * 0.25), ($cy + $innerRad * 0.15))),
        (New-Object System.Drawing.PointF(($cx - $innerRad * 0.35), ($cy - $innerRad * 0.3))),
        (New-Object System.Drawing.PointF($cx, ($cy - $innerRad * 0.75)))
    )
    $g.FillPath($flameBrush, $flamePath)

    # Base Lamp / Open Book Motif
    $baseBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $bookPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $bookY = $cy + $innerRad * 0.20
    $bookW = $innerRad * 0.65
    $bookH = $innerRad * 0.28
    $bookPath.AddArc(($cx - $bookW), $bookY, ($bookW * 0.95), $bookH, 0, 180)
    $bookPath.AddArc(($cx + $bookW * 0.05), $bookY, ($bookW * 0.95), $bookH, 0, 180)
    $g.FillPath($baseBrush, $bookPath)

    # Text "ACAS"
    $fontFamily = New-Object System.Drawing.FontFamily("Arial")
    $fontSize = [Math]::Max(8.0, $size * 0.15)
    $font = New-Object System.Drawing.Font($fontFamily, $fontSize, [System.Drawing.FontStyle]::Bold)
    $textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center

    $textY = $size * 0.73
    $g.DrawString("ACAS", $font, $textBrush, $cx, $textY, $sf)

    # Subtext "TIRUCHENDUR • 1965" for larger icons
    if ($size -ge 128) {
        $subFontSize = [Math]::Max(5.5, $size * 0.046)
        $subFont = New-Object System.Drawing.Font($fontFamily, $subFontSize, [System.Drawing.FontStyle]::Bold)
        $subBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(235, 245, 158, 11))
        $subY = $size * 0.87
        $g.DrawString("TIRUCHENDUR • 1965", $subFont, $subBrush, $cx, $subY, $sf)
    }

    $g.Dispose()
    $bmp.Save($filePath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output "Generated: $filePath ($size x $size)"
}

$sizes = @(72, 96, 128, 144, 152, 180, 192, 384, 512)
foreach ($s in $sizes) {
    Draw-AcasIcon $s "$iconsDir\icon-$s.png" $false
}
# Maskable versions
Draw-AcasIcon 192 "$iconsDir\icon-maskable-192.png" $true
Draw-AcasIcon 512 "$iconsDir\icon-maskable-512.png" $true
# Apple Touch Icon
Copy-Item "$iconsDir\icon-180.png" "$iconsDir\apple-touch-icon.png" -Force

# Create SVG Icon
$svgContent = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a2540" />
      <stop offset="100%" stop-color="#040f1e" />
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24" />
      <stop offset="100%" stop-color="#d97706" />
    </linearGradient>
    <linearGradient id="flame" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="100%" stop-color="#ea580c" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#bg)" stroke="#d97706" stroke-width="8" />
  <circle cx="256" cy="205" r="120" fill="none" stroke="url(#gold)" stroke-width="12" />
  <circle cx="256" cy="205" r="102" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="6 4" />
  <path d="M256 115 C295 160 285 210 256 230 C227 210 217 160 256 115 Z" fill="url(#flame)" />
  <path d="M190 230 Q223 250 256 235 Q289 250 322 230 L315 250 Q285 265 256 252 Q227 265 197 250 Z" fill="url(#gold)" />
  <text x="256" y="375" font-family="Arial, sans-serif" font-weight="900" font-size="78" fill="#ffffff" text-anchor="middle" letter-spacing="4">ACAS</text>
  <text x="256" y="445" font-family="Arial, sans-serif" font-weight="bold" font-size="24" fill="#f59e0b" text-anchor="middle" letter-spacing="3">TIRUCHENDUR • ESTD 1965</text>
</svg>
"@
Set-Content -Path "$iconsDir\icon.svg" -Value $svgContent -Encoding UTF8
Set-Content -Path "$iconsDir\favicon.svg" -Value $svgContent -Encoding UTF8
Write-Output "SVG Icons created successfully."
