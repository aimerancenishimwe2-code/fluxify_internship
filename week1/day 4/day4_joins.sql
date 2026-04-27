-- DAY 4: JOINS
USE student_management;

SELECT s.name, c.course_name
FROM Student s
INNER JOIN Enrollment e ON s.student_id = e.student_id
INNER JOIN Course c ON e.course_id = c.course_id;

SELECT s.name, e.course_id
FROM Student s
LEFT JOIN Enrollment e ON s.student_id = e.student_id;

SELECT s.name, c.course_name, i.name AS instructor
FROM Student s
JOIN Enrollment e ON s.student_id = e.student_id
JOIN Course c ON e.course_id = c.course_id
JOIN Instructor i ON c.instructor_id = i.instructor_id;
