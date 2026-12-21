const express = require('express');
const app = express();
const ordersRouter = require('./Routes/orders');
const usersRouter = require('./Routes/users');  

//Integrating the router for orders
app.use('/orders', ordersRouter);

//Integrating the router for users
app.use('/users', usersRouter);

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
});