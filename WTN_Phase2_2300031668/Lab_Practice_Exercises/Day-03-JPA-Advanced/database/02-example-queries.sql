-- Run AFTER registering students. Expected rows depend on database contents.
USE studentdb;
SELECT * FROM students ORDER BY student_name ASC;
SELECT student_id,student_name,marks FROM students WHERE marks > 75 ORDER BY marks DESC;
SELECT * FROM students WHERE department='CSE' LIMIT 5 OFFSET 0;
SELECT department,COUNT(*) AS student_count,ROUND(AVG(marks),2) AS average_marks
FROM students GROUP BY department;
SELECT s.student_name,a.city FROM students s LEFT JOIN address a ON a.id=s.address_id;
SELECT s.student_name,c.course_name FROM students s JOIN student_courses sc ON sc.student_id=s.student_id JOIN course c ON c.course_id=sc.course_id;
USE student_service_db;
SELECT * FROM students;
USE course_service_db;
SELECT * FROM courses;
USE marks_service_db;
SELECT * FROM marks;
SELECT * FROM registration_notifications;
