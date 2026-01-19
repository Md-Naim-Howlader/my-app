import getAllPosts from "@/lib/getAllPosts";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Services = async () => {
  const posts = await getAllPosts();
  return (
    <div>
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-center mt-3">Services Page</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6"
            >
              <h3 className="text-lg font-semibold mb-2">{post.title}</h3>

              {/* <p className="text-gray-600 text-sm">{post.body}</p> */}
              {/* <img className="w-7xl" src={post.thumbnail} alt={post.title} /> */}

              <div>
                <Link
                  href={`/services/${post.id}`}
                  className="bg-blue-500 py-2 px-3 rounded text-white cursor-pointer inline-block mt-3"
                >
                  See Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
