import React, { useState } from "react";
import { View, TextInput, FlatList, Text, StyleSheet, Image } from "react-native";
import { usePostStore, Post } from "../store/postStore";

export default function Search() {
  const { posts } = usePostStore();
  const [query, setQuery] = useState("");

  const filteredPosts = posts.filter(
    (post) =>
      post.text.toLowerCase().includes(query.toLowerCase()) ||
      post.user.name.toLowerCase().includes(query.toLowerCase())
  );

  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.postContainer}>
      <View style={styles.header}>
        <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
        <Text style={styles.userName}>{item.user.name}</Text>
      </View>
      <Text style={styles.body}>{item.text}</Text>
      {item.image && <Image source={{ uri: item.image }} style={styles.postImage} />}
    </View>
  );

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search posts or users..."
        style={styles.input}
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderPost}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f0f2f5" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 10 },
  postContainer: { backgroundColor: "#fff", borderRadius: 10, padding: 10, marginBottom: 15 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  userName: { fontWeight: "700", fontSize: 16 },
  body: { marginBottom: 10, fontSize: 14, color: "#333" },
  postImage: { width: "100%", height: 200, borderRadius: 10 },
});
