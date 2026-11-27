param(
  [string]$OutputDir = (Join-Path $PSScriptRoot '../../apps/web/public/icons')
)

Add-Type -AssemblyName System.Drawing

New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

function New-FactronicsIcon {
  param(
    [int]$Size,
    [string]$Path,
    [double]$Inset = 0.22
  )

  $bitmap = New-Object System.Drawing.Bitmap($Size, $Size)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.Clear([System.Drawing.Color]::FromArgb(10, 18, 32))

  $amber = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 165, 36))
  $span = $Size * (1.0 - (2.0 * $Inset))
  $x = $Size * $Inset
  $y = $Size * $Inset

  $stemWidth = $span * 0.20
  $barHeight = $span * 0.17
  $topWidth = $span * 0.62
  $midWidth = $span * 0.48

  $graphics.FillRectangle($amber, $x, $y, $stemWidth, $span)
  $graphics.FillRectangle($amber, $x, $y, $topWidth, $barHeight)
  $graphics.FillRectangle(
    $amber,
    $x,
    $y + ($span * 0.36),
    $midWidth,
    $barHeight
  )

  $bitmap.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
  $amber.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}

New-FactronicsIcon -Size 192 -Path (Join-Path $OutputDir 'icon-192.png') -Inset 0.20
New-FactronicsIcon -Size 512 -Path (Join-Path $OutputDir 'icon-512.png') -Inset 0.20
New-FactronicsIcon -Size 512 -Path (Join-Path $OutputDir 'icon-maskable-512.png') -Inset 0.28
New-FactronicsIcon -Size 180 -Path (Join-Path $OutputDir 'apple-touch-icon.png') -Inset 0.20

Write-Output "Iconos generados en $OutputDir"
