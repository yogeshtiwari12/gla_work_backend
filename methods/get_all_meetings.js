import Meeting from "../models/meeting_model.js";


export const getAllMeetings = async (req, res) => {
    try {

        const meetings = await Meeting.find({});
        res.status(200).json({message:"All Meetings",meetings : meetings});

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

