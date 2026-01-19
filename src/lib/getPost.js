const getPost = async (id) => {
  const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await data.json();

  if (!data.ok) {
    return { message: "Failed to feth post" };
  }
  return post;
};

export default getPost;
