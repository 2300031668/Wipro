# -Demo runs against in-memory H2; without -Demo use MySQL in Docker.
param([switch]$Demo)
Set-Location $PSScriptRoot
if ($Demo) { mvn spring-boot:run "-Dspring-boot.run.profiles=demo" }
else {
  docker compose up -d --wait mysql
  if ($LASTEXITCODE -ne 0) { throw "MySQL startup failed" }
  mvn spring-boot:run
}
