import { usePosts, useCreatePost, useDeletePost } from "./hooks/usePosts";
import { useSelector } from "react-redux";
import { type RootState } from "./store";

function App() {
  const { isLoading, isError, error } = usePosts();
  const createPost = useCreatePost();
  const deletePost = useDeletePost();
  const reduxPosts = useSelector((state: RootState) => state.postAPI.posts);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {(error as Error).message}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📌 Posts</h1>

      {/* Create Post Button */}
      <div style={{width: "100%"}}>
        <button
          onClick={() =>
            createPost.mutate({
              title: "Redux Stored Post",
              body: "Hello Redux",
              userId: 1,
            })
          }
          className="bg-blue-500 text-white px-4 py-2 rounded-md mb-4"  
          style={{float: "right"}}
        >
          ➕ Create Post
        </button>
      </div>

      {/* Table of posts */}
      <h2 className="text-xl font-semibold mb-2">Redux Posts</h2>
      <table className="border border-gray-300 w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Title</th>
            <th className="border p-2">Body</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {reduxPosts.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center p-2">
                No posts created yet
              </td>
            </tr>
          ) : (
            reduxPosts.map((post) => (
              <tr key={post.id}>
                <td className="border p-2">{post.id}</td>
                <td className="border p-2">{post.title}</td>
                <td className="border p-2">{post.body}</td>
                <td>
                  <button onClick={() => deletePost.mutate(post.id)}>Delete post</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
