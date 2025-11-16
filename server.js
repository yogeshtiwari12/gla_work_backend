import mongoose from "mongoose";
import express from "express"; 
import userRouter from './routes/user_routes.js';
import cors from 'cors';     
import fileUpload from "express-fileupload";

const app = express();


await mongoose.connect("mongodb://localhost:27017/gla_work", {})
.then(() => {  
    console.log("Connected to MongoDB");        
})
.catch((err) => {
    console.error("Error connecting to MongoDB:", err); 
})

app.use(cors({
    origin: '*'

}))

app.use(express.json());


app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: '/tmp/'
}));

// cloudinary.config({
//   cloud_name: 'da4yjfao6',
//   api_key: '425893122783979',
//   api_secret: '0NzDAxq8evq_IcRSd3butcKQBG4'
// });


app.use('/api', userRouter);  
      
app.listen(4000, () =>{
    console.log("Backend server is running!");      
})
