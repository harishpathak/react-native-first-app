import { TouchableOpacity, Text } from "react-native";
import { s } from "./ButtonWithLabel.style" 

export function ButtonWithLabel({handleOnPress, unit}) {
  return (
      <TouchableOpacity style = {s.container} onPress={handleOnPress}>
        <Text style = {s.text}>Convert to {unit}</Text>
      </TouchableOpacity>
  );
}
