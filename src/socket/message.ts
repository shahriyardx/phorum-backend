import type { Server, Socket } from "socket.io"

export function messageHandler(socket: Socket, io: Server) {
	socket.on("join", (room: string) => {
		socket.join(room)
	})

	socket.on("leave", (room: string) => {
		socket.leave(room)
	})

	socket.on("message", ({ room, type, message }) => {
		io.to(room).emit("message", { room, message, type })
	})

	socket.on("disconnect", () => {
		console.log("chat disconnected:", socket.id)
	})
}
