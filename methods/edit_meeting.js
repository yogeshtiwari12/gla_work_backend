import Meeting from "../models/meeting_model.js";

export const editMeeting = async (req, res) => {
    const id = req.params.id;
    console.log('Editing meeting with id:', id);
    try {
        // Remove _id from req.body if present
        const { _id, ...updateData } = req.body;

        const editMeeting = await Meeting.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        if (!editMeeting) {
            return res.status(404).json({ message: "Meeting not found" });
        }

        res.status(200).json({
            message: "Meeting updated successfully",
            meeting: editMeeting
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


export const deleteMeeting = async (req, res) => {
    const meeting_id = req.params.meeting_id;
    try {
        const delete_meeting = await Meeting.findOneAndDelete(
            { meeting_id: meeting_id }
        );

        if (!delete_meeting) {
            return res.status(404).json({ message: "Meeting not found" });
        }

        res.status(200).json({ message: "Meeting deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

