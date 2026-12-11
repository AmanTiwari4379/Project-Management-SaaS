import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema(
    {
        userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
        organizationId: {type: mongoose.Schema.Types.ObjectId, ref: "Organization", required: true},
        role: {type: String, enum: ["owner", "admin", "member"]},
        joinedAt: {type: Date, default: Date.now}
    },{timestamps: true}
);

    membershipSchema.index(
        {userId: 1, organizationId: 1},
        {unique: true}
    );

    const Membership = mongoose.model("Membership", membershipSchema);

export default Membership;