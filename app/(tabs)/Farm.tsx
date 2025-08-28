import { View, Text, TextInput, Button } from "react-native";
import {StyleSheet, ScrollView } from "react-native";
import { Picker } from "@react-native-picker/picker";

import React, { useState } from "react";
import axios from "axios";

export default function Farm() {
  const [farmName, setFarmName] = useState("");
  const [farmAddress, setFarmAddress] = useState("");
  const [size, setSize] = useState("");
  const [unit, setUnit] = useState("acres");

  



        const handleSubmit = async () => {
    if (!farmName || !farmAddress || !size) {
      alert("Error Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:1337/api/farms", {
        data: {
          farmName,
          farmAddress,
          size: parseFloat(size),
          unit,
          user:user.id
        },
        
      });

      alert("Success Farm saved successfully");
      console.log(res.data);

      
      setFarmName("");
      setFarmAddress("");
      setSize("");
      setUnit("acres");
    } catch (err: any) {
    //   console.error("Error saving farm:", err.response?.data || err);
      alert("Error Failed to save farm ");
    }
  };
  return (
    <ScrollView>
    <View style={styles.container}>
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
        onValueChange={(itemValue: React.SetStateAction<string>) => setUnit(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Acres" value="acres" />
        <Picker.Item label="Hectares" value="hectares" />
      </Picker>

      <Button title="Save Farm" onPress={handleSubmit} />
    </View>
  
    </ScrollView>
  );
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

