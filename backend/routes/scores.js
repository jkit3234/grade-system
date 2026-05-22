// scores.js - 성적 CRUD API 및 등급 계산

const express = require('express');
const router = express.Router();      // 라우터 객체 생성
const db = require('../config/db');   // DB 연결 가져오기

// 등급 계산 함수
function getGrade(average) {
    if (average >= 90) return 'A';   // 90점 이상 A
    if (average >= 80) return 'B';   // 80점 이상 B
    if (average >= 70) return 'C';   // 70점 이상 C
    if (average >= 60) return 'D';   // 60점 이상 D
    return 'F';                       // 60점 미만 F
}

// [GET] 전체 성적 조회 (학생 이름 + 평균 + 등급 포함)
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT 
                s.id,
                s.name,
                s.student_number,
                sc.korean,
                sc.math,
                sc.english,
                ROUND((sc.korean + sc.math + sc.english) / 3, 2) AS average
            FROM students s
            JOIN scores sc ON s.id = sc.student_id
        `);
        // 등급 계산해서 추가
        const result = rows.map(row => ({
            ...row,
            grade: getGrade(row.average)
        }));
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// [POST] 성적 등록
router.post('/', async (req, res) => {
    const { student_id, korean, math, english } = req.body;  // 요청에서 데이터 추출
    try {
        const [result] = await db.query(
            'INSERT INTO scores (student_id, korean, math, english) VALUES (?, ?, ?, ?)',
            [student_id, korean, math, english]
        );
        res.json({ id: result.insertId, student_id, korean, math, english });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// [PUT] 성적 수정
router.put('/:id', async (req, res) => {
    const { id } = req.params;                               // URL에서 id 추출
    const { korean, math, english } = req.body;              // 수정할 점수 추출
    try {
        await db.query(
            'UPDATE scores SET korean=?, math=?, english=? WHERE id=?',
            [korean, math, english, id]
        );
        res.json({ message: '성적 수정 완료' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// [DELETE] 성적 삭제
router.delete('/:id', async (req, res) => {
    const { id } = req.params;  // URL에서 id 추출
    try {
        await db.query('DELETE FROM scores WHERE id = ?', [id]);
        res.json({ message: '성적 삭제 완료' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;  // 라우터 내보내기