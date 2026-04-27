-- DAY 5: ADVANCED
USE student_management;

SELECT course_id, COUNT(student_id) AS total_students
FROM Enrollment
GROUP BY course_id;

SELECT course_id, COUNT(student_id) AS total
FROM Enrollment
GROUP BY course_id
HAVING total > 1;

SELECT name
FROM Student
WHERE student_id IN (
    SELECT student_id
    FROM Enrollment
    WHERE grade = 'A'
);

START TRANSACTION;
UPDATE Student SET name = 'Alice Updated' WHERE student_id = 1;
COMMIT;

CREATE INDEX idx_student_name ON Student(name);

EXPLAIN SELECT * FROM Student WHERE name = 'Alice';

CREATE VIEW student_courses AS
SELECT s.name, c.course_name
FROM Student s
JOIN Enrollment e ON s.student_id = e.student_id
JOIN Course c ON e.course_id = c.course_id;
