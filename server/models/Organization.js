import mongoose from "mongoose";

const organiztionSchema = new mongoose.Schema(
    {
        name: {type: String, required: true, trim: true},
        description: {type: String, trim: true, default: ""},
        createdBy: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true}
    }, {timestamps: true});

    const Organization = mongoose.model("Organization", organiztionSchema);

export default Organization;