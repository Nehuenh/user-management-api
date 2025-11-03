import postgres from 'postgres'
import { Request } from 'express'

export const getUserController = async (req: Request, res: any) => {
    const userName = req.query.userName
    
    console.log(userName)
    return res.status(200).send({status: 'ok', message: 'gotcha!'})
}