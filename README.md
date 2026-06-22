# HttpServer_Train

Node.js **내장 `http` 모듈**만으로 REST API 서버와 간단한 프론트엔드를 구현한 학습 프로젝트입니다.  
Express 없이 HTTP 메서드·URL·세션·쿠키를 직접 처리합니다.

## 주요 기능

- **REST API**: 사용자(`/user`, `/users`) 및 게시글(`/post`, `/posts`) CRUD
- **세션 로그인**: 쿠키 기반 세션 (5분 만료, HttpOnly)
- **정적 HTML 제공**: 메인, About, Login 페이지
- **프론트 연동**: `restFront.js`에서 fetch로 API 호출

## 기술 스택

| 구분 | 기술 |
|------|------|
| Runtime | Node.js |
| HTTP | 내장 `http`, `fs`, `path` 모듈 |
| Frontend | HTML + CSS + Vanilla JavaScript |

## 프로젝트 구조

```
HttpServer_Train/
├── restServer.js     # HTTP 서버 (포트 8082)
├── restFront.html    # 메인 UI
├── restFront.js      # 클라이언트 API 호출
├── restFront.css     # 스타일
├── login.html        # 로그인 페이지
└── about.html        # About 페이지
```

## 실행 방법

```bash
node restServer.js
```

- 서버: [http://localhost:8082](http://localhost:8082)
- 콘솔: `8082 Port Server Waiting`

`restFront.html`을 브라우저에서 열거나, 서버의 `/` 경로로 접속합니다.

## API 엔드포인트

| Method | URL | 설명 |
|--------|-----|------|
| GET | `/` | restFront.html |
| GET | `/about` | about.html |
| GET | `/login` | login.html |
| GET | `/login?name=이름` | 세션 생성 (Set-Cookie) |
| GET | `/session` | 현재 세션 사용자 조회 |
| GET | `/users` | 전체 사용자 JSON |
| GET | `/posts` | 전체 게시글 JSON |
| POST | `/user` | 사용자 등록 `{ "name": "..." }` |
| POST | `/post` | 게시글 등록 `{ "title", "content" }` |
| PUT | `/user/:id` | 사용자 수정 |
| DELETE | `/user/:id` | 사용자 삭제 |
| DELETE | `/post/:id` | 게시글 삭제 |

## 데이터 저장

- 사용자·게시글·세션은 **메모리 객체**에 저장됩니다.
- 서버 재시작 시 데이터가 초기화됩니다.

## 학습 포인트

- HTTP 요청/응답 직접 처리 (`req.method`, `req.url`, `req.on('data')`)
- Cookie 파싱 및 `Set-Cookie` 헤더
- RESTful URL 설계 (GET/POST/PUT/DELETE)
