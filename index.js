const express=require('express')
const cors=require('cors')
require('dotenv').config()
require('./db/connection')
const router=require('./Rotes/router')


const myServer=express()
myServer.use(cors())
myServer.use(express.json())
myServer.use(router)


const PORT=3000
myServer.listen(PORT,()=>{
 console.log( ` myServer is running in port ${PORT}`)
})


myServer.get('/',(req,res)=>{
    res.send("backend is working properly")
})