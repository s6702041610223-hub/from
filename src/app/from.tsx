import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown"; // npm i react-native-element-dropdown
import { RadioButton } from "react-native-paper"; // npm install react-native-paper
import { SafeAreaView } from "react-native-safe-area-context"; // npm i react-native-safe-area-context

export default function Form() {
  const depts = [
    { label: "Please Select Department", value: "", index: 0 },
    { label: "Civil Engineering", value: "CE", index: 1 },
    { label: "Computer Education", value: "CED", index: 2 },
    { label: "Electrical Engineering", value: "EE", index: 3 },
    { label: "Mechanical Engineering", value: "ME", index: 4 },
  ];

  const [data, setData] = useState({
    name: "",
    email: "",
    dept: "",
    year: "1",
    gender: "",
    subscribe: false,
  });

  const updateField = (field: keyof typeof data, value: string | boolean) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!data.name.trim() || !data.email.trim() || !data.dept || !data.gender) {
      Alert.alert("Missing Information", "Please fill in your name, email, department, and gender.");
      return;
    }
    Alert.alert("Submitted Successfully", JSON.stringify(data, null, 2));
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Student Registration</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={data.name}
            onChangeText={(text) => updateField("name", text)}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="example@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={data.email}
            onChangeText={(text) => updateField("email", text)}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Department</Text>
          <Dropdown
            style={styles.dropdown}
            placeholderStyle={styles.dropdownText}
            selectedTextStyle={styles.dropdownText}
            data={depts}
            labelField="label"
            valueField="value"
            placeholder="Please Select Department"
            value={data.dept}
            onChange={(item) => updateField("dept", item.value)}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Year</Text>
          <RadioButton.Group
            onValueChange={(value) => updateField("year", value)}
            value={data.year}
          >
            <View style={styles.radioRow}>
              {["1", "2", "3", "4"].map((year) => (
                <View key={year} style={styles.radioOption}>
                  <RadioButton value={year} color="#2563eb" />
                  <Text style={styles.radioLabel}>Year {year}</Text>
                </View>
              ))}
            </View>
          </RadioButton.Group>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Gender</Text>
          <RadioButton.Group
            onValueChange={(value) => updateField("gender", value)}
            value={data.gender}
          >
            <View style={styles.radioRow}>
              {[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Other", value: "other" },
              ].map((option) => (
                <View key={option.value} style={styles.radioOption}>
                  <RadioButton value={option.value} color="#2563eb" />
                  <Text style={styles.radioLabel}>{option.label}</Text>
                </View>
              ))}
            </View>
          </RadioButton.Group>
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.label}>Subscribe to Newsletter</Text>
          <Switch
            value={data.subscribe}
            onValueChange={(value) => updateField("subscribe", value)}
            trackColor={{ true: "#2563eb" }}
          />
        </View>

        <Pressable
          style={({ pressed }) => [styles.submitButton, pressed && styles.submitButtonPressed]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitText}>Submit</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  scrollContent: {
    padding: 20,
    gap: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
    color: "#111827",
  },
  field: {
    gap: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },
  dropdown: {
    height: 48,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
  },
  dropdownText: {
    fontSize: 16,
  },
  radioRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 8,
  },
  radioLabel: {
    color: "#111827",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  submitButton: {
    height: 50,
    borderRadius: 8,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  submitButtonPressed: {
    backgroundColor: "#1e40af",
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});