import { View, Text } from "react-native"
import React, { useEffect, useState } from "react"
import { StyleSheet } from "react-native/types_generated/index"
import { setStatusBarBackgroundColor } from "expo-status-bar"
import { FlatList } from "react-native/types_generated/Libraries/Animated/AnimatedExports"
import { TouchableOpacity } from "react-native/types_generated/index"
import { db } from "../config/firebaseConfig"
import { collection, getDocs } from "firebase/firestore"

const HomeScreen = ({ navigation }) => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const snapshot = await getDocs(collection(db, "cursos"))
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCourses(data)
      } catch (error) {
        console.error("Erro ao buscar cursos: ", error)
        setError("Erro ao buscar cursos.")
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
  }, [])

  const items = [
    {
      id: "1",
      name: "curso de react native",
      description: "Aprenda a Criar Apps Para Android e IOS",
    },
    {
      id: "2",
      name: "curso de JAVA spring boot",
      description: "Construa APIs Robustas com Java Spring",
    },
    { id: "3", name: "curso de aws", description: "Domine os Serviços da AWS" },
    {
      id: "4",
      name: "curso de python",
      description: "Analise Dados com Python",
    },
  ];

  const goToDetailsScreen = (course) => {
    navigation.navigate("Details", { course })
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Cursos Dispiníveis</Text>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => goToDetailsScreen(item)}
          >
            <Text style={styles.itemTitle}> {item.name}</Text>
            <Text style={styles.itemDescription}></Text>
          </TouchableOpacity>
        )}
      ></FlatList>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, setStatusBarBackgroundColor: "#f5f5f5" },
  title: { fontSize: 22, fontWeigth: "bold", marginBotton: 20 },
  itemContainer: {
    backGroundColor: "#fff",
    padding: 15,
    marginBotton: 10,
    borderRadius: 8,
    elevation: 2,
  },
  itemTitle: { fontSize: 18, fontWeigth: "bold" },
  itemDescription: { fontSize: 14, color: "#555" },
});

export default HomeScreen
