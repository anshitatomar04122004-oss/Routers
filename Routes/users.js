const express = require('express');
const userRouter = express.Router();

userRouter.get('/', (req, res)=>{
    res.send("User List");
}); 

userRouter.post('/', (req, res)=>{
    res.send("User Created");
});

module.exports = userRouter;    