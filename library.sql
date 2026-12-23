
-- =========================================
-- 1. CREATE DATABASE
-- =========================================

CREATE DATABASE library_db;


-- =========================================
-- 2. CREATE AUTHORS TABLE
-- =========================================

CREATE TABLE authors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);


-- =========================================
-- 3. CREATE BOOKS TABLE
-- =========================================

CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    year INT,
    author_id INT,

    FOREIGN KEY (author_id)
    REFERENCES authors(id)
);


-- =========================================
-- 4. INSERT 3 AUTHORS
-- =========================================

INSERT INTO authors (name)
VALUES
    ('George Orwell'),
    ('J.K. Rowling'),
    ('Robert Martin');


-- =========================================
-- 5. INSERT 6 BOOKS
-- Robert Martin intentionally has no books
-- =========================================

INSERT INTO books (title, year, author_id)
VALUES
    ('Animal Farm', 1945, 1),
    ('1984', 1949, 1),
    ('Harry Potter', 1997, 2),
    ('The Chamber of Secrets', 1998, 2),
    ('The Prisoner of Azkaban', 1999, 2),
    ('The Goblet of Fire', 2000, 2);


-- =========================================
-- 6. WHERE
-- Find books published after 1990
-- =========================================

SELECT *
FROM books
WHERE year > 1990;


-- =========================================
-- 7. LIKE
-- Find books containing "The" in title
-- =========================================

SELECT *
FROM books
WHERE title LIKE '%The%';


-- =========================================
-- 8. ORDER BY
-- Order books by year (newest first)
-- =========================================

SELECT *
FROM books
ORDER BY year DESC;


-- =========================================
-- 9. INNER JOIN
-- Display books with their authors
-- =========================================

SELECT
    books.title,
    books.year,
    authors.name AS author_name
FROM books
INNER JOIN authors
ON books.author_id = authors.id;


-- =========================================
-- 10. REPORT: NUMBER OF BOOKS PER AUTHOR
-- LEFT JOIN + GROUP BY
-- =========================================

SELECT
    authors.name AS author_name,
    COUNT(books.id) AS number_of_books
FROM authors
LEFT JOIN books
ON authors.id = books.author_id
GROUP BY authors.id, authors.name
ORDER BY authors.id;
