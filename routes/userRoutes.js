import express from 'express';
import User from "../models/userModels.js";
import { userInfo } from 'os';

const router = express.Router();

router.get("/",async (requestAnimationFrame,res)=> {
    try {
        const users = await user.find();
        res.json(users);

    }catch (error){
        res.status(500).json({message: "Error Fetching"});

    }
});

router.post("/",async (req,res)=> {
    try{
        const newUser = new User(req.body);
        const savedUser = await newUser.save();
        res.json(savedUser);
    }catch (error){
        res.status(500).json({message: 'error creating'});
    }
})
export default router;