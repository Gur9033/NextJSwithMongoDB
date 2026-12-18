import jwt from "jsonwebtoken";
import passport from "@/lib/passport";

export default function handler(req, res) {
    if (req.method !== "POST") 
    {
        return res.status(405).json({ message: "Method not allowed" });
    }
    passport.authenticate("local", { session: false }, (error, user) => {
        if (error) return res.status(500).json({ message: "Server error" });
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        const token = jwt.sign(
            { sub: user._id.toString(), role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );
        res.setHeader("Set-Cookie",`accessToken=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=3600; ${process.env.NODE_ENV === "production" ? "Secure;" : ""}`
        );
        return res.status(200).json({
            message: "Login successful",
            user: { id: user._id, name: user.name, role: user.role }
        });
    })(req, res);
}