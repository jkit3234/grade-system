# 🎓 학생 성적 관리 시스템

학생 등록 및 과목별 점수 관리, 평균과 등급을 산출하는 웹 기반 관리 시스템

## 기술 스택

| 구분 | 기술 |
|------|------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| Database | MySQL 8.0 |
| Infrastructure | Docker, Docker Compose |

## 시스템 구조
Client (Browser)
↕ HTTP 요청
Frontend Container (nginx:80)
↕ fetch() API
Backend Container (Node.js:3000)
↕ SQL 쿼리
Database Container (MySQL:3306)

## 핵심 기능

- 학생 등록 / 조회 / 삭제
- 과목별 성적 입력 (국어, 수학, 영어)
- 평균 자동 계산
- 등급 자동 산출 (A~F)

## 등급 기준

| 등급 | 점수 |
|------|------|
| A | 90점 이상 |
| B | 80점 이상 |
| C | 70점 이상 |
| D | 60점 이상 |
| F | 60점 미만 |

## 실행 방법

```bash
# 컨테이너 빌드 및 실행
docker compose up --build

# 브라우저에서 접속
http://localhost
```

## 트러블슈팅

| 문제 | 원인 | 해결 |
|------|------|------|
| Docker-Ubuntu WSL 연동 오류 | systemd=true 충돌 | /etc/wsl.conf에서 systemd=false로 변경 |
| 한글 깨짐 | MySQL 문자셋 미설정 | utf8mb4 설정 추가 |
| Dockerfile 빌드 오류 | 주석을 명령어 뒤에 작성 | 주석을 별도 줄로 분리 |