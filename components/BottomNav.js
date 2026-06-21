import React from "react";
import { View, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Home, Search, PlusSquare, Heart } from "lucide-react-native";

export default function BottomNav({ tab, setTab, avatar }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setTab("home")}>
        <Home size={24} color={tab === "home" ? "#000" : "#a3a3a3"} />
      </TouchableOpacity>
      <TouchableOpacity>
        <Search size={24} color="#a3a3a3" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setTab("create")}>
        <PlusSquare size={24} color={tab === "create" ? "#000" : "#a3a3a3"} />
      </TouchableOpacity>
      <TouchableOpacity>
        <Heart size={24} color="#a3a3a3" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setTab("profile")}>
        <Image
          source={{ uri: avatar }}
          style={[styles.avatar, tab === "profile" && styles.avatarActive]}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#f0f0f0",
  },
  avatar: { width: 24, height: 24, borderRadius: 12 },
  avatarActive: { borderWidth: 2, borderColor: "#000" },
});
