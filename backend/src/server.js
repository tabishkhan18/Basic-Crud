import dotenv from 'dotenv'
import express from 'express'
import connectDB from './db/conn.js'
dotenv.config({ path: '.env' })

connectDB()



const app = express()
const port = 3000


app.get('/', (req, res)=>{
    res.send("Hey")
})

app.listen(port, ()=>{
    console.log(`App is running on port ${port}`)
})