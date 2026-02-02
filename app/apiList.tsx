import dados from "@/assets/constants/mock2";
import { Item2 } from "@/components/item";
import { router } from "expo-router";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function List() {
  const voltar = () => {
    router.push("/");
  };

  return (
    <>
      <SafeAreaView style={s.wrap}>
        <TouchableOpacity onPress={voltar}>
          <Text style={s.backBtn}>◀️</Text>
        </TouchableOpacity>
        <ScrollView>
          <FlatList
            data={dados}
            renderItem={({ item }) => (
              <Item2
                name2={item.nome}
                cap={`Capacidade: ${item.capacidade}`}
                image2={item.imagem}
              />
            )}
          ></FlatList>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const s = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: "#fffae8",
  },

  backBtn: {
    fontSize: 30,
    padding: 10,
  },
});
