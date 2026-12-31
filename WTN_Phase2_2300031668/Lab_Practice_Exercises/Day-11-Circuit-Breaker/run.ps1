# Requires Java 17+, Maven and Docker Desktop. Start only one exercise's services at a time.
 Set-Location $PSScriptRoot
 docker compose up -d --wait
 if ($LASTEXITCODE -ne 0) { throw "Infrastructure failed to start" }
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