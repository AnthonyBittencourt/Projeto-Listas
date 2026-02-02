import { Header } from "@/components/header";
import { router } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomePage() {
  const visit = () => {
    router.push("/voltar");
  };

  const visit2 = () => {
    router.push("/apiList");
  };

  return (
    <SafeAreaView style={s.wrap}>
      <Header image={require("@/assets/images/banner.png")}></Header>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={s.nav}>
          <Text style={s.text}>Garrafa</Text>
          <Text style={s.preco}>R$79,88</Text>
        </View>
        <View style={s.wrap2}>
          <Image
            style={s.img}
            source={require("../assets/images/garrafa.webp")}
          />
          <TouchableOpacity style={s.btn} onPress={visit}>
            Comprar
          </TouchableOpacity>
          <TouchableOpacity style={s.btn} onPress={visit2}>
            Comprar2
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: "#fffae8",
  },

  text: {
    color: "#000000",
    fontSize: 50,
    fontWeight: 700,
  },

  nav: {
    backgroundColor: "#b4b4b4",
    height: "auto",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: {
      width: -1,
      height: 5,
    },
    shadowOpacity: 0.5,
    shadowRadius: 4.65,

    elevation: 8,
  },

  preco: {
    fontSize: 30,
  },

  wrap2: {
    alignItems: "center",
    justifyContent: "center",
    padding: 50,
  },

  img: {
    height: 550,
    width: 400,
    borderColor: "#3b3b3b",
    borderWidth: 4,
    borderRadius: 20,
  },

  btn: {
    backgroundColor: "#b85858",
    height: 80,
    width: 200,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    color: "#ffffff",
    fontWeight: 700,
    fontSize: 30,
    padding: 20,
    borderColor: "#000000",
    borderWidth: 3,
    marginTop: 40,
  },
});
