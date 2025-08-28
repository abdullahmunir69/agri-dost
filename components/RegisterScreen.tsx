import axios from "axios";
import React, { useState } from "react";
import { StyleSheet, Text, ScrollView, TextInput, Button } from "react-native";

export const RegisterScreen = () => {
  const [username, setUsername] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
  if (!username || !email || !password 
    || !contact
    
  ) {
    alert("Error: Please fill all fields");
    return;
  }

  try {

    const registerRes = await axios.post("http://localhost:1337/api/auth/local/register", {
      username,
      email,
      password,
    });


    await axios.post("http://localhost:1337/api/profiles", {
      data: {
        contact,
        user: registerRes.data.user.id,
        
      },
      
    }, {
      headers: {
        Authorization: `Bearer ${registerRes.data.jwt}`,
      },
    });
    console.log(contact)

    alert(" Registration successful!");
    console.log("User & Profile created:", registerRes.data);
    console.log(contact);

  } catch (err) {
    // console.log(err.response?.data || err.message);
    alert(" Registration failed");
  }
};


  return (
    <ScrollView>
      <Text style={styles.title}>Register Screen</Text>

      <TextInput
        placeholder="Enter Username"
        style={styles.input}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Enter Email"
        style={styles.input}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Enter Password"
        style={styles.input}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TextInput
        placeholder="Enter Contact"
        style={styles.input}
        onChangeText={setContact}
        keyboardType="numeric"
      />

      <Button title={"REGISTER"} onPress={handleRegister} />
    </ScrollView>
  );
};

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
