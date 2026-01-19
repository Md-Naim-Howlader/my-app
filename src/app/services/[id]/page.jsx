import getPost from "@/lib/getPost";
import { notFound } from "next/navigation";

export default async function ServiceDetail({ params }) {
  const { id } = await params;
  const post = await getPost(id);
  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-bold">Product id is: {id}</h1>
      <p className="mt-4 text-gray-600">{post.title}</p>
      <p className="mt-4 text-gray-600">{post.body}</p>
    </div>
  );
}
