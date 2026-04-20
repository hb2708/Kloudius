import { LogIn } from "lucide-react-native";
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
import { useLoginForm } from "../hooks/useAuthForms";
import type { RootStackScreenProps } from "../types/navigation";

const LoginScreen = ({ navigation }: RootStackScreenProps<"Login">) => {
  const { email, password, setEmail, setPassword, errors, isLoading, handleLogin, clearError } =
    useLoginForm();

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
              <LogIn size={32} color={colors.primary} />
            </View>
            <Text variant="h1" align="center" style={styles.title}>
              Welcome Back
            </Text>
            <Text color="textMuted" align="center">
              Sign in to continue your secure journey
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
                placeholder="Enter your password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  clearError("password");
                }}
                error={errors.password}
                isPassword
              />

              <Button
                title="Sign In"
                onPress={handleLogin}
                isLoading={isLoading}
                style={styles.button}
              />
            </Card>
          </View>

          <View style={styles.footer}>
            <Text color="textMuted">Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.replace("Signup")}>
              <Text color="primary" style={styles.footerLink}>
                Create One
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  );
};

export default LoginScreen;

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
