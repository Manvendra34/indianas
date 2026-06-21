import React, { useState, useEffect } from "react";
import { SafeAreaView, View, Text, StyleSheet, StatusBar } from "react-native";
import { Heart } from "lucide-react-native";

import HomeScreen from "./screens/HomeScreen";
import CreateScreen from "./screens/CreateScreen";
import ProfileScreen from "./screens/ProfileScreen";
import CommentsModal from "./components/CommentsModal";
import StoryModal from "./components/StoryModal";
import BottomNav from "./components/BottomNav";
import { loadPosts, savePosts } from "./storage";

const ME = { user: "you", avatar: "https://i.pravatar.cc/100?img=68" };

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("home");
  const [activeComment, setActiveComment] = useState(null);
  const [storyView, setStoryView] = useState(null);

  useEffect(() => {
    (async () => {
      const data = await loadPosts();
      setPosts(data);
      setLoading(false);
    })();
  }, []);

  const persist = (next) => {
    setPosts(next);
    savePosts(next);
  };

  const toggleLike = (id) => {
    persist(
      posts.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  };

  const toggleSave = (id) => {
    persist(posts.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p)));
  };

  const addComment = (text) => {
    if (!activeComment) return;
    persist(
      posts.map((p) =>
        p.id === activeComment ? { ...p, comments: [...p.comments, { user: ME.user, text }] } : p
      )
    );
  };

  const createPost = ({ image, caption }) => {
    if (!image.trim()) return;
    const post = {
      id: "p" + Date.now(),
      user: ME.user,
      avatar: ME.avatar,
      image,
      caption,
      likes: 0,
      liked: false,
      saved: false,
      comments: [],
      ts: Date.now(),
    };
    persist([post, ...posts]);
    setTab("home");
  };

  const myPosts = posts.filter((p) => p.user === ME.user);
  const activePost = posts.find((p) => p.id === activeComment);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={{ color: "#999" }}>Loading…</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.app}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>Indianas</Text>
        <Heart size={22} color="#000" />
      </View>

      <View style={{ flex: 1 }}>
        {tab === "home" && (
          <HomeScreen
            posts={posts}
            me={ME}
            toggleLike={toggleLike}
            toggleSave={toggleSave}
            openComments={setActiveComment}
            goCreate={() => setTab("create")}
            openStory={setStoryView}
          />
        )}
        {tab === "create" && <CreateScreen onShare={createPost} />}
        {tab === "profile" && <ProfileScreen me={ME} myPosts={myPosts} goCreate={() => setTab("create")} />}
      </View>

      <BottomNav tab={tab} setTab={setTab} avatar={ME.avatar} />

      <CommentsModal
        visible={!!activeComment}
        post={activePost}
        me={ME}
        onClose={() => setActiveComment(null)}
        onAdd={addComment}
      />

      <StoryModal visible={!!storyView} username={storyView} onClose={() => setStoryView(null)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
  },
  logo: { fontSize: 22, fontWeight: "700", fontFamily: "Georgia" },
});
