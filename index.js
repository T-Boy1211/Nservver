const express = require('express');
const app = express();
const mongoose = require('mongoose');
app.use(express.json())
require('dotenv').config();
const port = process.env.PORT;
const userRoute = require('./routes/user.route');

app.use('/user', userRoute);

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log('DB connected');
})
.catch((err)=>{
  console.log('error connecting to DB', err);
})

app.listen(port, () => {
  console.log(`App is running at port ${port}, go find am`);
  
});