import { NextResponse } from "next/server"; 
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb"; 
import Post from "@/models/Post";

export async function GET(request, { params }) {  
    try {
        await connectDB();
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ error: "Invalid post ID" }, 
            { status: 400 });
        }

        const post = await Post.findById(id);

        if (!post) {
            return NextResponse.json({ error: "Post not found" }, 
            { status: 404 });
        }

        return NextResponse.json(post, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching post:", error);
        return NextResponse.json({ error: "Failed to fetch post" }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    try {
        await connectDB();
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ error: "Invalid post ID" }, 
            { status: 400 });
        }

        const body = await request.json();

        const { title, slug, content, author } = body;

        if (!title || !slug || !content || !author) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const post = await Post.findByIdAndUpdate(
            id, 
            { title, slug, content, author }, 
            { new: true , runValidators: true}
        );

        return NextResponse.json(post, { status: 200 });

    }
    catch (error) {
        console.error("Error updating post:", error);
        return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {  
    try {
        await connectDB();
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ error: "Invalid post ID" }, 
            { status: 400 });
        }
        const post = await Post.findByIdAndDelete(id);
        if (!post) {
            return NextResponse.json({ error: "Post not found" }, 
            {status: 404 });
        }
        return NextResponse.json({ 
            message: "Post deleted successfully" }, 
            { status: 200 });
    }
    catch (error) {
        console.error("Error deleting post:", error);
        return NextResponse.json({ error: "Failed to delete post" }, 
        { status: 500 });
    }
}