import AsyncStorage from "@react-native-async-storage/async-storage";

const POSTS_KEY = "indianas:posts";

export const SEED_POSTS = [
  {
    id: "seed1",
    user: "wanderlust.in",
    avatar: "https://i.pravatar.cc/100?img=12",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    caption: "Sunrise over the hills 🌄 #travel",
    likes: 342,
    liked: false,
    saved: false,
    comments: [{ user: "arjun.k", text: "Beautiful! 😍" }],
    ts: Date.now() - 3600000 * 3,
  },
  {
    id: "seed2",
    user: "foodie_diaries",
    avatar: "https://i.pravatar.cc/100?img=33",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    caption: "Homemade butter chicken tonight 🍛",
    likes: 198,
    liked: false,
    saved: false,
    comments: [],
    ts: Date.now() - 3600000 * 7,
  },
];

export async function loadPosts() {
  try {
    const raw = await AsyncStorage.getItem(POSTS_KEY);
    if (raw) return JSON.parse(raw);
    await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(SEED_POSTS));
    return SEED_POSTS;
  } catch (e) {
    return SEED_POSTS;
  }
}

export async function savePosts(posts) {
  try {
    await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  } catch (e) {}
}
