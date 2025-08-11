const mongoose=require('mongoose')
const connectionSrting=process.env.database_url

mongoose.connect(connectionSrting).then((res)=>{
    console.log('mongoDB database connected successfully')
}).catch((err)=>{
    console.log('connection is unsuccessfull due to',err)
})