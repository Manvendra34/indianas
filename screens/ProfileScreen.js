import React from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from "react-native";

export default function ProfileScreen({ me, myPosts, goCreate }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: me.avatar }} style={styles.avatar} />
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{myPosts.length}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>128</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>94</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>
      <Text style={styles.username}>{me.user}</Text>
      <TouchableOpacity onPress={goCreate} style={styles.newPostBtn}>
        <Text style={styles.newPostText}>New post</Text>
      </TouchableOpacity>
      <FlatList
        data={myPosts}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={{ marginTop: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>No posts yet</Text>}
        renderItem={({ item }) => <Image source={{ uri: item.image }} style={styles.gridImage} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 16 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginRight: 20 },
  stats: { flexDirection: "row", flex: 1, justifyContent: "space-around" },
  statItem: { alignItems: "center" },
  statNum: { fontWeight: "600", fontSize: 15 },
  statLabel: { fontSize: 12, color: "#737373" },
  username: { paddingHorizontal: 16, marginTop: 12, fontWeight: "600", fontSize: 14 },
  newPostBtn: { marginHorizontal: 16, marginTop: 12, borderWidth: 1, borderColor: "#dbdbdb", borderRadius: 6, paddingVertical: 7, alignItems: "center" },
  newPostText: { fontSize: 13, fontWeight: "600" },
  gridImage: { width: "33.3%", aspectRatio: 1, borderWidth: 0.5, borderColor: "#fff" },
  empty: { textAlign: "center", color: "#999", marginTop: 40 },
});
