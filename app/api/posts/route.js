import { NextResponse } from "next/server"; 
import { connectDB } from "@/lib/mongodb"; 
import Post from "@/models/Post";

export async function GET() {
    try{
        await connectDB();
        const posts = await Post.find({});
        return NextResponse.json(posts);
    }
    catch (error) {
        console.error("Error fetching posts:", error);
        return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
    }
}

export async function POST(request) {  try {
        await connectDB();
        const body= await request.json();
        const { title,slug, author, content } = body;

        if(!title || !slug || !author || !content) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const post = await Post.create({ title, slug, author, content });
        return NextResponse.json(post, { status: 201 });
    }
    catch (error) {
        console.error("Error creating post:", error);
        return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
    }
}
