import user_basic_data from "../models/user_basic_data.js";

export const Saveindb = async(req, res) => {
    try {
        const userData = req.body;
        if (Array.isArray(userData)) {
            // Save multiple users
            await user_basic_data.insertMany(userData);
            res.status(200).json({message: "User data saved successfully"});
        } else {
            // Save single user
            const newUser = new UserBasicData(userData);    
            await newUser.save();   
            res.status(200).json({message: "User data saved successfully"});
        }
    } catch (error) {
        res.status(500).json({error: error.message});   
    }                            
}