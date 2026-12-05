import { createContext, useContext, useMemo, useState } from "react";
import { faker } from "@faker-js/faker/locale/en";

const SAADI_POSTS = [
  { title: "Remote state is not app state", body: "Server data lives in React Query or a Server Component. useState is for the UI." },
  { title: "Derive, don't duplicate", body: "If a value can be computed from props or state, compute it during render." },
  { title: "Keys reset state", body: "Change a component's key and React remounts it with fresh state. Handy for forms." },
  { title: "Effects are for syncing", body: "Responding to a click? Use the handler. Talking to the outside world? Use an effect." },
  { title: "Push 'use client' to the leaves", body: "Keep pages as Server Components and make only the interactive bits client components." },
];

function createRandomPost() {
  return {
    title: `${faker.hacker.adjective()} ${faker.hacker.noun()}`,
    body: faker.hacker.phrase(),
  };
}

// 1) CREATE A CONTEXT
const PostContext = createContext();

function PostProvider({ children }) {
  const [posts, setPosts] = useState(() => [
    ...SAADI_POSTS,
    ...Array.from({ length: 25 }, () => createRandomPost()),
  ]);
  const [searchQuery, setSearchQuery] = useState("");

  // Derived state. These are the posts that will actually be displayed
  const searchedPosts =
    searchQuery.length > 0
      ? posts.filter((post) =>
          `${post.title} ${post.body}`
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        )
      : posts;

  function handleAddPost(post) {
    setPosts((posts) => [post, ...posts]);
  }

  function handleClearPosts() {
    setPosts([]);
  }

  const value = useMemo(() => {
    return {
      posts: searchedPosts,
      onAddPost: handleAddPost,
      onClearPosts: handleClearPosts,
      searchQuery,
      setSearchQuery,
    };
  }, [searchedPosts, searchQuery]);

  return (
    // 2) PROVIDE VALUE TO CHILD COMPONENTS
    <PostContext.Provider value={value}>{children}</PostContext.Provider>
  );
}

function usePosts() {
  const context = useContext(PostContext);
  if (context === undefined)
    throw new Error("PostContext was used outside of the PostProvider");
  return context;
}

export { PostProvider, usePosts };
