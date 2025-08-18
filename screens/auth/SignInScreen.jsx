import { View, Text, Image, Alert } from "react-native";
import React, { useState } from "react";
import { images } from "../../constants/images";
import { SafeAreaView } from "react-native-safe-area-context";
// import { s } from "react-native-size-matters";
import FormField from "@/components/FormField";
import { Button } from "react-native-paper";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
// import { supabase } from '../'
import FlashMessage, { showMessage } from "react-native-flash-message";
import { supabase } from "@/lib/supabase";
const schema = z.object({
  email: z
    .string(),
    // .min(1, "البريد الإلكتروني مطلوب")
    // .email("البريد الإلكتروني غير صالح"),
  password: z.string()
  // .min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});

export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('rami12@gmail.com')
  const [password, setPassword] = useState('11111111')
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    console.log("data: ", data.email);
    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });
    console.log('session: ', session);
    // navigation.navigate('MainBottomTab')
    if (error) Alert.alert(error.message);
    if (!session)
      Alert.alert("Please check your inbox for email verification!");
    setLoading(false);
  };

  async function signUpWithEmail() {
    console.log("signUpWithEmail: ");
    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
    });
    // navigation.navigate('MainBottomTab')
    if (error) Alert.alert(error.message);
    if (!session)
      Alert.alert("Please check your inbox for email verification!");
    setLoading(false);
  }
  return (
    <SafeAreaView className="flex-1 bg-sky-700 justify-start items-center">
      <Text className="text-2xl font-bold bg-red-300 p border ">
        SingInScreenzzz{" "}
      </Text>
      <FlashMessage position="top" />
      <Image
        source={images.appLogo}
        className=" mb-5 "
        style={{ width: 200, height: 200 }}
      />
      <View className=" w-full p-4">
        <Controller
          control={control}
          name="email"
          render={({ field: { value, onChange, onBlur } }) => (
            <View className="mb-4">
              <FormField
                placeholder="Email"
                secureTextEntry
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.email && (
                <Text className="text-red-500 mt-1">
                  {errors.email.message}
                </Text>
              )}
            </View>
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field: { value, onChange, onBlur } }) => (
            <View className="mb-6">
              <FormField
                placeholder="password"
                secureTextEntry
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.password && (
                <Text className="text-red-500 mt-1">
                  {errors.password.message}
                </Text>
              )}
            </View>
          )}
        />
        <Button
          mode="contained"
          className="my-5 "
          //  onPress={() => navigation.navigate("MainBottomTab")}
          // onPress={handleSubmit(onSubmit)}
        >
          login
        </Button>
        <Button
          mode="contained"
          className="my-1 "
          // onPress={() => navigation.navigate("SignUpScreen")}
          // onPress={() => signUpWithEmail()}
           onPress={handleSubmit(onSubmit)}
        >
          signup
        </Button>
        <Button
          mode="contained"
          className="my-1 "
          // onPress={()=>signUpWithEmail()}
          onPress={() => navigation.navigate("Auth")}
        >
          Auth
        </Button>
      </View>
    </SafeAreaView>
  );
}
