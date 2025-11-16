

export const getUserDetails = async(req, res) => {
    try {
        const userDetails =  await UserBasicData.find({});  
        res.status(200).json({userDetails});    
    } catch (error) {
        
    }
}