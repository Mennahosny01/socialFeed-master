import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Heart, MessageCircle } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { usePostStore } from "../store/postStore";

export default function Home() {
  const { posts, getAllPosts, likePost, addComment, searchPosts } = usePostStore();
  const [query, setQuery] = useState("");
  const [commentText, setCommentText] = useState<{ [key: number]: string }>({});
  const router = useRouter();

  useEffect(() => {
    getAllPosts();
  }, []);

  const displayedPosts = query ? searchPosts(query) : posts;

  const handleLogout = async () => {
    await AsyncStorage.removeItem("isLoggedIn");
    router.replace("/login");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f0f2f5", padding: 10 }}>

      {/*  Search */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search posts..."
        value={query}
        onChangeText={setQuery}
      />

      {/*  Posts */}
      <FlatList
        data={displayedPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.postContainer}>
            <View style={styles.userRow}>
              <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
              <Text style={styles.userName}>{item.user.name}</Text>
            </View>

            <Text style={styles.postText}>{item.text}</Text>

            {item.image && <Image source={{ uri: item.image }} style={styles.postImage} />}

       
            <View style={styles.actionsRow}>
              <TouchableOpacity onPress={() => likePost(item.id)} style={styles.likeButton}>
                <Heart
                  color={item.liked ? "red" : "gray"}
                  width={24}
                  height={24}
                  fill={item.liked ? "red" : "none"}
                />
                <Text style={{ marginLeft: 5 }}>{item.likes}</Text>
              </TouchableOpacity>

              <View style={styles.commentIcon}>
                <MessageCircle color="#555" width={22} height={22} />
              </View>
            </View>

         
            <View style={styles.commentRow}>
              <TextInput
                style={styles.commentInput}
                placeholder="Write a comment..."
                value={commentText[item.id] || ""}
                onChangeText={(text) => setCommentText({ ...commentText, [item.id]: text })}
              />
              <TouchableOpacity
                style={styles.commentButton}
                onPress={() => {
                  addComment(item.id, commentText[item.id] || "");
                  setCommentText({ ...commentText, [item.id]: "" });
                }}
              >
                <Text style={{ color: "#fff" }}>Comment</Text>
              </TouchableOpacity>
            </View>

            {/*  Display Comments */}
            {item.comments.length > 0 && (
              <View style={styles.commentsSection}>
                {item.comments.map((c) => (
                  <View key={c.id} style={styles.commentBox}>
                    <Text style={styles.commentText}>{c.text}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  logoutButton: { flexDirection: "row", alignItems: "center" },
  logoutText: { color: "#fff", marginLeft: 5, fontWeight: "600" },
  searchInput: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 10, backgroundColor: "#fff" },
  postContainer: { backgroundColor: "#fff", borderRadius: 10, padding: 10, marginBottom: 10 },
  userRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  userName: { fontWeight: "bold", fontSize: 15 },
  postText: { marginBottom: 5, fontSize: 14 },
  postImage: { width: "100%", height: 200, borderRadius: 10, marginBottom: 5 },
  actionsRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  likeButton: { flexDirection: "row", alignItems: "center", marginRight: 20 },
  commentIcon: { flexDirection: "row", alignItems: "center" },
  commentRow: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  commentInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 5, backgroundColor: "#f9f9f9" },
  commentButton: { backgroundColor: "#4bc0e3", padding: 8, borderRadius: 8, marginLeft: 5 },
  commentsSection: { marginTop: 8 },
  commentBox: {
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    padding: 8,
    marginVertical: 3,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  commentText: { fontSize: 13, color: "#333" },
});
