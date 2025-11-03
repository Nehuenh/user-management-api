import { getUserController } from "../controller/getUser.ctrl"
import { postUserController } from "../controller/postUser.ctrl"

export const userRoutes = (app) => {
    app.post('/user', postUserController)
    app.get('/user', getUserController)
}