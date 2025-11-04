// 
import { create } from "zustand";

export interface Comment {
  id: number;
  text: string;
}

export interface Post {
  id: number;
  text: string;
  image?: string;
  likes: number;
  liked: boolean;
  comments: Comment[];
  user: {
    name: string;
    avatar: string;
  };
}

interface PostState {
  posts: Post[];
  getAllPosts: () => Promise<void>;
  likePost: (id: number) => void;
  addComment: (id: number, text: string) => void;
  searchPosts: (query: string) => Post[]; // ✅ أضفناها هنا
}

export const usePostStore = create<PostState>((set, get) => ({
  posts: [],

  getAllPosts: async () => {
    const res = await fetch("https://dummyjson.com/posts");
    const data = await res.json();

    const updatedPosts = data.posts.slice(0, 10).map((p: any) => ({
      id: p.id,
      text: p.body,
      image: `https://picsum.photos/400/30${p.id}`,
      likes: Math.floor(Math.random() * 200),
      liked: false,
      comments: [],
      user: {
        name: `User ${p.id}`,
        avatar: `https://randomuser.me/api/portraits/women/${p.id}.jpg`,
      },
    }));

    set({ posts: updatedPosts });
  },

  likePost: (id: number) => {
    const updatedPosts = get().posts.map((p) =>
      p.id === id
        ? {
            ...p,
            liked: !p.liked,
            likes: p.liked ? p.likes - 1 : p.likes + 1,
          }
        : p
    );
    set({ posts: updatedPosts });
  },

  addComment: (id: number, text: string) => {
    if (!text.trim()) return;
    const updatedPosts = get().posts.map((p) =>
      p.id === id
        ? {
            ...p,
            comments: [...p.comments, { id: Date.now(), text }],
          }
        : p
    );
    set({ posts: updatedPosts });
  },

  searchPosts: (query: string) => {
    const lowerQuery = query.toLowerCase();
    return get().posts.filter(
      (p) =>
        p.text.toLowerCase().includes(lowerQuery) ||
        p.user.name.toLowerCase().includes(lowerQuery)
    );
  },
}));
