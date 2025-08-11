
const urls=require('../models/urlSchema')
const {nanoid}=require('nanoid')
//function to check wheather a url is valid or not valid

function isValidUrl(str) {
  try {
    new URL(str); 
    return true;
  } catch {
    return false;
  }
}




const viewLink = async (req, res) => {

  console.log(req.body.longUrl);
  const { longUrl } = req.body;

  if(!isValidUrl(longUrl)){
   return res.status(400).send({success:false,message:"invalid url"})
  }


  try{
const existingLongUrl=await urls.findOne({longUrl:longUrl})
if(existingLongUrl){

    res.status(200).send({success:true,message:"url already present",data:existingLongUrl})
}
else{
  console.log('new url')
   const shortId=nanoid(8)
   const shortUrl=`${req.protocol}://${req.get('host')}/${shortId}`
   const newUrl=new urls({
    longUrl:longUrl,
    shortUrl:shortUrl,
    shortId:shortId
   })
   await newUrl.save()
   res.status(200).send({success:true,message:'new url created',data:newUrl})
}
      
  
  }catch(err){
   console.error(err);
  return res.status(500).send({ success: false, message: 'Server error' });
  }



  
}

const redirectLink = async (req, res) => {
  const { shortId } = req.params;
  try {
    const record = await urls.findOne({ shortId: shortId });

    if (record) {
      return res.redirect(record.longUrl);
    } else {
      return res.status(404).send("Short URL not found");
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send("Server Error");
  }
};

module.exports = { viewLink ,redirectLink};