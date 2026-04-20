import { UserPlus } from "lucide-react-native";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, Card, Container, Input, Text } from "../components/ui";
import { colors, spacing } from "../constants/theme";
import { useSignupForm } from "../hooks/useAuthForms";
import type { RootStackScreenProps } from "../types/navigation";

const SignupScreen = ({ navigation }: RootStackScreenProps<"Signup">) => {
  const {
    name,
    email,
    password,
    setName,
    setEmail,
    setPassword,
    errors,
    isLoading,
    handleSignup,
    clearError,
  } = useSignupForm();

  return (
    <Container>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.iconWrapper}>
              <UserPlus size={32} color={colors.primary} />
            </View>
            <Text variant="h1" align="center" style={styles.title}>
              Create Account
            </Text>
            <Text color="textMuted" align="center">
              Join us and start your secure experience
            </Text>
          </View>

          <View>
            <Card>
              {errors.form && (
                <View style={styles.errorBanner}>
                  <Text color="error" variant="caption" style={styles.errorBannerText}>
                    {errors.form}
                  </Text>
                </View>
              )}

              <Input
                label="Full Name"
                placeholder="John Doe"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  clearError("name");
                }}
                error={errors.name}
                autoCapitalize="words"
              />

              <Input
                label="Email Address"
                placeholder="name@example.com"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  clearError("email");
                }}
                error={errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              <Input
                label="Password"
                placeholder="Min. 6 characters"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  clearError("password");
                }}
                error={errors.password}
                isPassword
              />

              <Button
                title="Sign Up"
                onPress={handleSignup}
                isLoading={isLoading}
                style={styles.button}
              />
            </Card>
          </View>

          <View style={styles.footer}>
            <Text color="textMuted">Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.replace("Login")}>
              <Text color="primary" style={styles.footerLink}>
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: spacing.xxl,
  },
  header: {
    marginBottom: spacing.xxl,
    alignItems: "center",
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: `${colors.primary}15`,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: spacing.xs,
  },
  errorBanner: {
    backgroundColor: `${colors.error}10`,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: `${colors.error}20`,
  },
  errorBannerText: {
    fontWeight: "600",
  },
  button: {
    marginTop: spacing.md,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: spacing.xxl,
  },
  footerLink: {
    fontWeight: "700",
  },
});
