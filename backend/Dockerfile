# Dockerfile - 백엔드 이미지 만드는 설명서

# Node.js 18 버전 기반 이미지 사용 (alpine은 가벼운 버전)
FROM node:18-alpine

# 컨테이너 안에서 작업할 폴더 설정
WORKDIR /app

# package.json 먼저 복사 (의존성 설치를 위해)
COPY package*.json ./

# 패키지 설치
RUN npm install

# 나머지 소스코드 전부 복사
COPY . .

# 3000번 포트 열기
EXPOSE 3000

# 컨테이너 시작시 서버 실행
CMD ["node", "server.js"]