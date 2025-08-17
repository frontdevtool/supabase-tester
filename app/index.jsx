import * as React from "react";
import {StyleSheet, Text, View } from "react-native";

// import { SegmentedButtons } from "react-native-paper";

import "./global.css";

import MainStack from "@/navigation/MainStack";
const index = () => {
  return (
  
  
  <>
        {/* <MainTopTabNavigator/> */}
        {/* <MainBottomTabsNavigator/> */}
        {/* <MainStackNavigator/> */}
        {/* <MainDrawerNavigator/> */}

        <MainStack/>

  </>
   
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});

export default index;
