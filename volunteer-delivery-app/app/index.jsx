import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";
import { theme } from "../theme";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Food Pantry Delivery</Text>
      <Text style={styles.subtitle}>Volunteer onboarding portal</Text>
      <AppButton
        title="Volunteer Sign Up"
        onPress={() => router.push("/volunteer-signup")}
      />
      <AppButton
        title="Volunteer Dashboard"
        onPress={() => router.push("/volunteer-dashboard")}
        style={{ marginTop: 16 }}
      />
      {/* quick link for testing the new page */}
      <AppButton
        title="Confirm Delivery (test)"
        onPress={() => router.push("/confirm-delivery")}
        style={{ marginTop: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.mutedText,
    marginBottom: 28,
    textAlign: "center",
  },
});
