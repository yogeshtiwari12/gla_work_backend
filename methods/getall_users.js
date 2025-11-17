

export const getallusers = async(req, res) => {
    try {
        const userDetails =  await usermodel.find({});
        return res.status(200).json({userDetails});
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching user details', error: error.message });                              
    }
}         