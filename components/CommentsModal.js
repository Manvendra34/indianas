import React, { useState } from "react";
import { Modal, View, Text, TextInput, TouchableOpacity, Image, FlatList, StyleSheet } from "react-native";
import { X } from "lucide-react-native";

export default function CommentsModal({ visible, post, me, onClose, onAdd }) {
  const [text, setText] = useState("");

  if (!post) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Comments</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <X size={18} color="#000" />
            </TouchableOpacity>
          </View>
          <FlatList
            data={post.comments}
            keyExtractor={(_, i) => String(i)}
            contentContainerStyle={{ padding: 16, flexGrow: 1 }}
            ListEmptyComponent={<Text style={styles.empty}>No comments yet</Text>}
            renderItem={({ item }) => (
              <Text style={styles.comment}>
                <Text style={styles.commentUser}>{item.user} </Text>
                {item.text}
              </Text>
            )}
          />
          <View style={styles.inputRow}>
            <Image source={{ uri: me.avatar }} style={styles.avatar} />
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Add a comment..."
              style={styles.input}
              onSubmitEditing={() => {
                if (text.trim()) {
                  onAdd(text);
                  setText("");
                }
              }}
            />
            <TouchableOpacity
              onPress={() => {
                if (text.trim()) {
                  onAdd(text);
                  setText("");
                }
              }}
            >
              <Text style={styles.postBtn}>Post</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
  sheet: { backgroundColor: "#fff", borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: "70%" },
  header: { flexDirection: "row", justifyContent: "center", paddingVertical: 12, borderBottomWidth: 1, borderColor: "#f0f0f0" },
  title: { fontWeight: "600", fontSize: 14 },
  closeBtn: { position: "absolute", right: 12, top: 10 },
  empty: { textAlign: "center", color: "#999", marginTop: 30 },
  comment: { fontSize: 13, marginBottom: 8 },
  commentUser: { fontWeight: "600" },
  inputRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 10, borderTopWidth: 1, borderColor: "#f0f0f0" },
  avatar: { width: 28, height: 28, borderRadius: 14, marginRight: 8 },
  input: { flex: 1, fontSize: 13 },
  postBtn: { color: "#0095F6", fontWeight: "600", fontSize: 13 },
});
