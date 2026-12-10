
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";

async function PostsList() {

    // Wait until the request comes in
    await connection();

    // Connect MongoDB
    await connectDB();

    // Fetch all posts
    const posts = await Post.find({}).sort({
        createdAt: -1,
    });

    return (
        <div className="space-y-4">
            {posts.length === 0 && (
                <p>No posts found. Create your first post.</p>
            )}

            {posts.map((post) => (
                <article
                    key={post._id.toString()}
                    className="border rounded-lg p-4"
                >
                    <h2 className="text-xl font-bold">
                        {post.title}
                    </h2>

                    <p>{post.content}</p>
                    <p>Author: {post.author}</p>

                    <Link
                        href={`/posts/edit/${post._id}`}
                        className="text-blue-600 underline"
                    >
                        Edit Post
                    </Link>
                </article>
            ))}
        </div>
    );
}

export default function PostsPage() {
    return (
        <main className="max-w-3xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                All Posts
            </h1>

            <Link
                href="/posts/new"
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded mb-6"
            >
                Create Post
            </Link>

            <Suspense fallback={<p>Loading posts...</p>}>
                <PostsList />
            </Suspense>

        </main>
    );
}
