import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const operators = ["+", "−", "×", "÷"] as const;
type Operator = (typeof operators)[number];

export default function Arith() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [op, setOp] = useState<Operator>("+");

  const result = (() => {
    switch (op) {
      case "+":
        return x + y;
      case "−":
        return x - y;
      case "×":
        return x * y;
      case "÷":
        return y === 0 ? NaN : x / y;
    }
  })();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Arithmetic</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={String(x)}
          onChangeText={(text) => setX(Number(text) || 0)}
        />
        <Text style={styles.operatorDisplay}>{op}</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={String(y)}
          onChangeText={(text) => setY(Number(text) || 0)}
        />
      </View>

      <View style={styles.opRow}>
        {operators.map((symbol) => (
          <Pressable
            key={symbol}
            onPress={() => setOp(symbol)}
            style={[styles.opButton, op === symbol && styles.opButtonActive]}
          >
            <Text style={[styles.opButtonText, op === symbol && styles.opButtonTextActive]}>
              {symbol}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.result}>
        = {Number.isNaN(result) ? "หารด้วย 0 ไม่ได้" : result}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
    padding: 16,
    backgroundColor: "#f9fafb",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  input: {
    width: 80,
    height: 50,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 18,
    backgroundColor: "#ffffff",
  },
  operatorDisplay: {
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
    minWidth: 24,
    textAlign: "center",
  },
  opRow: {
    flexDirection: "row",
    gap: 8,
  },
  opButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  opButtonActive: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  opButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  opButtonTextActive: {
    color: "#fff",
  },
  result: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2563eb",
  },
});