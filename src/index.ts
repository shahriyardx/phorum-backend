import http from "node:http"
import { Server } from "socket.io"
import { setupSocketIO } from "./socket"
import { createApp } from "./app"


const PORT = process.env.PORT || 5000

const app = createApp()
const httpServer = http.createServer(app)

const io = new Server(httpServer, {
	cors: { origin: "*" },
})

httpServer.listen(PORT, () => {
	setupSocketIO(io)
	console.log(`Server listening on http://localhost:${PORT}`)
})
