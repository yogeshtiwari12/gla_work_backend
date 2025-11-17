import mongoose from "mongoose";
const { Schema } = mongoose;


const usermodel = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    facultyid: { type: String, required: true },
    department: { type: String, required: true },
    
}, { timestamps: true });




const usermodelExport = mongoose.model("Usermodel", usermodel);
export default usermodelExport;      
