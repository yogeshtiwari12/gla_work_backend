import mongoose from "mongoose";
const { Schema } = mongoose;

const meetingResponseSchema = new Schema({
    meetingId: { type: String, required: true },
    response: { type: String, required: true }
}, { _id: false });

const userBasicDataSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    facultyid: { type: String, required: true },
    department: { type: String, required: true },
    
    meetingResponses: { type: [meetingResponseSchema], default: [] }
}, { timestamps: true });

const UserBasicData = mongoose.model("UserBasicData", userBasicDataSchema);
export default UserBasicData;


