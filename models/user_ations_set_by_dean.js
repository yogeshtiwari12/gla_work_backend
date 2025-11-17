import mongoose from "mongoose";        

const { Schema } = mongoose;    


const userationssetbydeanschema = new Schema({  
    deanid: { type: String, required: true },   
    actios:{
        title: { type: String, required: true },
        description: { type: String, required: true },
        status: { type: String, required: true },
        starttime: { type: Date, required: true },
        finishtime: { type: Date, required: true },
    }
}, { timestamps: true });   
    
const userationssetbydeanmodel = mongoose.model("userationssetbydean", userationssetbydeanschema);  
export default userationssetbydeanmodel;

