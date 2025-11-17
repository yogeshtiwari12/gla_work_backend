import UserBasicData from '../models/user_basic_data.js';
import Meeting from '../models/meeting_model.js';
import usermodelExport from '../models/user_deatils.js';

export const meetingResponseHandler = async (req, res) => {
    try {
        const { email, facultyId, response, meetingId } = req.query;
        if (!email || !facultyId || !response || !meetingId) {
            return res.status(400).json({ message: 'Missing required parameters.' });
        }

        const meeting = await Meeting.findOne({ meeting_id: meetingId });
        if (!meeting) {
            return res.status(404).json({ message: 'Meeting not found.' });
        }

        let user = await UserBasicData.findOne({ email, facultyid: facultyId }); //agr ye mil gya to array ko update krega

        if (!user) {
            let userDetails = await usermodelExport.findOne({ email, facultyid: facultyId });
            if (!userDetails) {
                userDetails = await usermodelExport.findOne({ email });
            }
            if (!userDetails) {
                return res.status(404).json({ message: 'User details not found for new user creation. in userexport model' });
            }
            user = new UserBasicData({
                name: userDetails.name,
                email: userDetails.email,
                facultyid: userDetails.facultyid,
                department: userDetails.department,
                meetingResponses: [{ meetingId, response }]
            });
            await user.save();
            return res.status(201).send(`<p>Thank you, ${userDetails.name}. Your response "${response}" for meeting "${meetingId}" has been recorded and your profile created.</p>`);
        }

        if (!Array.isArray(user.meetingResponses)) {
            user.meetingResponses = [];
        }
        const alreadyResponded = user.meetingResponses.some(r => r.meetingId === meetingId);
        if (alreadyResponded) {
            return res.status(409).json({ message: 'Response for this meeting already exists.' });
        }
        user.meetingResponses.push({ meetingId, response });
        await user.save();

        res.status(200).send(`<p>Thank you, ${user.name}. Your response "${response}" for meeting "${meetingId}" has been recorded.</p>`);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
