import { createContext, useReducer } from "react";
import PostList from "../components/PostList";   // ✔ Correct import

export const PostListContext = createContext({
  postList: [],
  addPost: () => {},
  addInitialPosts: () => {},
  deletePost: () => {},
});

// ---------------- Reducer ----------------
const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;

  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (post) => post.id !== action.payload.postId
    );
  } else if (action.type === "ADD_INITIAL_POSTS") {
    newPostList = action.payload.posts; // API posts already correct
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currPostList];
  }

  return newPostList;
};

// ---------------- Provider Component ----------------
const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    // FIX: reactions always object
    const formattedReactions =
      typeof reactions === "number"
        ? { likes: reactions, dislikes: 0 }
        : reactions;

    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: postTitle,
        body: postBody,
        reactions: formattedReactions,
        userId,
        tags,
      },
    });
  };

  const addInitialPosts = (posts) => {
    dispatchPostList({
      type: "ADD_INITIAL_POSTS",
      payload: { posts },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: { postId },
    });
  };

  return (
    <PostListContext.Provider
      value={{
        postList,
        addPost,
        addInitialPosts,
        deletePost,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

// ---------------- Default Posts (Corrected) ----------------
export const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Going to Mumbai",
    body: "Hi Friends, I am going to Mumbai for my vacations. Hope to enjoy a lot.",
    reactions: { likes: 7, dislikes: 0 },   // ✔ FIXED object
    userId: "user-9",
    tags: ["vacation", "Mumbai", "Enjoying"],
  },
  {
    id: "2",
    title: "I cracked a job",
    body: "4 saal ki masti k baad bhi pass ho gaye. Hard to believe.",
    reactions: { likes: 12, dislikes: 0 },  // ✔ FIXED object
    userId: "user-12",
    tags: ["Graduating", "unbelievable"],
  },
];

export default PostListProvider;
