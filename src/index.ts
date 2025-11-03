import 'dotenv/config'
import express from 'express'
import { userRoutes } from './infra/routes'

const app = express()

app.use(express.json({ limit: '50mb'}))

userRoutes(app)

app.listen(Number(process.env.PORT), process.env.HOST, () => console.log("Server up and running"))