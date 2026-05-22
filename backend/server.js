// server.js - 백엔드 서버 진입점

const express = require('express');        // 웹 서버 프레임워크
const cors = require('cors');              // 프론트엔드와 통신 허용
const app = express();                     // express 앱 생성
const PORT = 3000;                         // 서버 포트 번호

// 라우터 가져오기
const studentsRouter = require('./routes/students');  // 학생 API
const scoresRouter = require('./routes/scores');      // 성적 API

// 미들웨어 설정
app.use(cors());                           // 모든 도메인에서 요청 허용
app.use(express.json());                   // JSON 형식 요청 파싱

// 라우터 연결
app.use('/api/students', studentsRouter);  // /api/students 경로로 학생 API 연결
app.use('/api/scores', scoresRouter);      // /api/scores 경로로 성적 API 연결

// 기본 라우트 - 서버 동작 확인용
app.get('/', (req, res) => {
    res.json({ message: '성적 관리 시스템 서버 동작 중!' });
});

// 서버 시작
app.listen(PORT, () => {
    console.log(`서버 실행 중: http://localhost:${PORT}`);
});