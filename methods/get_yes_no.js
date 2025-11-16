import UserBasicData from "../models/user_basic_data.js";
import Meeting from "../models/meeting_model.js";

export const getMeetingdata = async(req, res) => {

    try {
        const allMeetings = await Meeting.find({});
        const allUsers = await UserBasicData.find({});

        const meetings = [];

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

            // Only push meetings with at least one participant
            if (yes_participants.length > 0 || no_participants.length > 0) {
                meetings.push({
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
                    }
                });
            }
        }

        res.status(200).json({
            message: "Meeting Data",
            meetings
        });
    } catch (error) {
        res.status(500).json({error: error.message});   
    }

}