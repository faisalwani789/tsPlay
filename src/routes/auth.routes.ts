import { Router,Request,Response } from "express";

const router:Router= Router()

router.get("/",(req:Request,res:Response)=>{
    try {
        res.send('hello')
    } catch (error) {
        
    }
})

export default router