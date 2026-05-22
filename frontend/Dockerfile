# Dockerfile - 프론트엔드 이미지 만드는 설명서

# nginx 웹서버 이미지 사용 (정적 파일 서빙용)
FROM nginx:alpine

# 현재 폴더 파일을 nginx 웹서버 폴더에 복사
COPY . /usr/share/nginx/html

# 80번 포트 열기 (웹 기본 포트)
EXPOSE 80