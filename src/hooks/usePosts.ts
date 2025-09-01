import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import apiClient from "../apiClient";
import { setPosts } from "../slices/faceApiSlice";
import type { Post } from "../types";
import { useNotify } from "../utils/useNotify";


// ✅ Fetch posts
export function usePosts() {
    const dispatch = useDispatch();

    return useQuery({
        queryKey: ["posts"],
        queryFn: async (): Promise<Post[]> => {
            const res = await apiClient.get<Post[]>("/posts");
            dispatch(setPosts(res.data || []));
            return res.data;
        },
        retry: false,
    });
}


// ✅ Create post
export function useCreatePost() {
    const queryClient = useQueryClient();
    const notify = useNotify();

    return useMutation({
        mutationFn: async (newPost: Partial<Post>) => {
            const res = await apiClient.post<Post>("/posts", newPost);
            return res.data;
        },
        onSuccess: () => {
            // Refetch posts after creating
            notify.success("Post created successfully")
            queryClient.invalidateQueries({ queryKey: ["posts"] });
        },
    });
}

// ✅ Update post
export function useUpdatePost() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (post: Post) => {
            const res = await apiClient.put<Post>(`/posts/${post.id}`, post);
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] });
        },
    });
}

// ✅ Delete post
export function useDeletePost() {
    const queryClient = useQueryClient();
     const notify = useNotify();
    return useMutation({
        mutationFn: async (id: number) => {
            await apiClient.delete(`/posts/${id}`);
            return id;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            notify.success("Post deleted successfully")
        },
        onError: (error: any) => {
            notify.error("❌ Failed to delete post: " + error.message);
        },
    });
}
