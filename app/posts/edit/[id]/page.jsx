"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditPostPage() {
    return (
        <Suspense fallback={<p>Loading edit page...</p>}>
            <EditPostForm />
        </Suspense>
    );
}

function EditPostForm() {
    const { id } = useParams();
    const router = useRouter();

    const [form, setForm] = useState({
        title: "",
        slug: "",
        content: "",
        author: "",
    });

    const [message, setMessage] = useState("Loading...");

    // GET SINGLE POST
    useEffect(() => {
        async function loadPost() {
            try {
                const response = await fetch(`/api/posts/${id}`);
                const data = await response.json();

                if (!response.ok) {
                    setMessage(data.message || "Failed to load post");
                    return;
                }

                setForm({
                    title: data.title || "",
                    slug: data.slug || "",
                    content: data.content || "",
                    author: data.author || "",
                });

                setMessage("");
            } catch (error) {
                setMessage("Something went wrong");
            }
        }

        loadPost();
    }, [id]);

    // HANDLE INPUT CHANGE
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    }

    // UPDATE POST
    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("Updating...");

        try {
            const response = await fetch(`/api/posts/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Update failed");
                return;
            }

            setMessage("Post updated successfully!");

            router.push("/posts");

        } catch (error) {
            setMessage("Something went wrong");
        }
    }

    return (
        <main>
            <h1>Edit Post</h1>

            <form onSubmit={handleSubmit}>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter title"
                    required
                />

                <input
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    placeholder="Enter slug"
                    required
                />

                <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    placeholder="Enter content"
                    required
                />

                <input
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    placeholder="Enter author"
                    required
                />

                <button type="submit">
                    Update Post
                </button>
            </form>

            <p>{message}</p>
        </main>
    );
}
