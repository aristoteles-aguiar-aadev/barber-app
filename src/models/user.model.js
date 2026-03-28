const mongodb = require('mongodb');
const connectToDatabase = require('../database/connect');

const userSchema = {
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
};

const UserModel = mongodb.model('User', userSchema);

module.exports = UserModel;