import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
        minLength : 3,
    },
    email : {
        type : String,
        required : true,
        lowercase : true,
        trim : true,
        unique : true
    },
    password : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        default : "User",
        enum : ["user", "admin"]
    },
    avatar : {
        type : String
    },
},{timestamps : true});

const User = mongoose.model('User', userSchema);

export default User;