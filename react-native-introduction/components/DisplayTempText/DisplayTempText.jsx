import {Text, View} from "react-native"
import {s} from "./DisplayTempText.style"
export function DisplayTempText({convertedTemp, conversionUnit}) {
    return(
        <View style = {s.container}>
        <Text style = {s.text}>{convertedTemp} {conversionUnit}</Text>
        </View>
    );
}