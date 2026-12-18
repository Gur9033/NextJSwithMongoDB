import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import bcrypt from "bcrypt";
import User from "@/models/User";
import dbConnect from "@/lib/mongodb";

const cookieExtractor = (req) => {
    if (req?.cookies?.accessToken) return req.cookies.accessToken;
    return null;
};

passport.use("local", new LocalStrategy({
    usernameField: "email", 
    passwordField: "password"
}, 
async (email , password , done) => {
    try
    {
        await dbConnect();
        const user = await User.findOne({
            email: email.toLowerCase()
        }).select("+password");
        if (!user) return done(null, false);
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return done(null, false);
        return done(null, user);
    }
    catch (error)
    {
        return done(error);
    }
}
));

passport.use("jwt",new JwtStrategy({
    jwtFromRequest: ExtractJwt.fromExtractors([
        cookieExtractor,
        ExtractJwt.fromAuthHeaderAsBearerToken()
    ]),
    secretOrKey: process.env.JWT_SECRET
}, async (payload , done) => {
    try
    {
        await dbConnect();
        const user = await User.findById(payload.sub);
        if (!user) return done(null, false);
        return done(null, user);
    }
    catch(error)
    {
        return done(error, false);
    }
}));

export default passport;