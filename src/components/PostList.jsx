import PostCard from "./PostCard";
import useFetch from "../hooks/useFetch";

function PostList(){

    const {data, loading, error} = useFetch("https://jsonplaceholder.typicode.com/posts");

    console.log(data);

    if (loading) return <p>Loading ...</p> 
    if (error) return <p>error X</p>

    return (
        <div>
            <h2>Posts</h2>

            {data && data.map(post => (
                <PostCard
                    key = {post.id}
                    title={post.title}
                    body={post.body}
                />
            ))}
        </div>
    );
}

export default PostList;