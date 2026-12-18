import bcrypt from "bcrypt";
import {connectDB} from "@/lib/mongodb";
import User from "@/models/User";

export default async function handler(req, res) {
    await connectDB();
    if (req.method !== "POST") {
        return res.status(405).json({
            message: "Method not allowed" 
        });
    }
    try 
    {
        const { name, email, password } = req.body || {};
        if (!name || !email || !password || password.length < 8) 
        {
            return res.status(400).json({
                message: "Name, email and password (8+ characters) required"
            });
        }
        await dbConnect();
        const normalizedEmail = email.trim().toLowerCase();
        const existing = await User.findOne({ email: normalizedEmail });
        if(existing) 
        {
            return res.status(409).json({ message: "Email already registered" });
        }
        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "user"
        });
        return res.status(201).json({
            message: "Registration successful",
            user: { id: user._id, name: user.name, email: user.email }
        });
    }
    catch(error)
    {
        if (error.code === 11000) 
        {
            return res.status(409).json({ message: "Email already registered" });
        }
        return res.status(500).json({ message: "Server error" });
    }
}