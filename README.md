
# FastAPI + React ChatApp 예제

## 개요
이 프로젝트는 FastAPI(백엔드)와 React(프론트엔드)를 사용하여 REST API와 WebSocket을 모두 테스트할 수 있는 실습용 채팅 예제입니다. 실시간 메시지 송수신(WebSocket)과 API 기반 메시지 송수신(REST)을 모두 경험할 수 있습니다.

## 폴더 구조

```
FastAPISample/
├── backend/   # FastAPI 서버
│   ├── backend.py
│   ├── requirements.txt
│   ├── pyproject.toml
│   ├── test_ws.py      # WebSocket 테스트 코드
│   └── ...
└── frontend/  # React 클라이언트
    ├── src/
    │   ├── ChatApp.jsx
    │   └── index.js
    └── ...
```

## 설치 및 실행 방법

### 1. 백엔드 (FastAPI)
1. Python 3.8+ 설치
2. 의존성 설치 (uv 사용)
   ```bash
   cd backend
   uv sync
   # 또는
   pip install -r requirements.txt
   
   # 가상환경 활성화/비활성화
   .venv\Scripts\Activate.ps1
   deactivate
   ```
3. 서버 실행
   ```bash
   uv run python backend.py
   # 또는
   uvicorn backend:app --reload --host 0.0.0.0 --port 8000
   ```
4. 서버 상태 확인
   - http://localhost:8000/health 접속 시 `{"status": "ok"}` 응답 확인

### 2. 프론트엔드 (React) < 새로운 터미널을 열고 시작
1. Node.js 16+ 설치
2. 의존성 설치
   ```bash
   cd frontend
   npm install
   ```
3. 실행
   ```bash
   npm start
   ```
   - 기본 포트: 3000

## 동작 Flow

1. **사용자ID 입력 → WebSocket 연결**
    - 프론트엔드에서 사용자ID 입력 후 "WebSocket 연결" 클릭
    - ws://localhost:8000/ws/chat?user_id=... 로 WebSocket 연결
    - 연결 성공 시 "Connected" 메시지 표시

2. **메시지 입력 → WS 전송**
    - 입력창에 메시지 작성 후 "WS 전송" 클릭
    - WebSocket을 통해 메시지 전송
    - 백엔드에서 메시지 수신 후, `[WS] ...` 응답 반환
    - 프론트엔드 채팅창에 표시

3. **메시지 입력 → API 전송**
    - 입력창에 메시지 작성 후 "API 전송" 클릭
    - REST API(POST /chat)로 메시지 전송
    - 백엔드에서 메시지 수신 후, `[API] ...` 응답 반환
    - 프론트엔드 채팅창에 표시

## 주요 소스 설명

### backend/backend.py
- FastAPI 기반 REST 및 WebSocket 서버
- CORS 설정: React 개발 서버(`localhost:3000`) 허용
- `/chat` : REST API, POST 방식, 메시지 응답
- `/ws/chat` : WebSocket, 쿼리 파라미터로 user_id 사용, 세션별 연결 및 메시지 송수신
- `/health` : 서버 상태 확인용 엔드포인트
- ConnectionManager: WebSocket 세션 관리 (연결/해제/메시지 전송)


### frontend/src/ChatApp.jsx (JSX 설명)
- React 함수형 컴포넌트로, JSX(JavaScript XML) 문법을 사용하여 UI를 선언적으로 작성합니다.
- 주요 구조:
   - **상태 관리**: useState, useRef로 사용자ID, 연결상태, 메시지, 채팅로그, WebSocket 인스턴스 관리
   - **핸들러 함수**: WebSocket 연결/해제, 메시지 전송(WS, API), 입력값 변경 등 이벤트 처리
   - **JSX 반환**: HTML과 유사한 문법으로 UI 구조를 선언(입력창, 버튼, 채팅창 등)
   - **스타일**: 인라인 스타일로 각 요소의 디자인을 직접 지정
- 주요 JSX/컴포넌트 예시:
   - `<input ... />` : 사용자ID, 메시지 입력
   - `<button ...>WS 전송</button>` : WebSocket 메시지 전송
   - `<div>...</div>` : 채팅 메시지 목록, 상태 표시 등
- React의 JSX는 JavaScript 코드 내에서 HTML 태그처럼 UI를 기술할 수 있게 해주며, 동적 데이터 바인딩과 조건부 렌더링이 매우 쉽습니다.

### backend/test_ws.py
- WebSocket 연결 및 메시지 송수신 자동화 테스트 코드
- `pytest test_ws.py` 또는 `python test_ws.py`로 실행 가능


## 참고 및 문의
- FastAPI 공식문서: https://fastapi.tiangolo.com/
- React 공식문서: https://react.dev/
