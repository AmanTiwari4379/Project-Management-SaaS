import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Organization from "./models/Organization.js";
import Membership from "./models/Membership.js";
import Project from "./models/Project.js";
import Task from "./models/Task.js";

const testModels = async () => {
    try{
        await connectDB();

        console.log("\nStarting database model tests...\n");

        const user = await User.create({
            name: "Test User",
            email: `testuser_${Date.now()}@example.com`,
            password: "temporary-test-password"
        });

        console.log("1. User created:", user._id);

        const organization = await Organization.create({
            name: "Test Organization",
            description: "Organization for database testing",
            createdBy: user._id
        });

        console.log("2. Organization created:", organization._id);
        
        const membership = await Membership.create({
            userId: user._id,
            organizationId: organization._id,
            role: "owner"
        });

        console.log("3. Membership created:", membership.role);
        
        const project = await Project.create({
            name: "Test Project",
            description: "Project for database testing",
            organizationId: organization._id,
            createdBy: user._id,
            members: [user._id],
            status: "active",
            priority: "medium"
        });

        console.log("4. Project created:", project._id);
        
        const task = await Task.create({
            title: "Test Task",
            description: "Testing task model",
            projectId: project._id,
            organizationId: organization._id,
            assignedTo: user._id,
            createdBy: user._id,
            status: "todo",
            priority: "high"
        });

        console.log("5. Task created:", task._id);

        const populatedTask = await Task.findById(task._id)
            .populate("projectId")
            .populate("organizationId")
            .populate("assignedTo")
            .populate("createdBy");

        console.log("\n6. Relationship testing:");
        
        console.log("Task title:", populatedTask.title);
        console.log("Project:", populatedTask.projectId.name);
        console.log("Organization:", populatedTask.organizationId.name);
        console.log("Assigned to:", populatedTask.assignedTo.name);
        console.log("Created by:", populatedTask.createdBy.name);
        
        console.log("\nAll database model tests passed:");
    } catch (error){
        console.error("\nDatabase model test failed:");
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
        console.log("\nMongoDB connection closed.");
    }
};

testModels();