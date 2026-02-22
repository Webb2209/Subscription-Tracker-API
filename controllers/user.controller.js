import User from "../models/user.model.js";
import bcrypt from 'bcryptjs'; // For password hashing

export const getUsers= async (req, res, next) => {
    try {
        const users = await User.find();

        res.status(200).json({success: true, data: users });
    } catch (error) {
        next(error);
        
    }
}

export const getUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404; 
            throw error;
        }

        res.status(200).json({success: true, data: user });
    } catch (error) {
        next(error);
        
    }
}

// POST create new user
export const createUser = async (req, res, next) => {
    try {
      const { username, email, password } = req.body;
  
      const hashedPassword = await bcrypt.hash(password, 10);
  
      const newUser = await User.create({
        username,
        email,
        password: hashedPassword
      });
  
      res.status(201).json({ success: true, data: { ...newUser.toObject(), password: undefined } });
    } catch (error) {
      next(error);
    }
  };

  // PUT update user
export const updateUser = async (req, res, next) => {
    try {
      const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
      if (!user) throw Object.assign(new Error("User not found"), { statusCode: 404 });
      res.status(200).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }; 

// DELETE user
export const deleteUser = async (req, res, next) => {
    try {
      const user = await User.findByIdAndDelete(req.params.id);
      if (!user) throw Object.assign(new Error("User not found"), { statusCode: 404 });
      res.status(200).json({ success: true, message: "User deleted successfully" });
    } catch (error) {
      next(error);
    }
  };