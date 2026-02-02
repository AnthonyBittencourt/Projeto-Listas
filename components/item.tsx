import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

export const Item = ({
  name,
  age,
  date,
  image,
}: {
  name: string;
  age: string;
  date: string;
  image: string;
}) => {
  return (
    <View style={s.itemList}>
      <Image style={s.imageStyle} source={image} />
      <Text style={s.txt1}>{name}</Text>
      <Text style={s.txt2}>{age}</Text>
      <Text style={s.txt3}>{date}</Text>
    </View>
  );
};

export const Item2 = ({
  name2,
  cap,
  image2,
}: {
  name2: string;
  cap: string;
  image2: string;
}) => {
  return (
    <View style={s.itemList}>
      <Image style={s.imageStyle} source={image2} />
      <Text style={s.txt1}>{name2}</Text>
      <Text style={s.txt2}>{cap}</Text>
    </View>
  );
};

const s = StyleSheet.create({
  itemList: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    backgroundColor: "#cc8686",
    margin: 10,
    paddingHorizontal: 10,
    borderColor: "#363c69",
    borderWidth: 2,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
  },
  imageStyle: {
    height: 150,
    width: 150,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#363c69",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.7,
    shadowRadius: 4.65,

    elevation: 8,
  },
  txt1: {
    fontWeight: 700,
    fontSize: 24,
  },
  txt2: {
    fontWeight: 600,
    fontSize: 24,
  },
  txt3: {
    fontWeight: 600,
    fontSize: 24,
  },
});
