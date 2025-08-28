import axios from "axios";
import React, { useState } from "react";
import { Text, TextInput, Button, StyleSheet,  ScrollView } from "react-native";

export const LoginScreen = () => {
const [email, setEmail]=useState("")
const [password, setPassword]=useState("")
const handleLogin=async ()=>{

    if(!email || !password){
        alert("error please fill all fields" )
         return;
    }
     try {
      const response = await axios.post("http://localhost:1337/api/auth/local", {
        identifier: email, 
        password: password,
      });

      
      alert("Success Login successful!");
      console.log("JWT:", response.data.jwt); 
      console.log("User:", response.data.user);

    } catch (err: any) {

    //   const message =
    //     err.response?.data?.error?.message || "Login failed. Try again.";
      alert("Error");
    }
  
  
}
  return (
    <ScrollView>
        <Text style={styles.title}>Login Screen</Text>
        <TextInput
        placeholder='Enter Username or email'
        keyboardType='email-address'
        style={styles.input}
        onChangeText={setEmail}
        />
        <TextInput
        style={styles.input}
        placeholder='password'
        secureTextEntry
        onChangeText={setPassword}
        />
        <Button title={"LOGIN"} onPress={handleLogin} ></Button><br />
        <Button title={"REGISTER"} ></Button>
    </ScrollView>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16,
  },
});

