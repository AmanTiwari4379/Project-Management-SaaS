import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {type: String, required: true, trim: true},
        description: {type: String, trim: true, default: ""},
        projectId: {type: mongoose.Schema.Types.ObjectId, ref: "Project"},
        organizationId: {type: mongoose.Schema.Types.ObjectId, ref: "Organization"},
        assignedTo: {type: mongoose.Schema.Types.ObjectId, ref: "User", default: null},
        createdBy: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
        status: {type: String, enm: ["todo", "in-progress", "review", "completed"]},
        priority: {type: String, enum: ["low", "medium", "high", "urgent"], default: "medium"},
        dueDate: {type: Date, default: null}
    },{timestamps: true});

    taskSchema.index({projectId: 1, status: 1});
    taskSchema.index({assignedTo: 1, status: 1});
    taskSchema.index({organizationId: 1, createdAt: -1});

    const Task = mongoose.model("Task", taskSchema);

export default Task;