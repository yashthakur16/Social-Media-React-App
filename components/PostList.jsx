import Post from "./Post";
import EmptyHandler from "./EmptyHandler";
import { useLoaderData } from "react-router-dom";

function PostList() {
  let posts = useLoaderData();

  return (
    <>
      {/* {<LoadingSpinner></LoadingSpinner>} */}

      {posts.length === 0 && <EmptyHandler></EmptyHandler>}
      {posts.map((items) => (
        <Post items={items} key={items.title}></Post>
      ))}
    </>
  );
}

export const PostListLoader = () => {
  return fetch("https://dummyjson.com/posts")
    .then((res) => res.json())
    .then((data) => {
      return data.posts;
    });
};

export default PostList;
