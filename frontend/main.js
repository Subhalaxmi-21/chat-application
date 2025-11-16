const webSocket = new WebSocket('ws://localhost:8080');
webSocket.onopen = () => {
  console.log('WebSocket Client Connected');
};

webSocket.onmessage = (message) => {
  console.log('Received: ' + message.data);
};

webSocket.onerror = (error) => {
  console.log('WebSocket Error: ' + error);
}