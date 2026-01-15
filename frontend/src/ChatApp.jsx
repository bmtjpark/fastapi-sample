import React, { useState, useRef } from "react";


function ChatApp() {
  const [userId, setUserId] = useState("user1");
  const [wsConnected, setWsConnected] = useState(false);
  const [message, setMessage] = useState("안녕하세요^^");
  const [chatLog, setChatLog] = useState([]);
  const wsRef = useRef(null);

  const handleConnect = () => {
    if (!userId) return;
    const ws = new window.WebSocket(`ws://localhost:8000/ws/chat?user_id=${userId}`);
    ws.onopen = () => {
      setWsConnected(true);
      // 연결 시 채팅창에 system: Connected 메시지 출력하지 않음
    };
    ws.onmessage = (event) => {
      setChatLog((log) => [...log, { sender: "ws", text: event.data }]);
    };
    ws.onclose = () => {
      setWsConnected(false);
      setChatLog((log) => [...log, { sender: "system", text: "Disconnected" }]);
    };
    wsRef.current = ws;
  };

  const handleSendWS = () => {
    if (wsRef.current && wsConnected) {
      wsRef.current.send(message);
      setChatLog((log) => [...log, { sender: "me", text: message }]);
      // 메시지 입력창 내용 유지
    }
  };

  const handleSendAPI = async () => {
    if (!userId) return;
    setChatLog((log) => [...log, { sender: "me", text: message }]);
    // 메시지 입력창 내용 유지
    const res = await fetch("http://localhost:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, message })
    });
    const data = await res.json();
    setChatLog((log) => [...log, { sender: "api", text: data.response }]);
  };



  return (
    <div style={{
      maxWidth: 700,
      margin: "48px auto",
      padding: 36,
      border: "none",
      borderRadius: 18,
      fontSize: "14px",
      background: "linear-gradient(135deg, #e3f0ff 0%, #f8fbff 100%)",
      boxShadow: "0 4px 24px 0 #b6c7e6a0"
    }}>
      <h2 style={{
        fontSize: 24,
        margin: 0,
        marginBottom: 18,
        color: "#1976d2",
        letterSpacing: 1.2,
        fontWeight: 700,
        textAlign: "center"
      }}>ChatApp (FastAPI Demo)</h2>
      <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
        <input
          placeholder="User ID"
          value={userId}
          onChange={e => setUserId(e.target.value)}
          style={{
            flex: 1,
            padding: "8px 12px",
            border: "1.5px solid #b6c7e6",
            borderRadius: 7,
            fontSize: 14,
            background: "#fafdff"
          }}
        />
        <button
          onClick={handleConnect}
          disabled={!userId}
          style={{
            background: wsConnected
              ? "linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)"
              : "linear-gradient(90deg, #1976d2 0%, #64b5f6 100%)",
            color: wsConnected ? "#1976d2" : "#fff",
            border: "none",
            borderRadius: 7,
            padding: "8px 16px",
            fontWeight: 600,
            fontSize: 14,
            cursor: !userId ? "not-allowed" : "pointer",
            boxShadow: wsConnected ? "0 2px 8px #b2f7ef55" : "0 2px 8px #90caf955",
            transition: "background 0.2s"
          }}
        >
          WebSocket 연결
        </button>
        <span style={{
          color: wsConnected ? "#1976d2" : "#b6c7e6",
          fontWeight: 600,
          marginLeft: 6
        }}>
          {wsConnected ? "Connected" : "Not Connected"}
        </span>
      </div>
      <div style={{
        minHeight: 250,
        maxHeight: 350,
        width: "100%",
        overflowY: "auto",
        border: "2px solid #1976d2",
        borderRadius: 12,
        padding: 20,
        marginBottom: 18,
        background: "#fff",
        boxShadow: "0 2px 8px 0 #e3eaf2",
        fontSize: "14px",
        display: "flex",
        flexDirection: "column",
        gap: 8
      }}>
        {chatLog.map((msg, idx) => (
          <div key={idx} style={{
            color: msg.sender === "me" ? "#1976d2" : msg.sender === "ws" ? "#388e3c" : msg.sender === "api" ? "#7b1fa2" : "#888",
            background: msg.sender === "me" ? "#e3f0ff" : msg.sender === "ws" ? "#e8f5e9" : msg.sender === "api" ? "#ede7f6" : "#f5f5f5",
            borderRadius: 6,
            padding: "4px 10px",
            alignSelf: "flex-start",
            maxWidth: "85%",
            wordBreak: "break-all"
          }}>
            <b>{msg.sender}:</b> {msg.text}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <input
          style={{
            flex: 1,
            minWidth: 0,
            padding: "10px 14px",
            border: "1.5px solid #b6c7e6",
            borderRadius: 7,
            fontSize: 14,
            background: "#fafdff"
          }}
          placeholder="메시지 입력"
          value={message}
          onChange={e => setMessage(e.target.value)}
          disabled={!wsConnected && !userId}
          onKeyDown={e => { if (e.key === "Enter") handleSendWS(); }}
        />
        <button
          onClick={handleSendWS}
          style={{
            background: "linear-gradient(90deg, #1976d2 0%, #64b5f6 100%)",
            color: "#fff",
            border: "none",
            borderRadius: 7,
            padding: "8px 16px",
            fontWeight: 600,
            fontSize: 14,
            cursor: "pointer",
            boxShadow: "0 2px 8px #90caf955",
            transition: "background 0.2s"
          }}
        >
          WS 전송
        </button>
        <button
          onClick={handleSendAPI}
          style={{
            background: "linear-gradient(90deg, #8e24aa 0%, #ce93d8 100%)",
            color: "#fff",
            border: "none",
            borderRadius: 7,
            padding: "8px 16px",
            fontWeight: 600,
            fontSize: 14,
            cursor: "pointer",
            boxShadow: "0 2px 8px #ce93d855",
            transition: "background 0.2s"
          }}
        >
          API 전송
        </button>
      </div>
    </div>
  );
}

export default ChatApp;
