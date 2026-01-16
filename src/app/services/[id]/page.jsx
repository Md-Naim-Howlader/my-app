import { notFound } from "next/navigation";

export default async function ServiceDetail({ params }) {
  const { id } = await params;
  const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await data.json();
  const { title, body } = post;

  if (!data.ok) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-4 text-gray-600">{body}</p>
    </div>
  );
}
