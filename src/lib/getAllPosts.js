const getAllPosts = async () => {
  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await data.json();

  if (!data.ok) {
    return { message: "Failed to feth posts" };
  }
  return posts;
};

export default getAllPosts;
