import React, { useState } from "react";
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function CreateScreen({ onShare }) {
  const [image, setImage] = useState("");
  const [caption, setCaption] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New post</Text>
      <TextInput
        value={image}
        onChangeText={setImage}
        placeholder="Paste image URL"
        style={styles.input}
        autoCapitalize="none"
      />
      {image ? <Image source={{ uri: image }} style={styles.preview} /> : null}
      <TextInput
        value={caption}
        onChangeText={setCaption}
        placeholder="Write a caption..."
        style={[styles.input, { height: 80, textAlignVertical: "top" }]}
        multiline
      />
      <TouchableOpacity
        disabled={!image.trim()}
        onPress={() => {
          onShare({ image, caption });
          setImage("");
          setCaption("");
        }}
        style={[styles.button, !image.trim() && styles.buttonDisabled]}
      >
        <Text style={styles.buttonText}>Share</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 12,
  },
  preview: { width: "100%", aspectRatio: 1, borderRadius: 8, marginBottom: 12, backgroundColor: "#f0f0f0" },
  button: { backgroundColor: "#0095F6", borderRadius: 8, paddingVertical: 12, alignItems: "center" },
  buttonDisabled: { backgroundColor: "#dbdbdb" },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
});
