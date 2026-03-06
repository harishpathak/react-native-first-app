import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    justifyContent: "center",
  },
  textInput: {
    backgroundColor: "white",
    height: 40,
    borderRadius: 12,
    paddingLeft: 20,
  },
  unit: {
    position: "absolute",
    alignSelf: "flex-end",
    paddingRight: 20,
    fontSize: 18,
    fontWeight: "semibold",
  },
});
