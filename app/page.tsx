import Link from "next/link";

export default function HomePage() {
    return (
        <main>
            <h1>My Blog</h1>
            <p>Learn CRUD with Next.js and MongoDB.</p>
            <Link href="/posts">View Posts</Link>
        </main>
    );
}