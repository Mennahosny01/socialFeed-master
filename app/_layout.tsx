// import { Stack } from "expo-router";

// export default function RootLayout() {
//   return <Stack
//     screenOptions={{
//       headerStyle: {
//         backgroundColor: '#5db2cdff',
//       },
//       headerTintColor: '#fff',
//       headerTitleStyle: {
//         fontWeight: 'bold',
//       },
//     }}>
   
//   <Stack.Screen name="index"></Stack.Screen>
//   <Stack.Screen name="splash"></Stack.Screen>
//    <Stack.Screen name="register"></Stack.Screen>
//    <Stack.Screen name="login"></Stack.Screen>
//      <Stack.Screen name="(tabs)" options={{ headerShown: false }}></Stack.Screen>
//   </Stack>
// }
import { Slot } from "expo-router";
import { SafeAreaView, StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <SafeAreaView style={styles.container}>
      <Slot /> 
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
