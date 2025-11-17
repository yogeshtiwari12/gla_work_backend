import usermodel from "../models/user_deatils.js";


export const getUserDetails = async(req, res) => {
    try {
        const userDetails =  await usermodel.find({});  
        // console.log("Fetched user details:", userDetails);  
        res.status(200).json({userDetails});    
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user details', error: error.message });                                     
    }
}