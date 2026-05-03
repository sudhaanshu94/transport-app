const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); 

const userSchema = new mongoose.Schema({
    fullName: {
        firstName: { type: String, required: true, minLength: [3, 'First name must be at least 3 characters long'] },
        lastName: { type: String, minLength: [2, 'Last name must be at least 2 characters long'] } 
    },
    email: { type: String, required: true, unique: true, match: [/.+@.+\..+/, 'Please enter a valid email address'] },
    password: { type: String, required: true, select: false},
    socketId: { type: String },
}); 

userSchema.methods.generateAuthToken = function() {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return token;
};

userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.statics.hashPassword = async function(password) {
    return await bcrypt.hash(password, 10);
}; 

const userModel = mongoose.model('User', userSchema);

module.exports = userModel; 