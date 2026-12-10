"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPostPage() {
    const router = useRouter();

    const [form, setForm] = useState({
        title: "",
        slug: "",
        author: "",
        content: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch("/api/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || data.message || "Failed to create post"
                );
            }

            router.push("/posts");
            router.refresh();

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="max-w-xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">
                Create New Post
            </h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
            >
                <label>Title</label>
                <input
                    className="border rounded p-3"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter title"
                    required
                />

                <label>Slug</label>
                <input
                    className="border rounded p-3"
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    placeholder="my-first-post"
                    required
                />

                <label>Author</label>
                <input
                    className="border rounded p-3"
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    placeholder="Enter author name"
                    required
                />

                <label>Content</label>
                <textarea
                    className="border rounded p-3"
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    placeholder="Write your post"
                    rows={6}
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white rounded p-3 cursor-pointer disabled:opacity-50"
                >
                    {loading ? "Creating..." : "Create Post"}
                </button>

                {message && (
                    <p className="text-red-600">
                        {message}
                    </p>
                )}
            </form>
        </main>
    );
}