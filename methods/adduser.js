import UserBasicData from '../models/user_deatils.js';

export async function adduser(req, res) {
  const { name, email, facultyid, department } = req.body;
  if (!name || !email || !facultyid || !department) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  try {
    const user = new UserBasicData({ name, email, facultyid, department });                     
    await user.save();
    
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
