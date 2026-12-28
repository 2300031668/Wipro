# Evaluator walkthrough

[Return to README](../README.md) · [Source and API map](../ARCHITECTURE.md)

## A. Verify completion and certificate eligibility

Start from a fresh local run. The sample Java course has two lessons, an assignment and a quiz. Each contributes one quarter of the final progress.

| Action | Expected result |
| --- | --- |
| Open **Student → My courses → Java Programming** | One lesson is complete, 25% |
| Expand **Types and methods** and select **Mark complete** | Two activities complete, 50% |
| Under **Assessments**, attach [Practice.java](../samples/Practice.java) and select **Submit assignment** | Awaiting review, still 50% |
| Submit the quiz with **int** selected | Quiz passes, 75%. Certificate is unavailable |
| As **Instructor**, open **To grade → Review**, enter 90 and select **Send grade** | Result displayed with feedback |
| Return to Student, refresh and open the course | Four activities complete, 100%. **Get certificate** appears |
| Issue the certificate twice by revisiting it through **Certificates** | The credential ID stays the same |
| Sign out and verify the copied ID | Name, course and issue date match the award |
| Enter an unknown ID | Verification fails |

For a retry test, give the first submission 59 instead of 90. Verify that progress stays at 75%, submit a corrected answer and assign at least 60. A grade of exactly 60 passes.

## B. Create and deliver a new course

1. Create an instructor account using a fictitious email and an 8–128 character password. Use **New course**, enter a title, category and description, and save as **Draft**.
2. Add two lessons. Attach [Java-Methods.mp4](../samples/Java-Methods.mp4) to one and [Java-Method-Notes.txt](../samples/Java-Method-Notes.txt) to the other. The short video is silent.
3. Under **Assessments**, add an assignment asking for a square method and a quiz with three distinct options per question. Select one correct answer per question.
4. Create a separate student account. Confirm that the draft is absent from **Catalog**. Return to the instructor and change **Edit course → Visibility** to **Published**.
5. Refresh the student catalog, search for the title, and enroll. Check video playback, file download and progress. The same student should have only one enrollment.
6. Post a review, then edit its rating. The course should retain a single review for this student. Inspect the course as the instructor under **Learners**.
7. Archive the course. Confirm that it disappears from the student catalog. Restore **Published** to allow access again.

## C. Check role boundaries

- Registering a new account offers Student or Instructor. Administrator is a seeded role.
- A different instructor should have no management controls for the new course.
- Students should see only their own submissions. The course owner and administrator can grade them.
- As Admin, suspend a newly registered test student under **Users**. Check that the next request is rejected. Reactivate the account and sign in again.

## D. Repeat the demonstration

Stop the local application, relaunch from the same directory and verify the course, grade and certificate. For a completely fresh run, stop the application and move the data directory to a backup location. The next launch recreates sample records. Do not use the free hosted instance for restart persistence checks.
