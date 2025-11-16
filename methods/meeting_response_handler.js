import UserBasicData from '../models/user_basic_data.js';

export const meetingResponseHandler = async (req, res) => {
    try {
        const { email, facultyId, response, meetingId } = req.query;
        if (!email || !facultyId || !response || !meetingId) {
            return res.status(400).json({ message: 'Missing required parameters.' });
        }

        const user = await UserBasicData.findOne({ email, facultyid: facultyId });

        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        user.meetingResponses = user.meetingResponses.filter(r => r.meetingId !== meetingId);
        user.meetingResponses.push({ meetingId, response });
        await user.save();

        res.status(200).send(`<p>Thank you, ${user.name}. Your response "${response}" for meeting "${meetingId}" has been recorded.</p>`);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
