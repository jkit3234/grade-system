// students.js - 학생 정보 CRUD API

const express = require('express');
const router = express.Router();      // 라우터 객체 생성
const db = require('../config/db');   // DB 연결 가져오기

// [GET] 전체 학생 목록 조회
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM students');  // 전체 학생 조회
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });  // 에러 발생시 500 반환
    }
});

// [POST] 학생 등록
router.post('/', async (req, res) => {
    const { name, student_number } = req.body;  // 요청 body에서 이름, 학번 추출
    try {
        const [result] = await db.query(
            'INSERT INTO students (name, student_number) VALUES (?, ?)',
            [name, student_number]
        );
        res.json({ id: result.insertId, name, student_number });  // 등록된 학생 반환
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// [DELETE] 학생 삭제
router.delete('/:id', async (req, res) => {
    const { id } = req.params;  // URL에서 학생 id 추출
    try {
        await db.query('DELETE FROM students WHERE id = ?', [id]);
        res.json({ message: '학생 삭제 완료' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;  // 라우터 내보내기