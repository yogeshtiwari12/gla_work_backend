import Meeting from "../models/meeting_model.js";
import nodemailer from 'nodemailer';
import usermodelExport from '../models/user_deatils.js';
import UserBasicData from "../models/user_basic_data.js";

export const scheduleMeetingHandler = async (req, res) => {
    const { meetingDate, meetingStart, meetingFinish, meetingTitle, meetingDescription, meetingOrganizer, meetingLocation, emails } = req.body;
    try {

        if (!meetingDate || !meetingStart || !meetingFinish || !meetingTitle || !meetingDescription || !meetingOrganizer) {
            return res.status(400).json({ message: 'All fields are required.' });
        }
        
        console.log("emails received ",emails   )
        if ( emails.length === 0) {
            return res.status(400).json({ message: 'Recipient emails are required.' });
        }

        const isMeetingAlreadyScheduled = await Meeting.findOne({
            $or: [
                {
                    $and: [
                        { "meetingTime.meetingStart": meetingStart },
                        { "meetingTime.meetingFinish": meetingFinish }
                    ]
                },
                { meetingTitle: meetingTitle }
            ]
        });

        if (isMeetingAlreadyScheduled) {   
            return res.status(409).json({ message: `A meeting is already scheduled at this start time ${meetingStart} with the title ${meetingTitle}.` });
        }
        const meetingId = Math.random().toString(36).substring(2, 26);       

        const newMeeting = new Meeting({ 
            meetingLocation,
            meetingDescription,
            meetingOrganizer,
            meetingDate,
            meetingTime: {
                meetingStart,
                meetingFinish
            },
            meetingTitle,
            meeting_id: meetingId       
        });
        await newMeeting.save();

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'tjbvvvbb@gmail.com',
                pass: 'boku hjom unlq inet'
            }
        });

      
        const userdata = await usermodelExport.find({ email: { $in: emails } });

        // Find emails not available in the user database
        const foundEmails = userdata.map(u => u.email);
        const notAvailableParticipants = emails.filter(email => !foundEmails.includes(email));

        for (const recipient of userdata) {
            const yesLink = `http://localhost:4000/api/meeting-response?email=${encodeURIComponent(recipient.email)}&facultyId=${recipient.facultyid}&name=${encodeURIComponent(recipient.name)}&meetingId=${newMeeting.meeting_id}&response=yes`;
            const noLink = `http://localhost:4000/api/meeting-response?email=${encodeURIComponent(recipient.email)}&facultyId=${recipient.facultyid}&name=${encodeURIComponent(recipient.name)}&meetingId=${newMeeting.meeting_id}&response=no`;

            const htmlContent = `
                <p>Dear ${recipient.name},</p>
                <p>Will you attend the meeting?</p>
                <ul>
                    <li><strong>Title:</strong> ${newMeeting.meetingTitle}</li>
                    <li><strong>Description:</strong> ${newMeeting.meetingDescription}</li>
                    <li><strong>Organizer:</strong> ${newMeeting.meetingOrganizer}</li>
                    <li><strong>Date:</strong> ${newMeeting.meetingDate.toISOString().split('T')[0]}</li>
                    <li><strong>Time:</strong> ${newMeeting.meetingTime.meetingStart} - ${newMeeting.meetingTime.meetingFinish}</li>
                    <li><strong>Location:</strong> ${newMeeting.meetingLocation}</li>
                    <li><strong>Meeting ID:</strong> ${newMeeting.meeting_id}</li>
                </ul>
                <p>
                    <a href="${yesLink}">Yes</a> | <a href="${noLink}">No</a>
                </p>
            `;

            await transporter.sendMail({
                from: "yt781703@gmail.com",
                to: recipient.email,
                subject: "Meeting Attendance Confirmation",
                html: htmlContent
            });
        }

        const formattedDate = newMeeting.meetingDate.toISOString().split('T')[0];
        res.status(201).json({ 
            message: `Meeting scheduled successfully with Title ${newMeeting.meetingTitle} at ${newMeeting.meetingTime.meetingStart}-${newMeeting.meetingTime.meetingFinish} on ${formattedDate}. Attendance emails sent.`,
            notAvailableParticipants // Add this field to show unavailable participants
        });                  
          
        
    } catch (error) {
        res.status(500).json({ error: error.message });         

    }

};







// Add this handler for updating meeting attendees
export const updateMeetingAttendees = async (req, res) => {
    try {
        // Accept both attendees (yes) and notAttendees (no)
        const { meetingId, attendees = [], notAttendees = [] } = req.body;
        if (!meetingId || !Array.isArray(attendees) || !Array.isArray(notAttendees)) {
            return res.status(400).json({ message: "meetingId, attendees and notAttendees arrays required." });
        }

        const meeting = await Meeting.findOne({ meeting_id: meetingId });
        if (!meeting) {
            return res.status(404).json({ message: "Meeting not found." });
        }

        // Mark attendees as 'yes'
        for (const email of attendees) {
            const userExists = await usermodelExport.findOne({ email });
            if (!userExists) continue;

            let user = await UserBasicData.findOne({ email });
            let userdata = await usermodelExport.findOne({ email });
            if (!user) {
                user = new UserBasicData({
                    name: userdata.name,
                    email: userdata.email,
                    facultyid: userdata.facultyid,
                    department: userdata.department,
                    meetingResponses: [{ meetingId, response: 'yes' }]
                });
            } else {
                const idx = user.meetingResponses.findIndex(r => r.meetingId === meetingId);
                if (idx === -1) {
                    user.meetingResponses.push({ meetingId, response: 'yes' });
                } else {
                    user.meetingResponses[idx].response = 'yes';
                }
            }
            await user.save();
        }

        // Mark notAttendees as 'no'
        for (const email of notAttendees) {
            const userExists = await usermodelExport.findOne({ email });
            if (!userExists) continue;

            let user = await UserBasicData.findOne({ email });
            if (user) {
                // Remove any previous response for this meetingId
                user.meetingResponses = user.meetingResponses.filter(r => r.meetingId !== meetingId);
                // Add new 'no' response for this meetingId
                user.meetingResponses.push({ meetingId, response: 'no' });
                await user.save();
            }
            // If user does not exist in UserBasicData, do nothing for 'no'
        }

        res.status(200).json({ message: "Attendees and non-attendees updated and responses pushed.", attendees, notAttendees });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};