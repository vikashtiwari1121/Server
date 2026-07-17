const express= require("express");
const app=express();
const dotenv= require("dotenv");
dotenv.config();
const connectDB=require("./config/connectDB.js")
const fileUpload = require("express-fileupload");


// image and file handelling 
app.use(fileUpload({
    useTempFiles: true,

}));


const web=require('./routes/web.js')

connectDB()


const cookieParser = require('cookie-parser');
app.use(cookieParser());
const cors = require("cors");



app.use(express.json());



app.use(cors({
    origin: "http://localhost:5173", // client url 
    credentials: true,            // to allow cookies 
}));

app.use('/api',web);
app.listen(process.env.PORT,() =>{
    console.log(`server is running on port ${process.env.PORT}`);
});