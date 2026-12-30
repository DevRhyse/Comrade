import express from 'express'

const router = express.Router();

router.get("/", (req,res)=> {
    res.send("get all employee detail")
})

router.post("/", (req,res)=>{
    res.send("add all employee details")
})

router.get("/:id", (req,res)=>{
    res.send("get spcefic employee details")
})

router.delete("/:id", (req,res)=>{
    res.send("delete specific employee details")
})

router.put("/:id", (req,res)=>{
    res.send(" update specific delete employee details")
})

export default router;