import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true,
        minLength : 3
    },
    description : {
        type : String
    },
    status : {
        type : String,
        enum : ["pending", "in-progress", "completed"]
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User', //This connects every task to its owner.
        required : true
    }
}, {timestamps : true});

const Task = mongoose.model('Task', taskSchema);

export default Task;