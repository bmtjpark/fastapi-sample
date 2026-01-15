import asyncio
import websockets
import pytest

WS_URL = "ws://localhost:8000/ws/chat?user_id=testuser"

@pytest.mark.asyncio
async def test_websocket_connect_and_message():
    async with websockets.connect(WS_URL) as ws:
        await ws.send("테스트 메시지")
        response = await ws.recv()
        assert response.startswith("[WS] ")

if __name__ == "__main__":
    asyncio.run(test_websocket_connect_and_message())
