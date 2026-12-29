
const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 80
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    phone: {
        type: String,
        required: true,
        trim: true,
        maxlength: 20
    },

    blood_group: {
        type: String,
        required: true,
        enum: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+']
    },

    city: {
        type: String,
        required: true,
        trim: true,
        maxlength: 80
    },

    age: {
        type: Number,
        required: true,
        min: 18,
        max: 65
    },

    last_donation: {
        type: Date,
        default: null
    },

    available: {
        type: Boolean,
        default: true
    },

    consent: {
        type: Boolean,
        required: true,
        default: false
    },

    share_phone: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Donor', donorSchema);
