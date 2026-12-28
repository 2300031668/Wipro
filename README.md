# WTN Phase 2 · Java Full Stack

**Roll number 2300031668** · Capstone 09 · Learning Management System

[Capstone project](WTN_Phase2_2300031668/Capstone_Project/) · [Lab practice exercises](WTN_Phase2_2300031668/Lab_Practice_Exercises/) · [Evaluator walkthrough](WTN_Phase2_2300031668/Capstone_Project/docs/EVALUATION.md)

## Run Orbit LMS

1. Select **Code → Download ZIP** on GitHub and extract the repository.
2. Open **WTN_Phase2_2300031668 → Capstone_Project**. Use Java 17 or newer.
3. Double-click **Start.bat** on Windows or run `sh start.sh` on macOS or Linux. The command `java -jar OrbitLMS.jar` works on all three platforms.
4. Open [the local application](http://127.0.0.1:8080). Select **Student**, **Instructor** or **Admin** under **Local practice accounts**. Keep the terminal open. Press Ctrl+C when finished.

No external database or frontend build is needed for the local evaluation.

## What to evaluate

Start as the demo student. Finish the second Java lesson, submit [Practice.java](WTN_Phase2_2300031668/Capstone_Project/samples/Practice.java) and pass the quiz. Progress should reach 75%. Switch to the instructor and award a passing grade. Switch back to the student to verify 100% completion, issue the certificate and check its credential ID.

| Area | Repository link |
| --- | --- |
| Nine functional modules, demo logins and test commands | [Project README](WTN_Phase2_2300031668/Capstone_Project/README.md) |
| Student, instructor and administrator screens | [Frontend](WTN_Phase2_2300031668/Capstone_Project/Frontend/) |
| Seven Java microservices, gateway and launcher | [Backend](WTN_Phase2_2300031668/Capstone_Project/Backend/) |
| Service ports, data ownership and API routes | [Architecture](WTN_Phase2_2300031668/Capstone_Project/ARCHITECTURE.md) |
| Video, lesson notes and example submission | [Sample material](WTN_Phase2_2300031668/Capstone_Project/samples/) |
| Integration checks, role views and optional browser tests | [Tests](WTN_Phase2_2300031668/Capstone_Project/tests/) |
| Optional Docker hosting | [Deployment guide](WTN_Phase2_2300031668/Capstone_Project/docs/DEPLOYMENT.md) |

The local launcher starts seven JVM processes. The optional hosted profile runs the seven HTTP services in one JVM. Use fictional data for evaluation.
