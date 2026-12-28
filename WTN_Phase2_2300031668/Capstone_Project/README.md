# Orbit LMS

[Submission overview](../../README.md) · [Lab practice](../Lab_Practice_Exercises/) · Roll number **2300031668**

**Java Full Stack · Capstone 09 · Learning Management System**

An instructor publishes a Java course with reading material, a video, a programming assignment and a quiz. Students enroll, submit code and see their progress change as work is graded. A certificate becomes available only when every activity is complete.

[Evaluator walkthrough](docs/EVALUATION.md) · [Architecture and API](ARCHITECTURE.md) · [Deployment guide](docs/DEPLOYMENT.md) · [Test suite](tests/)

## Run the project

Use Java 17 or newer and a modern browser. A full JDK 21 also lets you rebuild the source. No external database, JavaScript server or dependency downloads are required for the local demo.

1. On GitHub, choose **Code → Download ZIP**. Extract it and open `WTN_Phase2_2300031668/Capstone_Project`, which contains `OrbitLMS.jar`.
2. On Windows, double-click **Start.bat**. On macOS or Linux, run `sh start.sh`. The following commands work from a terminal on any of these platforms.

   ```sh
   java -version
   java -jar OrbitLMS.jar
   ```

3. Wait for **Orbit LMS is ready** and open [http://127.0.0.1:8080](http://127.0.0.1:8080). Keep the terminal open. Press Ctrl+C to stop.

If ports 8080–8087 are busy, run `java -jar OrbitLMS.jar 9000` and open [http://127.0.0.1:9000](http://127.0.0.1:9000). The launcher needs eight consecutive free ports.

## Five-minute evaluation

Select a role on the sign-in screen or enter its demo credentials. For simultaneous roles use separate browser profiles, or sign out between steps.

| Role | Demo email | Demo password | First action |
| --- | --- | --- | --- |
| Student | student@orbit.test | Orbit123! | Resume Java Programming |
| Instructor | instructor@orbit.test | Orbit123! | Review the submission under **To grade** |
| Admin | admin@orbit.test | Orbit123! | Inspect **Users** and **Progress** |

1. **Student** — The first lesson is complete on a fresh installation. Finish the second, submit [Practice.java](samples/Practice.java) and pass the quiz. Confirm that the course shows **75%** while the assignment awaits review.
2. **Instructor** — Open the submission, enter a grade of 90 and feedback, then select **Send grade**.
3. **Student** — Refresh and open the course. Verify **100%**, select **Get certificate**, and use **Print / Save PDF**. Copy the credential ID. Sign out and verify it with **Verify a certificate**.
4. **Admin** — Inspect the enrollment and completion record. The [full walkthrough](docs/EVALUATION.md) also covers creating a course, testing a failed assessment, and checking access controls.

The local demo uses fictional accounts. A hosted evaluation has an additional access prompt before these accounts are available. Use the credentials sent privately by the presenter.

## Requirements and source code

| # | Functional module | How to check | Java implementation |
| --- | --- | --- | --- |
| 1 | Student and instructor registration | Create an account and choose a role | [AuthService](Backend/AuthService.java), [UserService](Backend/UserService.java) |
| 2 | Course management | Create a draft, edit, publish and archive | [CourseService](Backend/CourseService.java) |
| 3 | Enrollment | Search the catalog and enroll once | [EnrollmentService](Backend/EnrollmentService.java) |
| 4 | Videos and documents | Upload a lesson, play the video and download notes | [ContentService](Backend/ContentService.java), [Gateway](Backend/Gateway.java) |
| 5 | Assignment submission | Submit text or a file and review the grade | [AssessmentService](Backend/AssessmentService.java) |
| 6 | Online quizzes | Answer questions and receive a server-calculated score | [AssessmentService](Backend/AssessmentService.java) |
| 7 | Progress tracking | Compare learner progress with the instructor roster | [EnrollmentService](Backend/EnrollmentService.java) |
| 8 | Certificate generation | Issue, print and verify a credential | [CertificateService](Backend/CertificateService.java) |
| 9 | Feedback and ratings | Submit or update a 1–5 star review | [CourseService](Backend/CourseService.java) |

## Architecture

The [launcher](Backend/Orbit.java) starts seven domain services in separate JVMs for the local evaluation. The [browser interface](Frontend/) calls one gateway. The gateway checks roles and course access before forwarding requests over private HTTP connections. Each service owns its local records.

```mermaid
flowchart TD
    Browser["Browser"] --> GW["Gateway · 8080"]
    GW --> Auth["AuthService · 8081"]
    Auth --> Users["UserService · 8082"]
    GW --> Users
    GW --> Courses["CourseService · 8083"]
    GW --> Certificates["CertificateService · 8087"]
    Certificates --> Enrollment["EnrollmentService · 8084"]
    GW --> Enrollment
    Enrollment --> Content["ContentService · 8085"]
    Enrollment --> Assessment["AssessmentService · 8086"]
    GW --> Content
    GW --> Assessment
```

The compact Docker profile uses one JVM with seven separate service listeners to reduce memory use. For a demonstration of process separation, run the local launcher.

## Build and test

Run `build.bat` on Windows or `sh build.sh` on macOS or Linux to regenerate the JAR from [Backend/](Backend/) and [Frontend/](Frontend/). Stop any running instance first.

| Command | Prerequisite | Coverage |
| --- | --- | --- |
| `python tests/integration.py` | Java and Python 3.10+ | 73 HTTP responses, authorization, file ranges, grading, certificates and restart |
| `python tests/hosted.py` | Java and Python 3.10+ | Compact profile, evaluator access and course workflow |
| `node tests/views.cjs` | Node.js 18+ | Role-specific views, text escaping and certificate controls |
| `python tests/browser.py` | Python, Playwright and Chromium | Optional interactive workflow and printable certificate |

Use `python3` if required by your system. Test data stays in temporary folders. See [test prerequisites and limits](ARCHITECTURE.md#test-commands).

## Storage and limitations

- The local launcher stores data in `data/`. Stop the app and rename that directory to start a fresh demo while retaining a backup. Never commit learner records or uploaded work.
- Lessons are marked complete by the student. Quizzes and assignments each require at least 60%. Failed assessments can be retried. The latest attempt and attempt count are retained.
- Each lesson or submission supports one attachment up to 100 MiB. Use small trusted examples. Existing activities are append-only and archived courses retain their records.
- This project is designed for evaluation with fictional data. The free hosting profile uses temporary storage. See [hosting limits](docs/DEPLOYMENT.md#storage-and-access).
