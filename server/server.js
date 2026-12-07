import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import connectDB from './config/db.js';

console.log("MongoDB URI loaded:", !!process.env.MONGO_URI);

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req,res)=> {
    res.send("Project Management SasS API is running");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, ()=> {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();