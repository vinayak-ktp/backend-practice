import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "User Name is required"],
        trim: true,
        minLength: 4,
        maxLength: 30
    },
    email: {
        type: String,
        required: [true, "User Email is required"],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
    },
    password: {
        type: String,
        required: [true, "User Password is required"],
        minLength: 6,
        maxLength: 60
    }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;