$body = @{
    name = "TestExtension"
    description = "Test description"
    logo = "./assets/images/test.svg"
    isActive = $true
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/extensions" -Method Post -Body $body -ContentType "application/json"
Write-Host "Response: $($response | ConvertTo-Json -Depth 10)"