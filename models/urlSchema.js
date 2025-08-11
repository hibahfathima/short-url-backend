const mongoose=require('mongoose')

const urlShema=new mongoose.Schema({
    longUrl:{
        type:String,
        required:true
    },
    shortUrl:{
        type:String,
        required:true
    },
    shortId:{
        type:String,
        required:true
    },
    
},{timestamps:true})

const urls=mongoose.model('urls',urlShema)
module.exports=urls