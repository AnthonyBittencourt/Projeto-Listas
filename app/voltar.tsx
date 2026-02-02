import dados from "@/assets/constants/mock";
import { Header } from "@/components/header";
import { Item } from "@/components/item";
import { router } from "expo-router";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function apiList() {
  const voltar = () => {
    router.push("/");
  };

  return (
    <SafeAreaView style={s.wrap}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Header image={require("@/assets/images/garrafa.webp")}></Header>
        <View>
          <TouchableOpacity onPress={voltar}>
            <Text style={s.backBtn}>◀️</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={dados}
          renderItem={({ item }) => (
            <Item
              name={` nome: ${item.nome}`}
              image={item.imagem}
              date={` bigode: ${item.bigode}`}
              age={`idade: ${item.idade}`}
            />
          )}
        ></FlatList>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: "#fffae8",
  },

  backBtn: {
    fontSize: 35,
    position: "absolute",
    top: -120,
  },
});
