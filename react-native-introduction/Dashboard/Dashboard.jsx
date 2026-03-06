import { View, ImageBackground, TouchableWithoutFeedback, Keyboard } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { DisplayTempText } from "../components/DisplayTempText/DisplayTempText";
import { TextInputTemp } from "../components/TextInputTemp/TextInputTemp";
import { ButtonWithLabel } from "../components/ButtonWithLabel/ButtonWithLabel";
import coldImage from "../assets/cold.png";
import hotImage from "../assets/hot.png";
import { s } from "../Dashboard/Dashboard.style";
import { useEffect, useState } from "react";
import { convertTo, getOppositeUnit, isColdTemperature, TempUnit } from "../util/util";

export function Dashboard() {
const [inputValue, setInputValue] = useState(0)
const [currentBackground, setCurrentBackground] = useState(coldImage)
const [currentUnit, setCurrentUnit] = useState(TempUnit.celcius)
const oppositeUnit = getOppositeUnit(currentUnit)

useEffect(() => {
const isCold = isColdTemperature(inputValue, currentUnit)
setCurrentBackground(isCold ? coldImage : hotImage)
}, [inputValue, currentUnit])

    return(
    <ImageBackground style={s.backgroundImage} source={currentBackground}>
      <SafeAreaProvider>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={s.root}>
          <View style={s.workspace}>
            <DisplayTempText
            convertedTemp = {convertTo(inputValue, oppositeUnit).toFixed(1)}
            conversionUnit = {oppositeUnit}
            />
            <TextInputTemp
            unit = {currentUnit}
            defaultValue = {0}
            onChange = {setInputValue}
            />
            <ButtonWithLabel 
            handleOnPress = {() => {
                setCurrentUnit(oppositeUnit);
            }}
            unit = {currentUnit}
            />
          </View>
        </SafeAreaView>
        </TouchableWithoutFeedback>
      </SafeAreaProvider>
    </ImageBackground>
    );
}