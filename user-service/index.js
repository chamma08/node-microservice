import express from 'express'
import dotenv from 'dotenv'
import connectDB from './db/connectDB.js'
import bodyParser from 'body-parser'
import userRoutes from "./routes/userRoute.js"

dotenv.config()
const app = express()
/* app.use(express.json()) */

app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())

connectDB();

const PORT = process.env.PORT || 3000

app.use("/api/user",userRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
