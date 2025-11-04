import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
export default function Profile() {
  const [userData, setUserData] = useState<any>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await AsyncStorage.getItem("userData");
        const image = await AsyncStorage.getItem("profileImage");
        if (data) setUserData(JSON.parse(data));
        if (image) setProfileImage(image);
      } catch (err) {
        console.log(err);
      }
    };
    loadData();
  }, []);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permission required", "You need to allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled && result.assets[0].uri) {
      setProfileImage(result.assets[0].uri);
      await AsyncStorage.setItem("profileImage", result.assets[0].uri);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userData");
    router.replace("/login");
  };

  if (!userData) return <Text style={{ textAlign: "center", marginTop: 50 }}>Loading...</Text>;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={pickImage}>
        <Image
          source={
            profileImage
              ? { uri: profileImage }
              : require("../../assets/images/logo.png")
          }
          style={styles.avatar}
        />
        <Text style={styles.changePic}>Change Profile Picture</Text>
      </TouchableOpacity>


      <Text style={styles.name}>{userData.name}</Text>
      <Text style={styles.info}>Email: {userData.email}</Text>
      <Text style={styles.info}>Gender: {userData.gender}</Text>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20, backgroundColor: "#f5f7fa" },
  avatar: { width: 120, height: 120, borderRadius: 60, marginTop: 30 },
  changePic: { color: "#4bc0e3", marginTop: 8, marginBottom: 20 },
  name: { fontSize: 26, fontWeight: "700", color: "#333", marginBottom: 10 },
  info: { fontSize: 16, color: "#555", marginBottom: 5 },
  logoutBtn: { marginTop: 40, backgroundColor: "#4bc0e3", paddingVertical: 12, paddingHorizontal: 40, borderRadius: 10 },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});