import dotenv from 'dotenv'
dotenv.config({ path: '.env' })
import connectDB from './db/conn.js'
import app from './app.js'
import express from 'express'
import cors from 'cors'

const port = process.env.PORT || 8000

connectDB()
.then(()=>{
    app.listen(port, ()=>{
        console.log(`App running on port ${port}`)
    })
})
.catch((error)=>{
    console.log(`MongoDB Connection Failed !!!`, error)
})

app.use(express.json())
app.use(cors({origin: process.env.CORS_ORIGIN }))

app.get('/', (req, res)=>{
    res.send("bLoggerz is live now!!!")
})