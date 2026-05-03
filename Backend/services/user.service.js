const userModel = require('../models/user.model');

module.exports.createUser = async ( firstName, lastName, email, password ) => {
    if (!firstName || !email || !password) {
        throw new Error('First name, email, and password are required');
    }
    const user = new userModel({
        fullName: { firstName, lastName },
        email,
        password 
    });
    return user;
};