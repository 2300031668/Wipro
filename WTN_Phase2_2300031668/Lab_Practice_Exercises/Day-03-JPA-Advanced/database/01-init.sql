CREATE DATABASE IF NOT EXISTS studentdb;
CREATE DATABASE IF NOT EXISTS student_service_db;
CREATE DATABASE IF NOT EXISTS course_service_db;
CREATE DATABASE IF NOT EXISTS marks_service_db;
CREATE USER IF NOT EXISTS 'wtn'@'%' IDENTIFIED BY 'wtn-local-password';
GRANT ALL PRIVILEGES ON studentdb.* TO 'wtn'@'%';
GRANT ALL PRIVILEGES ON student_service_db.* TO 'wtn'@'%';
GRANT ALL PRIVILEGES ON course_service_db.* TO 'wtn'@'%';
GRANT ALL PRIVILEGES ON marks_service_db.* TO 'wtn'@'%';
FLUSH PRIVILEGES;

USE student_service_db;
CREATE TABLE IF NOT EXISTS students (
 student_id BIGINT AUTO_INCREMENT PRIMARY KEY,
 student_name VARCHAR(255) NOT NULL, department VARCHAR(255) NOT NULL,
 email VARCHAR(255) NOT NULL UNIQUE, marks INT NOT NULL CHECK (marks BETWEEN 0 AND 100)
);
USE course_service_db;
CREATE TABLE IF NOT EXISTS courses (
 course_id BIGINT AUTO_INCREMENT PRIMARY KEY, course_name VARCHAR(255) NOT NULL,
 code VARCHAR(255) NOT NULL UNIQUE, credits INT NOT NULL CHECK (credits BETWEEN 1 AND 10)
);
USE marks_service_db;
CREATE TABLE IF NOT EXISTS marks (
 mark_id BIGINT AUTO_INCREMENT PRIMARY KEY, student_id BIGINT NOT NULL,
 course_id BIGINT NOT NULL, score INT NOT NULL CHECK (score BETWEEN 0 AND 100)
);
CREATE TABLE IF NOT EXISTS registration_notifications (
 student_id BIGINT PRIMARY KEY, message VARCHAR(255)
);

USE studentdb;
CREATE TABLE IF NOT EXISTS department (id BIGINT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255) NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS address (id BIGINT AUTO_INCREMENT PRIMARY KEY, street VARCHAR(255),city VARCHAR(255),postal_code VARCHAR(255));
CREATE TABLE IF NOT EXISTS course (course_id BIGINT AUTO_INCREMENT PRIMARY KEY,course_name VARCHAR(255),code VARCHAR(255));
CREATE TABLE IF NOT EXISTS students (
 student_id BIGINT AUTO_INCREMENT PRIMARY KEY, student_name VARCHAR(255),department VARCHAR(255),
 email VARCHAR(255) NOT NULL UNIQUE,marks INT CHECK (marks BETWEEN 0 AND 100),
 address_id BIGINT UNIQUE,department_record_id BIGINT,
 FOREIGN KEY (address_id) REFERENCES address(id),FOREIGN KEY(department_record_id) REFERENCES department(id)
);
CREATE TABLE IF NOT EXISTS student_courses (
 student_id BIGINT NOT NULL,course_id BIGINT NOT NULL,PRIMARY KEY(student_id,course_id),
 FOREIGN KEY(student_id) REFERENCES students(student_id),FOREIGN KEY(course_id) REFERENCES course(course_id)
);
CREATE TABLE IF NOT EXISTS mark (
 mark_id BIGINT AUTO_INCREMENT PRIMARY KEY,student_student_id BIGINT NOT NULL,course_course_id BIGINT NOT NULL,score INT CHECK(score BETWEEN 0 AND 100),
 FOREIGN KEY(student_student_id) REFERENCES students(student_id),FOREIGN KEY(course_course_id) REFERENCES course(course_id)
);
