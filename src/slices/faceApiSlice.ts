import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Post } from "../types";

interface PostState {
  posts: Post[];
}

const initialState: PostState = {
  posts: [],
};

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost: (state, action: PayloadAction<Post>) => {
      state.posts.push(action.payload);
    },
    setPosts: (state, action: PayloadAction<Post[]>) => {
      state.posts = action.payload;
    },
  },
});

export const { addPost, setPosts } = postSlice.actions;
export default postSlice.reducer;
