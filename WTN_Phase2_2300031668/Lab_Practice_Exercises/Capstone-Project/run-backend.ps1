# Java 17+, Maven and Docker Desktop required.
Set-Location $PSScriptRoot
$secretBytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($secretBytes)
$rng.Dispose()
$env:JWT_SECRET = [Convert]::ToBase64String($secretBytes)
function Read-LabPassword($prompt) {
  $secure = Read-Host $prompt -AsSecureString
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}
$env:ADMIN_PASSWORD = Read-LabPassword "Choose a local admin password"
$env:FACULTY_PASSWORD = Read-LabPassword "Choose a local faculty password"
$env:STUDENT_PASSWORD = Read-LabPassword "Choose a local student password"
if (!$env:ADMIN_PASSWORD -or !$env:FACULTY_PASSWORD -or !$env:STUDENT_PASSWORD) { throw "Passwords must not be empty" }
docker compose up -d --wait
if ($LASTEXITCODE -ne 0) { throw "Infrastructure failed to start" }
Set-Location ./backend
mvn package -DskipTests
if ($LASTEXITCODE -ne 0) { throw "Build failed" }
Start-Process java -ArgumentList "-jar", ("eureka-server/target/eureka-server-1.0.0.jar")
Start-Sleep -Seconds 8
Start-Process java -ArgumentList "-jar", ("course-service/target/course-service-1.0.0.jar")
Start-Sleep -Seconds 8
Start-Process java -ArgumentList "-jar", ("marks-service/target/marks-service-1.0.0.jar")
Start-Sleep -Seconds 8
Start-Process java -ArgumentList "-jar", ("student-service/target/student-service-1.0.0.jar")
Start-Sleep -Seconds 8
Start-Process java -ArgumentList "-jar", ("api-gateway/target/api-gateway-1.0.0.jar")
Start-Sleep -Seconds 8