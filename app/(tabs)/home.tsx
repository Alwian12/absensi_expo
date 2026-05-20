import api from "@/src/api/api";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  useEffect(() => {
    const testApi = async () => {
      try {
        const response = await api.get("/");

        console.log("API SUCCESS:", response.data);
      } catch (error) {
        console.error("API ERROR:", error);
      }
    };

    testApi();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
