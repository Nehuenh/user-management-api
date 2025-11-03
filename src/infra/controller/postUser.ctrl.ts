
import postgres from 'postgres'
import { Request } from 'express'

const sql = postgres({host: '0.0.0.0', database: 'mydatabase', user: 'myuser', password: 'mypassword', port: 5432})

async function insertUser({ name }) {
  const users = await sql`
    insert into users
      (name)
    values
      (${ name })
    returning name
  `
  // users = Result [{ name: "Murray", age: 68 }]
  return users
}


//to do: mejorar tipado de Request dentro de req con <loquesea>
export const  postUserController = async (req: Request, res: any) => {
    const userName = req.body.userName
    const password = req.body.password
    const email = req.body.email
    const city = req.body.city
    const firstName = req.body.firstName
    const lastName = req.body.lastName
    const birthDate = req.body.birthDate
    const insertUserResponse = await insertUser({name: firstName, userName: userName})

    try {
        //llamar a cliente postgres con PUT
        return res.status(201).send({ status: 'ok', message: 'user created' })
    }
    catch (err) {
        console.log(err)
        return res.status(409).send({ status: 'error', message: 'user already exists' })
    }

}

