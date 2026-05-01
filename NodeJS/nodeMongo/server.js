
// const express = require("express")
// const dotEnv = require("dotenv")
// const { MongoClient } = require("mongodb")

// const app = express()

// dotEnv.config()
// MongoClient.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB Connected Successfully")
//   })
//   .catch((error) => {
//     console.log("Error",error)
//   })

  
// const port = 5000


// app.listen(port, () => {
//   console.log(`Server started and running at ${port}`)
// })

const express = require("express")
const dotEnv = require("dotenv")
const mongoose = require("mongoose")
const bodyParser = require('body-parser')
const employeeRoutes = require('./routes/employeeRoutes')
const cors = require('cors')
const ejs = require('ejs')



const app = express()
const port = process.env.port || 5000
app.use(cors())
app.set('view engine','ejs')

dotEnv.config()

app.use(bodyParser.json())

//Client side rendering
app.get('/mango',(req,res) => {
  res.json({fruit : "mango"})
})

//Server side rendering
app.get('/grapes',(req,res)=>{
  // res.send("<h1>This is Grapes fruit")
  res.render('samplePage')
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("MongoDB Connected Successfully!")
})
.catch((error)=>{
  console.log(`${error}`) 
})

app.use('/employees', employeeRoutes)

app.listen(port,()=>{
  console.log(`Server started and running at ${port}`)
})

