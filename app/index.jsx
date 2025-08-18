import * as React from "react";
import { StyleSheet, Text, View } from "react-native";

// import { SegmentedButtons } from "react-native-paper";

import "./global.css";

import MainStack from "@/navigation/MainStack";
import { supabase } from "@/lib/supabase";
import { Button } from "react-native-paper";
const index = () => {
  const insert = async (info) => {
    let { data, error } = await supabase;
    try {
      let { data, error } = await supabase
        .from("users")
        .insert([info])
        .select();

      console.log("Inserted data:", JSON.stringify(data, null, 2));

      if (error) {
        console.error("Supabase error:", JSON.stringify(error, null, 2));
      }
    } catch (err) {
      console.error("Unexpected error:", err);
    }
  };

  const getData = async (info) => {
    const { data, error } = await supabase.from("users").select();
    console.log("data:", JSON.stringify(data, null, 2));
  };
  const updateData = async (info) => {
    const { data, error } = await supabase

      .from("users")
      .update({ name: "اه نشئثة" })
      .eq("id", "4229f4e2-62db-48cd-9639-82a74078900c")
      .select();
    console.log("data:", JSON.stringify(data, null, 2));
  };

  const upsert = async () => {
    const { data, error } = await supabase
      .from("users")
      .upsert(
        [
          {
            id: "25eed1ed-4138-463b-9f60-0aac8d360d01",
            name: "aa",
            email: "aa@aaa.com",
          },
        ],
        { onConflict: "id" } // optional: للتحقق من primary key
      )
      .select();
    console.log("data:", JSON.stringify(data, null, 2));
    console.log("error: ", error);
  };
  const deleteRow = async () => {
  // const {data , error, response} = await supabase
  // .from('users')
  // .delete()
  // .eq('id', 'e6d107ec-5529-4c60-bd61-e39777a9f8db').select()
  //   console.log("data:", JSON.stringify(response, null, 2));
  //   console.log("data:", JSON.stringify(data, null, 2));
  //   console.log("error: ", error);

const { data, error } = await supabase.auth.signUp({
  email: 'rami@gmail.com',
  password: 'SuperStrong123!'
})

console.log("data:", data)
console.log("error:", error)
  }
  return (
    <>
    <Text className="text-red-500 text-center">dddddddddd</Text>
      {/* <MainTopTabNavigator/> */}
      {/* <MainBottomTabsNavigator/> */}
      {/* <MainStackNavigator/> */}
      {/* <MainDrawerNavigator/> */}

      {/* <MainStack/> */}
      <View className="gap-2 m-2">
        <Button
          mode="contained"
          onPress={() => insert({ name: "jamal", email: "jamal@example.com" })}
        >
          insert
        </Button>
        <Button mode="contained" onPress={getData}>
          getData
        </Button>
        <Button mode="contained" onPress={updateData}>
          updateData
        </Button>
        <Button mode="contained" onPress={upsert}>
          upsert
        </Button>
        <Button mode="contained" onPress={deleteRow}>
          daeleteRow
        </Button>
      </View>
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
