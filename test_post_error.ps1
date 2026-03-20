# Test 1: Missing name
$body1 = @{
    description = "Test description"
    logo = "./assets/images/test.svg"
    isActive = $true
} | ConvertTo-Json

try {
    $response1 = Invoke-RestMethod -Uri "http://localhost:3000/extensions" -Method Post -Body $body1 -ContentType "application/json"
    Write-Host "Test 1 Response: $($response1 | ConvertTo-Json -Depth 10)"
} catch {
    Write-Host "Test 1 Error: $($_.Exception.Message)"
    Write-Host "Status Code: $($_.Exception.Response.StatusCode.value__)"
    Write-Host "Status Description: $($_.Exception.Response.StatusDescription)"
}

# Test 2: Empty body
try {
    $response2 = Invoke-RestMethod -Uri "http://localhost:3000/extensions" -Method Post -Body "{}" -ContentType "application/json"
    Write-Host "Test 2 Response: $($response2 | ConvertTo-Json -Depth 10)"
} catch {
    Write-Host "Test 2 Error: $($_.Exception.Message)"
    Write-Host "Status Code: $($_.Exception.Response.StatusCode.value__)"
    Write-Host "Status Description: $($_.Exception.Response.StatusDescription)"
}