import React from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, PlusSquare } from "lucide-react-native";
import { timeAgo } from "../utils";

const STORIES_DUMMY = ["riya_", "arjun.k", "neha_xo", "vikram.s", "pooja__", "dev_yt"];

export default function HomeScreen({ posts, me, toggleLike, toggleSave, openComments, goCreate, openStory }) {
  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesRow}>
          <TouchableOpacity onPress={goCreate} style={styles.storyItem}>
            <View style={[styles.storyAvatarWrap, styles.addStoryWrap]}>
              <PlusSquare size={20} color="#737373" />
            </View>
            <Text style={styles.storyLabel}>Your story</Text>
          </TouchableOpacity>
          {STORIES_DUMMY.map((s, i) => (
            <TouchableOpacity key={s} onPress={() => openStory(s)} style={styles.storyItem}>
              <View style={styles.storyRing}>
                <Image source={{ uri: `https://i.pravatar.cc/100?img=${i + 20}` }} style={styles.storyAvatar} />
              </View>
              <Text style={styles.storyLabel} numberOfLines={1}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      }
      renderItem={({ item: post }) => (
        <View style={styles.postCard}>
          <View style={styles.postHeader}>
            <View style={styles.row}>
              <Image source={{ uri: post.avatar }} style={styles.avatar} />
              <Text style={styles.username}>{post.user}</Text>
            </View>
            <MoreHorizontal size={18} color="#737373" />
          </View>

          <TouchableOpacity activeOpacity={1} onPress={() => !post.liked && toggleLike(post.id)} delayPressIn={0}>
            <Image source={{ uri: post.image }} style={styles.postImage} />
          </TouchableOpacity>

          <View style={styles.actionsRow}>
            <View style={styles.row}>
              <TouchableOpacity onPress={() => toggleLike(post.id)} style={{ marginRight: 16 }}>
                <Heart size={24} color={post.liked ? "#ED4956" : "#000"} fill={post.liked ? "#ED4956" : "none"} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openComments(post.id)} style={{ marginRight: 16 }}>
                <MessageCircle size={24} color="#000" />
              </TouchableOpacity>
              <Send size={22} color="#000" />
            </View>
            <TouchableOpacity onPress={() => toggleSave(post.id)}>
              <Bookmark size={22} color="#000" fill={post.saved ? "#000" : "none"} />
            </TouchableOpacity>
          </View>

          <Text style={styles.likesText}>{post.likes.toLocaleString()} likes</Text>
          <Text style={styles.captionText}>
            <Text style={styles.username}>{post.user} </Text>
            {post.caption}
          </Text>
          {post.comments.length > 0 && (
            <TouchableOpacity onPress={() => openComments(post.id)}>
              <Text style={styles.viewComments}>
                View {post.comments.length} comment{post.comments.length > 1 ? "s" : ""}
              </Text>
            </TouchableOpacity>
          )}
          <Text style={styles.timeText}>{timeAgo(post.ts)} ago</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  storiesRow: { paddingVertical: 10, paddingLeft: 12, borderBottomWidth: 1, borderColor: "#f0f0f0" },
  storyItem: { alignItems: "center", marginRight: 12, width: 64 },
  storyAvatarWrap: { width: 56, height: 56, borderRadius: 28, justifyContent: "center", alignItems: "center" },
  addStoryWrap: { backgroundColor: "#f0f0f0", borderWidth: 2, borderColor: "#e5e5e5" },
  storyRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F56040",
    justifyContent: "center",
    alignItems: "center",
    padding: 2,
  },
  storyAvatar: { width: "100%", height: "100%", borderRadius: 26, borderWidth: 2, borderColor: "#fff" },
  storyLabel: { fontSize: 10, color: "#444", marginTop: 4, textAlign: "center" },
  postCard: { borderBottomWidth: 1, borderColor: "#f0f0f0", paddingBottom: 6 },
  postHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 12, paddingVertical: 10 },
  avatar: { width: 32, height: 32, borderRadius: 16, marginRight: 10 },
  username: { fontSize: 13, fontWeight: "600" },
  postImage: { width: "100%", aspectRatio: 1, backgroundColor: "#f0f0f0" },
  actionsRow: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 12, paddingTop: 10 },
  likesText: { fontSize: 13, fontWeight: "600", paddingHorizontal: 12, paddingTop: 6 },
  captionText: { fontSize: 13, paddingHorizontal: 12, paddingTop: 2 },
  viewComments: { fontSize: 13, color: "#8e8e8e", paddingHorizontal: 12, paddingTop: 4 },
  timeText: { fontSize: 10, color: "#8e8e8e", paddingHorizontal: 12, paddingTop: 4, textTransform: "uppercase" },
});
