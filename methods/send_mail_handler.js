// import nodemailer from 'nodemailer';
// import UserBasicData from '../models/user_basic_data.js';
// import Meeting from '../models/meeting_model.js'; // Use Meeting model
// import usermodelExport from '../models/user_deatils.js';

// // This handler is now obsolete for meeting creation emails.
// // You can remove its logic or repurpose as needed.

// export const sendMailHandler = async (req, res) => {
//     try {
        
//         const transporter = nodemailer.createTransport({
//             service: 'gmail',
//             auth: {
//                 user: 'tjbvvvbb@gmail.com',
//                 pass: 'boku hjom unlq inet'
//             }
//         });

//         const { emails } = req.body;

//         if (!Array.isArray(emails) || emails.length === 0) {
//             return res.status(400).json({ error: 'No recipient emails provided.' });
//         }

//         const userdata = await usermodelExport.find({ email: { $in: emails } });

//         const today = new Date().toISOString().split('T')[0];
//         const meetingsToday = await Meeting.find({
//             meetingDate: { $eq: new Date(today) }
//         });
//         console.log(today)
//         console.log(meetingsToday);
//         console.log(userdata)

//         for (const meeting of meetingsToday) {
//             for (const recipient of userdata) {
//                 const yesLink = `http://localhost:4000/api/meeting-response?email=${encodeURIComponent(recipient.email)}&facultyId=${recipient.facultyid}&name=${encodeURIComponent(recipient.name)}&meetingId=${meeting.meeting_id}&response=yes`;
//                 const noLink = `http://localhost:4000/api/meeting-response?email=${encodeURIComponent(recipient.email)}&facultyId=${recipient.facultyid}&name=${encodeURIComponent(recipient.name)}&meetingId=${meeting.meeting_id}&response=no`;

//                 const htmlContent = `
//                     <p>Dear ${recipient.name},</p>
//                     <p>Will you attend the meeting?</p>
//                     <ul>
//                         <li><strong>Title:</strong> ${meeting.meetingTitle}</li>
//                         <li><strong>Description:</strong> ${meeting.meetingDescription}</li>
//                         <li><strong>Organizer:</strong> ${meeting.meetingOrganizer}</li>
//                         <li><strong>Date:</strong> ${meeting.meetingDate.toISOString().split('T')[0]}</li>
//                         <li><strong>Time:</strong> ${meeting.meetingTime.meetingStart} - ${meeting.meetingTime.meetingFinish}</li>
//                         <li><strong>Location:</strong> ${meeting.meetingLocation}</li>
//                         <li><strong>Meeting ID:</strong> ${meeting.meeting_id}</li>
//                     </ul>
//                     <p>
//                         <a href="${yesLink}">Yes</a> | <a href="${noLink}">No</a>
//                     </p>
//                 `;

//                 await transporter.sendMail({
//                     from: "yt781703@gmail.com",
//                     to: recipient.email,
//                     subject: "Meeting Attendance Confirmation",
//                     html: htmlContent
//                 });
//             }
//         }

//         res.status(200).json({ message: 'Attendance emails sent.' });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }