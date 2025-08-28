import React, { useState } from "react";
import { View, TextInput, Button, Alert, StyleSheet, Text } from "react-native";
import axios from "axios";
import { Picker } from "@react-native-picker/picker";

export default function App() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [jwt, setJwt] = useState<string | null>(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OCwiaWF0IjoxNzU2MzA2NDU3LCJleHAiOjE3NTg4OTg0NTd9.qRBMFTOJ834LY1L9h8VO7EZL0QukTLq6VHweC3-yYG4"
  );
  const [userId, setUserId] = useState<number | null>(null);

  const [farmName, setFarmName] = useState("");
  const [farmAddress, setFarmAddress] = useState("");
  const [size, setSize] = useState("");
  const [unit, setUnit] = useState("acres");

  const handleLogin = async () => {
    if (!identifier || !password) {
      Alert.alert("Error Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:1337/api/auth/local", {
        identifier,
        password,
      });

      setJwt(res.data.jwt);
      setUserId(res.data.user.id);
      alert("Success Logged in successfully ");
    } catch (err: any) {
      alert("Login failed Unknown error");
    }
  };

  const handleSaveFarm = async () => {
    //   if (!jwt || !userId) {
    //     alert("Error Please login first");
    //     return;
    //   }

    try {
      await axios.post(
        "http://localhost:1337/api/farms",
        {
          data: {
            farmName,
            farmAddress,
            size: parseFloat(size),
            unit: "Acre",
            useridfarm: {
              connect: [8], // 👈 relation format
            },
          },
        },
        {
          headers: { Authorization: `Bearer ${jwt}` },
        }
      );

      alert("Success ✅ Farm saved!");
      setFarmName("");
      setFarmAddress("");
      setSize("");
      setUnit("acres");
    } catch (err: any) {
      // console.log(err.response?.data);
      alert("Failed to save farm ");
    }
  };

  return (
    <View style={styles.container}>
      {!jwt ? (
        <View>
          <Text style={styles.heading}>Login</Text>
          <TextInput
            style={styles.input}
            placeholder="Email or Username"
            value={identifier}
            onChangeText={setIdentifier}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <Button title="Login" onPress={handleLogin} />
        </View>
      ) : (
        <View>
          <Text style={styles.label}>Farm Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter farm name"
            value={farmName}
            onChangeText={setFarmName}
          />

          <Text style={styles.label}>Farm Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter farm address"
            value={farmAddress}
            onChangeText={setFarmAddress}
          />

          <Text style={styles.label}>Size</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter size"
            value={size}
            onChangeText={setSize}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Unit</Text>
          <Picker
            selectedValue={unit}
            onValueChange={(value) => setUnit(value)}
            style={styles.picker}
          >
            <Picker.Item label="Acres" value="acres" />
            <Picker.Item label="Hectares" value="hectares" />
          </Picker>

          <Button title="Save Farm" onPress={handleSaveFarm} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  label: {
    marginBottom: 5,
    fontWeight: "bold",
  },
  picker: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 20,
  },
});
