import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FormData } from "../component/formProps";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email format").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  confirmPass: yup.string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
  gender: yup.string().required("Gender is required"),
});

export default function Register() {
  const router = useRouter();
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await AsyncStorage.setItem("userData", JSON.stringify(data));
    router.replace("/login");
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Create Account</Text>

        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, value } }) => (
            <>
              <Text style={styles.label}>Name</Text>
              <TextInput style={styles.input} placeholder="Enter your name" value={value} onChangeText={onChange} />
              {errors.name && <Text style={styles.error}>{errors.name.message}</Text>}
            </>
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <>
              <Text style={styles.label}>Email</Text>
              <TextInput style={styles.input} placeholder="Enter your email" keyboardType="email-address" value={value} onChangeText={onChange} />
              {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}
            </>
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <>
              <Text style={styles.label}>Password</Text>
              <TextInput style={styles.input} placeholder="Enter password" secureTextEntry value={value} onChangeText={onChange} />
              {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}
            </>
          )}
        />

        <Controller
          control={control}
          name="confirmPass"
          render={({ field: { onChange, value } }) => (
            <>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput style={styles.input} placeholder="Confirm password" secureTextEntry value={value} onChangeText={onChange} />
              {errors.confirmPass && <Text style={styles.error}>{errors.confirmPass.message}</Text>}
            </>
          )}
        />

        <Controller
          control={control}
          name="gender"
          render={({ field: { onChange, value } }) => (
            <>
              <Text style={styles.label}>Gender</Text>
              <TextInput style={styles.input} placeholder="Male or Female" value={value} onChangeText={onChange} />
              {errors.gender && <Text style={styles.error}>{errors.gender.message}</Text>}
            </>
          )}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
          <Text style={styles.btnText}>Register</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#f5f7fa",
  },
  container: {
    margin: 20,
    padding: 25,
    backgroundColor: "#fff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 30,
    textAlign: "center",
    color: "#333",
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: "#555",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d0d4db",
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#4bc0e3",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 10,
    shadowColor: "#4bc0e3",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 3,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 18,
    textAlign: "center",
  },
  error: {
    color: "red",
    fontSize: 12,
    marginBottom: 5,
  },
});
