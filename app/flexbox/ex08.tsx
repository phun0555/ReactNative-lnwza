import { View } from "react-native";

export default function Ex08() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "space-between",  
        alignItems: "center",   
        flexDirection: "row",
      }}
    >
      <View
        style={{
          width: 100,
          height: 100,
          backgroundColor: "#50E3C2",
        }}
      />
      <View
        style={{
          width: 100,
          height: 100,
          backgroundColor: "#4A90E2",
        }}
      />
      <View
        style={{
          width: 100,
          height: 100,
          backgroundColor: "#9013FE",
        }}
      />
    </View>
  );
}
