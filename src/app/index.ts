import express from "express"
import cors from "cors"

export function createApp() {
	const app = express()

	app.use(cors())
	app.use(express.json())

	app.get("/", (_req, res) => {
		res.send("Hello from Express")
	})

	return app
}
