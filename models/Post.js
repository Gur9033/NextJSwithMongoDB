import mongoose from "mongoose";
const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        content: {
            type: String,
            required: true,
        },
        author: {
            type: String,
            required: true,
            trim: true,
        },
    },

    {
        timestamps: true,
    }
);
const Post =  mongoose.models.Post || mongoose.model("Post", postSchema);
export default Post;