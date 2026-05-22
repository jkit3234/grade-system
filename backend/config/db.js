// db.js - MySQL 데이터베이스 연결 설정

const mysql = require('mysql2');  // MySQL 드라이버

// DB 연결 정보 설정
const connection = mysql.createPool({
    host: 'db',           // Docker Compose에서 DB 컨테이너 이름
    user: 'root',         // MySQL 사용자
    password: '1234',     // MySQL 비밀번호
    database: 'gradedb',  // 사용할 데이터베이스 이름
    waitForConnections: true,  // 연결 대기 허용
    connectionLimit: 10,       // 최대 연결 수
});

module.exports = connection.promise();  // 비동기 처리를 위해 promise 형태로 내보내기