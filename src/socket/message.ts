import type { Server, Socket } from "socket.io"

export function messageHandler(socket: Socket, io: Server) {
	socket.on("join", (room: string) => {
		console.log(socket.id, "joined", room)
		socket.join(room)
	})

	socket.on("leave", (room: string) => {
		console.log(socket.id, "left", room)
		socket.leave(room)
	})

	socket.on("message", ({ room, type, message }) => {
		console.log(room, "got a message")
		io.to(room).emit("message", { room, message, type })
	})

	socket.on("disconnect", () => {
		console.log("chat disconnected:", socket.id)
	})
}
