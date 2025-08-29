import {WebSocketServer} from 'ws'


const wss = new WebSocketServer({port: 8080})

wss.on('connection', (ws) => {
    console.log('Connection is real');

    ws.on('message', (msg) => {
        try {
            const data = JSON.parse(msg)
            console.log('get new message', msg);
            wss.clients.forEach((client) => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify(data))
                }
            })
        } catch(err) {
            console.log('error: ', err);
            
        }
    }),

    ws.on('close', () => {
        console.log('close websocket');
        
    })
})