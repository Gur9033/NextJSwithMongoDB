import passport from "@/lib/passport";

export default function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({ message: "Method not allowed" });
    }
    passport.authenticate("jwt", { session: false },(error, user) => 
    {
        if (error) return res.status(500).json({ message: "Server error" });
        if (!user) return res.status(401).json({ message: "Please log in" });

        if (user.role !== "admin") {
            return res.status(403).json({ message: "Access forbidden" });
        }
        
        return res.status(200).json({
            message: "Welcome to the admin dashboard"
        });
    }
)(req, res);
}