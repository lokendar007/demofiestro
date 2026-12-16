Add-Type -AssemblyName System.Drawing
$bmp = [System.Drawing.Bitmap]::FromFile("C:\Users\loken\.gemini\antigravity-ide\brain\a7f7c416-f2a3-4d52-b7ce-ed6813679c2d\.user_uploaded\media_1791280802744.png")

# Inspect vertical column x=550 from y=360 to 450
for ($y = 360; $y -le 450; $y += 5) {
    $c = $bmp.GetPixel(550, $y)
    Write-Output ("y=" + $y + " R=" + $c.R + " G=" + $c.G + " B=" + $c.B)
}

# Inspect left of Card 2 at y=260: x from 390 to 415
for ($x = 390; $x -le 415; $x++) {
    $c = $bmp.GetPixel($x, 260)
    Write-Output ("x=" + $x + " R=" + $c.R + " G=" + $c.G + " B=" + $c.B)
}

# Inspect left of Card 2 at y=400 (where the text is): x from 390 to 415
for ($x = 390; $x -le 415; $x++) {
    $c = $bmp.GetPixel($x, 400)
    Write-Output ("x(text)=" + $x + " R=" + $c.R + " G=" + $c.G + " B=" + $c.B)
}

$bmp.Dispose()
