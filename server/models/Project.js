import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        name: {type: String, trim: true, required: true},
        description: {type: String, trim: true, default: ""},
        organizationId: {type: mongoose.Schema.Types.ObjectId, ref: "Organization", required: true},
        createdBy: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
        members: [ {type: mongoose.Schema.Types.ObjectId, ref: "User"} ],
        status: {type: String, enum: ["planning", "active", "on-hold", "completed"], default: "planning"},
        priority: {type: String, enum: ["low", "medium", "high"], default: "medium"},
        startDate: {type: Date},
        dueDate: {type: Date},
    },{timestamps: true});

    projectSchema.index({organizationId: 1, createdAt: -1});

    const Project = mongoose.model("Project", projectSchema);

export default Project;