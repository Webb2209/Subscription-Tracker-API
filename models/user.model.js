import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: { type: String, required: [true, 'Username is required' ], unique: true, trim: true, minlength: 3, maxlength: 50 },
    email: {
        type: String,
        required: [true, 'User Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Please fill a valid email address']
      },
    password: { type: String, required: [true, 'User Password is required' ], minlength: 6 },
    createdAt: { type: Date, default: Date.now }
} , { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;