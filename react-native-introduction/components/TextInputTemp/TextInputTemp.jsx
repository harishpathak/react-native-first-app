import { Text,TextInput, View } from "react-native";
import {s} from "./TextInputTemp.style"
export function TextInputTemp({defaultValue, onChange, unit}) {
    return(
        <View style = {s.container}>
        <TextInput 
        style = {s.textInput} 
        onChangeText = {onChange} 
        defaultValue={defaultValue.toString()} 
        maxLength={4}
        inputMode="numeric"
        />
        <Text style = {s.unit}>{unit}</Text>
        </View>
    );
}