import Meeting from "../models/meeting_model.js";
import UserBasicData from "../models/user_basic_data.js";
import usermodelExport from "../models/user_deatils.js";

export const getMeetingdata = async(req, res) => {

    try {
        const allMeetings = await Meeting.find({});
        const allUsers = await UserBasicData.find({});

        let meetings = [];

        for (const meeting of allMeetings) {
            const meetingId = meeting.meeting_id;

            const yes_participants = allUsers
                .filter(user => user.meetingResponses.some(r => r.meetingId === meetingId && r.response === 'yes'))
                .map(user => ({
                    name: user.name,
                    email: user.email,
                    facultyid: user.facultyid,
                    department: user.department
                }));

            const no_participants = allUsers
                .filter(user => user.meetingResponses.some(r => r.meetingId === meetingId && r.response === 'no'))
                .map(user => ({
                    name: user.name,
                    email: user.email,
                    facultyid: user.facultyid,
                    department: user.department
                }));

            meetings.push({
                id: meeting._id,
                meetingId,
                meetingDetails: {
                    title: meeting.meetingTitle,
                    description: meeting.meetingDescription,
                    organizer: meeting.meetingOrganizer,
                    date: meeting.meetingDate.toISOString().split('T')[0],
                    time: meeting.meetingTime.meetingStart + ' - ' + meeting.meetingTime.meetingFinish,
                    location: meeting.meetingLocation
                },
                meetingData: {
                    available_participants: yes_participants,
                    not_available_participants: no_participants
                },
                createdAt: meeting.createdAt
            });
        }

   
        meetings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        res.status(200).json({
            message: "Meeting Data",
            meetings
        });
    } catch (error) {
        res.status(500).json({error: error.message});   
    }

}