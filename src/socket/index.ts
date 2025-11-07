import type { Server } from "socket.io"
import { messageHandler } from "./message"

export function setupSocketIO(io: Server) {
	io.on("connection", (socket) => {
		messageHandler(socket, io)
	})
}
