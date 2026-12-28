# Architecture and verification

## Runtime

The same JAR runs the gateway and seven child processes. Orbit.java starts each with its own port and service class, sends the per-run private HTTP key through a control pipe and waits for each health response. A working-directory lock prevents duplicate servers writing the same files. On shutdown the launcher terminates its children. If the launcher disappears, the worker control pipe closes.

| Default port | Component | Responsibility |
| --- | --- | --- |
| 8080 | Orbit + Gateway | Startup, web UI, session and role checks, HTTP routing, binary transfer |
| 8081 | AuthService | Salted PBKDF2 password records, login and in-memory expiring sessions |
| 8082 | UserService | Identity, profile, role and account suspension |
| 8083 | CourseService | Course ownership, visibility, ratings and reviews |
| 8084 | EnrollmentService | Enrollment uniqueness, completed lesson IDs and computed progress |
| 8085 | ContentService | Lesson records and course-scoped attachment metadata |
| 8086 | AssessmentService | Assignments, quizzes, answer keys, student results, teacher grades |
| 8087 | CertificateService | Eligibility check, immutable award record and lookup by credential ID |

The frontend in Frontend/ uses HTML, CSS, inline SVG and browser JavaScript. It uses hash navigation and same-origin fetch. Gateway.java reads the HTTP-only session cookie and asks AuthService and UserService for identity and active status. CourseService establishes ownership. For student actions Gateway verifies publication and enrollment. Roles and manager flags are derived on the server. The browser never receives quiz answer keys.

## Data model

Each worker owns one local snapshot named after the service in data/. Core.java implements synchronized operations within a service, UTF-8 URL-encoded rows and replacement of a temporary snapshot by atomic move. IDs link records across service boundaries. The gateway streams uploaded bytes to generated file IDs and ContentService records the metadata. Enrollment and certificate calculations use service HTTP calls.

| Entity | Key | Main fields |
| --- | --- | --- |
| Login | normalized email | uid, salt, hash |
| User | uid | name, email, role, active |
| Course | cid | owner, title, description, category, state |
| Enrollment | cid + uid | date, completed lesson IDs |
| Lesson | lesson ID | cid, title, body, file |
| Attachment | file ID | cid, uid, purpose, type, filename |
| Task or quiz | item ID | cid, title, prompt or numbered questions and answer keys |
| Result | item + uid | cid, mode, answer/file, attempt, score, feedback |
| Review | cid + uid | stars, comment, date |
| Award | credential ID | uid, cid, frozen name, title, issue date |

## Browser API

Use POST /api/{action} with X-Orbit set to 1 and URL-encoded fields unless indicated. Responses are JSON. Numeric values and booleans are represented as strings. The login response sets the Orbit cookie. A rejected request usually returns HTTP 400 with an error field. Service failures use 503.

| Actions | Fields and behavior |
| --- | --- |
| register, login, logout | email and password for login, plus name and role for registration. Logout needs no fields |
| home, rename, toggle | Role-filtered dashboard, display name change via name, admin suspension toggle via target user ID |
| save | title, category, description, state and optional existing cid |
| enroll, detail | cid. Detail returns lessons, assessments and authorized results |
| upload | POST raw bytes with cid and filename in the query. Returns an ID for the file field |
| add, finish | cid plus title and body or file for add. Finish uses cid and lesson ID in lesson |
| addTask | cid, title, body |
| addQuiz | cid, title, count and indexed q0, a0, b0, c0, key0 etc. Keys are zero-based |
| submit, attempt | cid and item. Submit uses answer or file. Attempt uses choice0, choice1 etc. |
| grade | cid, result ID in result, score, optional feedback |
| review | cid, stars, comment |
| issue, verify | Issue requires cid. Public verification takes code and returns only the certificate details |
| GET /file | cid and file query parameters. Authorized binary download with single explicit-start byte ranges |

## Certificate flow

1. The browser requests issuance with the course ID. The gateway supplies verified student identity and the course title.
2. CertificateService returns the existing award for this learner and course if available. Otherwise it requests current progress.
3. EnrollmentService loads the enrollment, counts lessons from ContentService and obtains activity definitions and passed results from AssessmentService. It counts distinct marked lessons and passing results.
4. CertificateService rejects incomplete work. At 100% it stores a UUID credential and returns the award. Verification looks up the saved record even if the course is archived later.

## Test commands

Run `python tests/hosted.py` for the compact JVM profile on port 8730 and its seven private listeners. This suite uses a temporary evaluator key and checks unauthorized requests. All tests use separate temporary data except the JavaScript view test, which uses fixtures. Keep ports 8710–8717 and 8550–8557 free.

- `python tests/integration.py` uses Python 3.10+ standard library and Java. It starts the packaged application, checks 73 HTTP responses and restarts the server. Coverage includes access restrictions, admin-only actions, registration, duplicate enrollment, actual MP4 byte ranges, downloads, private submissions, quiz secrecy, retries, grades, awards, archival and persisted data.
- `node tests/views.cjs` uses Node 18+ and no npm dependencies. It runs view builders with test fixtures, checks role-specific output, escaping and certificate visibility. It does not simulate a browser.
- `python tests/browser.py` is the optional Chromium workflow. Install Playwright with `python -m pip install playwright` and `python -m playwright install chromium` first. It exercises desktop and phone-sized views and print generation. This script was prepared but could not be completed in the build environment. Run it on the target machine before demonstrating.

The packaged JAR was exercised on Linux with OpenJDK 21 targeting Java 17 class files. The HTTP and view checks passed. Windows launch, actual browser playback, layout and print results still need verification on the target device.

## Deployment boundaries

The default local profile is a single-machine teaching application. Demo credentials are public. Do not expose the ports to a network or use real student records. Local snapshots and uploaded files are readable to users with filesystem access. Extension restrictions do not scan attachments for malicious content. Only open files you trust. Unattached uploads may remain on disk. A multi-service write such as registration does not have a distributed transaction. Course progress queries are intended for small classes.

For a hosted deployment, remove seeded credentials, add managed identity and instructor approval, TLS, request limits, audit logs, file scanning and private object storage. Use transactional service databases, migration scripts, retries with idempotency and an explicit course-version policy. Load-test the dashboard and batch progress queries before serving large rosters.
