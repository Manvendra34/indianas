import React from "react";
import { Modal, View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { ChevronLeft } from "lucide-react-native";

export default function StoryModal({ visible, username, onClose }) {
  return (
    <Modal visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Image source={{ uri: "https://i.pravatar.cc/100?img=20" }} style={styles.avatar} />
          <Text style={styles.username}>{username}</Text>
        </View>
        <View style={styles.body}>
          <Text style={styles.placeholder}>Story content placeholder</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingTop: 50, gap: 10 },
  avatar: { width: 28, height: 28, borderRadius: 14, marginLeft: 8 },
  username: { color: "#fff", fontWeight: "600", marginLeft: 8 },
  body: { flex: 1, justifyContent: "center", alignItems: "center" },
  placeholder: { color: "rgba(255,255,255,0.4)" },
});
