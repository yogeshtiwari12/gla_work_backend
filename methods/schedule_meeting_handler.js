import Meeting from "../models/meeting_model.js";


export const scheduleMeetingHandler = async (req, res) => {
    const { meetingDate, meetingStart, meetingFinish, meetingTitle, meetingDescription, meetingOrganizer, meetingLocation } = req.body;
    try {

        if (!meetingDate || !meetingStart || !meetingFinish || !meetingTitle || !meetingDescription || !meetingOrganizer) {
            return res.status(400).json({ message: 'All fields are required.' });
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
        
        const formattedDate = newMeeting.meetingDate.toISOString().split('T')[0];
        res.status(201).json({ 
            message: `Meeting scheduled successfully with Title ${newMeeting.meetingTitle} at ${newMeeting.meetingTime.meetingStart}-${newMeeting.meetingTime.meetingFinish} on ${formattedDate}`
        });                  
          
        
    } catch (error) {
        res.status(500).json({ error: error.message });         

    }





}