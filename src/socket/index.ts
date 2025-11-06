import type { Server } from "socket.io"
import { messageHandler } from "./message"

export function setupSocketIO(io: Server) {
	io.on("connection", (socket) => {
		console.log("socket connected:", socket.id)
		messageHandler(socket, io)
	})
}
