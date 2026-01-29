const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { 
        type: String
     },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: "student"
    },

    isVerifiedEmail: {
        type: Boolean,
        default: false
    },

    verificationToken: {
        type: String
    },

    tokenExpiry: {
        type: Date
    }
});

module.exports = mongoose.model('User', userSchema);