SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- init.sql - 데이터베이스 및 테이블 초기화

-- 데이터베이스 생성
CREATE DATABASE IF NOT EXISTS gradedb;
USE gradedb;

-- 학생 테이블 생성
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,  -- 자동 증가 고유 ID
    name VARCHAR(50) NOT NULL,          -- 학생 이름
    student_number VARCHAR(20) NOT NULL -- 학번
);

-- 성적 테이블 생성
CREATE TABLE IF NOT EXISTS scores (
    id INT AUTO_INCREMENT PRIMARY KEY,          -- 자동 증가 고유 ID
    student_id INT NOT NULL,                    -- 학생 ID (외래키)
    korean INT NOT NULL,                        -- 국어 점수
    math INT NOT NULL,                          -- 수학 점수
    english INT NOT NULL,                       -- 영어 점수
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
    -- 학생 삭제시 성적도 함께 삭제
);

-- 테스트용 샘플 데이터
INSERT INTO students (name, student_number) VALUES
    ('곽두팔', '20260001'),
    ('박철용', '20240002'),
    ('오상철', '20240003');

INSERT INTO scores (student_id, korean, math, english) VALUES
    (1, 85, 90, 78),
    (2, 92, 88, 95),
    (3, 70, 65, 80);