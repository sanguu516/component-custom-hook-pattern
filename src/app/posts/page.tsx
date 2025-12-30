import { PostListBoard } from "@/widgets/post-list-board";

export default function PostsPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          FSD Board Example
        </h1>
        <p className="mt-4 text-xl text-gray-600">
          Built with Next.js App Router, TanStack Query, and FSD Architecture.
        </p>
      </div>

      <PostListBoard />
    </main>
  );
}
