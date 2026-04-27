-- DAY 3: CRUD
USE student_management;

INSERT INTO Student (name, email, date_of_birth) VALUES
('Alice', 'alice@gmail.com', '2002-05-10'),
('Bob', 'bob@gmail.com', '2001-08-15');

INSERT INTO Instructor (name, email, office) VALUES
('Dr. Smith', 'smith@gmail.com', 'Room 101'),
('Dr. John', 'john@gmail.com', 'Room 102');

INSERT INTO Course (course_name, credits, instructor_id) VALUES
('Database Systems', 3, 1),
('Web Development', 4, 2);

INSERT INTO Enrollment (student_id, course_id, enrollment_date, grade) VALUES
(1, 1, '2025-01-10', 'A'),
(1, 2, '2025-01-12', 'B'),
(2, 1, '2025-01-15', 'A');

SELECT * FROM Student;

UPDATE Student SET email = 'alice_new@gmail.com' WHERE student_id = 1;

DELETE FROM Enrollment WHERE enrollment_id = 3;

SELECT * FROM Student WHERE name LIKE 'A%';
SELECT * FROM Course ORDER BY credits DESC;
SELECT * FROM Student LIMIT 2;
