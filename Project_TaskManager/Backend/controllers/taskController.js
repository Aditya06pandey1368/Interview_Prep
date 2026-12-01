//IMPORTANT NOTE AFTER READING THE CODE
// - During login, JWT stores userId.
// - authMiddleware verifies JWT and attaches its payload to req.user = decoded.
// - So we access it using req.user.userId.
// Why use user: req.user.userId?
// It connects each task to its owner.
// When reading, updating or deleting, we check both taskId and userId to ensure users can access only their own tasks.


import Task from '../models/Task.js';

export async function createTask(req,res){
    try {
        const {title, description} = req.body ?? {};
        if (typeof title !== "string" || title.trim().length < 3) {
            return res.status(400).json({
                message: "Title must contain at least 3 characters"
            });
        }
        //req.user.userId comes from your JWT authentication middleware.
        const newTask = new Task({title : title.trim(),description, user : req.user.userId});
        await newTask.save();
        return res.status(201).json({
            message : "Task is created"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}
export async function getTasks(req,res){
    try {
        const allTasks = await Task.find({
            user : req.user.userId
        });
        return res.status(200).json({
            message : "Task found",
            allTasks
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message : "Internal server error"
        })
    }
}
export async function getTaskById(req,res){
    try {
        const id = req.params.id;
        //findOne() searches by any field condition you pass in an object, while findById() is a Mongoose shorthand that searches specifically by _id using just the ID value.
        const oneTask = await Task.findOne({_id : id, user : req.user.userId});  //Have to pass id as _id : id becuase mongodb stores id as _id
        if(!oneTask){
            return res.status(404).json({
                message : "No task is found"
            })
        }
        return res.status(200).json({
            message : "Task found",
            oneTask
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}
export async function updateTask(req, res) {
    try {
        const id = req.params.id;
        const { title, description, status } = req.body ?? {};

        const updatedData = {};

        if (title !== undefined) {
            if (typeof title !== "string" || title.trim().length < 3) {
                return res.status(400).json({
                    message: "Invalid title"
                });
            }
            updatedData.title = title.trim();
        }

        if (description !== undefined) {
            if (typeof description !== "string") {
                return res.status(400).json({
                    message: "Invalid description"
                });
            }
            updatedData.description = description.trim();
        }

        if (status !== undefined) {
            if (!["pending", "in-progress", "completed"].includes(status)) {
                return res.status(400).json({
                    message: "Invalid status"
                });
            }
            updatedData.status = status;
        }

        if (Object.keys(updatedData).length === 0) {
            return res.status(400).json({
                message: "Nothing provided for update"
            });
        }

        const updatedTask = await Task.findOneAndUpdate(
            { _id: id, user: req.user.userId },
            updatedData,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task updated",
            updatedTask
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}
export async function deleteTask(req,res){
    try {
        const id = req.params.id;
        const deleted = await Task.findOneAndDelete({_id :id, user : req.user.userId});
        if(!deleted){
            return res.status(404).json({
                message : "Invalid ID"
            })
        }
        return res.status(200).json({
            message : "Task is deleted"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}