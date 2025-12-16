import React from "react";
import { StatusBar } from "react-native";
import { colors } from "../theme/colors";
import UserCardScreen from "./screens/userCardScreen";

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={colors.brandWhite} />
      <UserCardScreen />
    </>
  );
}
