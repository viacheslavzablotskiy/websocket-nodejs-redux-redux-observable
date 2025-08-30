import {WebSocketServer} from 'ws'


const wss = new WebSocketServer({port: 8080})

wss.on('connection', (ws) => {
    console.log('Connection is real');

    ws.on('message', (msg) => {
        try {
            const data = JSON.parse(msg)
            if (data.type === 'join') {
                ws.roomId = data.roomId
                console.log(ws.roomId);
            }
            if (data.type === 'messages') {
                console.log('get new message', data.content);
                wss.clients.forEach((client) => {
                    if (client.readyState === WebSocket.OPEN && client.roomId === ws.roomId) {
                        client.send(JSON.stringify(data))
                    }
                })
            }
        } catch(err) {
            console.log('error: ', err);
            
        }
    }),

    ws.on('close', () => {
        console.log('close websocket');
        
    })
})