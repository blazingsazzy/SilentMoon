import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface InputFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address";
  autoCapitalize?: "none" | "sentences" | "words";
}

export default function InputField<T extends FieldValues>({
  control,
  name,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "none",
}: InputFieldProps<T>) {
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const isPassword = secureTextEntry;

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => (
        <View style={styles.wrapper}>
          <View
            style={[
              styles.inputContainer,
              isFocused && styles.focused,
              !!error && styles.errorBorder,
            ]}
          >
            <TextInput
              style={styles.input}
              placeholder={placeholder}
              placeholderTextColor="#A0A3B1"
              value={value}
              onChangeText={onChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => {
                setIsFocused(false);
                onBlur();
              }}
              secureTextEntry={isPassword && !isVisible}
              keyboardType={keyboardType}
              autoCapitalize={autoCapitalize}
              autoCorrect={false}
            />
            {isPassword && (
              <TouchableOpacity
                onPress={() => setIsVisible(!isVisible)}
                style={styles.toggleButton}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isVisible ? "eye-outline" : "eye-off-outline"}
                  size={22}
                  color="#A0A3B1"
                />
              </TouchableOpacity>
            )}
          </View>
          {error && <Text style={styles.errorText}>{error.message}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F9",
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  focused: {
    borderColor: "#8E97FD",
    backgroundColor: "#FFFFFF",
  },
  errorBorder: {
    borderColor: "#FF6B6B",
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 14,
    color: "#3F414E",
  },
  toggleButton: {
  marginLeft: 8,
  paddingVertical: 4,
},
  errorText: {
    color: "#FF6B6B",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});
