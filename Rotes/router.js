const express=require('express')
const viewController=require('../controllers/viewController')

const router=express.Router()
router.post('/shorten',viewController.viewLink)
router.get('/:shortId',viewController.redirectLink)

module.exports=router;