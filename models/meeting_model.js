import mongoose from "mongoose";
import { Schema } from "mongoose";


const meetingSchema = new Schema({
    meetingTitle: { type: String, required: true },//agenda 
    meetingDescription: { type: String, required: true },
    meetingOrganizer: { type: String, required: true },
    meetingDate: { type: Date, required: true },
    meetingTime: {
        meetingStart: { type: String, required: true },  // e.g. "14:00"
        meetingFinish: { type: String, required: true }  // e.g. "15:00"
    },
    meetingLocation: { type: String, required: true }, //also called roomNo or venue
    meeting_id: { type: String, required: true, unique: true }

},{ timestamps: true }); 

const Meeting = mongoose.model("Meeting", meetingSchema);   
export default Meeting;
