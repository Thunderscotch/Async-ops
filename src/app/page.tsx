"use client"
import React from "react";
import Image from "next/image";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

    export const isEmpty = (value : any) => {
        if (value == null) return true;
        if (typeof value === 'string' || Array.isArray(value)) return value.length === 0;
        if (typeof value === 'object') return Object.keys(value).length === 0;
        return false;
    }

export default function Home() {
  const [searchItem, setSearchItem] = React.useState("");
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [lastSearch, setLastSearch] = React.useState("");
  const [search, setSearch] = React.useState("");
  const fetchPosts = async (searchItem: string) => {
    try {
      setLoading(true);
      const postsFromStorage = JSON.parse(localStorage.getItem("posts") || "[]");
      if (postsFromStorage.length !== 0) {
        setPosts(postsFromStorage);
        return;
      }
      if (searchItem.length > 0 && lastSearch !== searchItem) {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?q=${searchItem}`);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
          const data = await response.json();
          const filtered = postsFromStorage.filter((post: Post) =>
            post.id !== data.id)
          setPosts([
            ...data,
            ...filtered
          ]);
          console.log("data from api", posts);
          setLastSearch(searchItem);
        }
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      console.log("posts before set", posts);
      setLoading(false);
    }
  }

  console.log("posts outside", posts);
  React.useEffect(() => {
    fetchPosts(searchItem);
  }, [searchItem]);

  React.useEffect(() => {
    if (!isEmpty(posts)) {
      localStorage.setItem("posts", JSON.stringify(posts));
    }
  }, [posts]);
  
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div><input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search for the item" />
      <span><button onClick={() => setSearchItem(search)} style={{ marginLeft: "10px", backgroundColor: "blue", padding: "3px", borderRadius: "5px", color: "white"}}>{!loading ? "search" : "searching..."}</button></span></div>
      {loading ? <p>Loading...</p> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
          {posts.map((post: Post) => (
            <div key={post.id} className="border p-4 rounded shadow hover:shadow-lg transition-shadow">
              <ul>
                <li>
                  <p className="mb-2">ID: {post.id}</p>
                  <h2 className="font-bold mb-2">{post.title}</h2>
                  <p>{post.body}</p>
                </li>
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
