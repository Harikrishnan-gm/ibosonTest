const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const connectDb = require('./config/db')
const app = express()

app.use(cors())
app.use(bodyParser.json())

app.listen(3000,()=>{
    console.log('App running on 3000---')
})
connectDb()
