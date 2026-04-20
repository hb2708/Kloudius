import { Mail, ShieldCheck, User } from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import { Button, Card, Container, Text } from "../components/ui";
import { colors, spacing } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

const HomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <Container style={styles.container}>
      <View>
        <View>
          <Text variant="h1" style={styles.header}>
            Dashboard
          </Text>
          <Text color="textMuted">Welcome back to your secure space</Text>
        </View>

        <View style={styles.cardContainer}>
          <Card style={styles.card}>
            {/* Premium Avatar */}
            <View style={styles.avatar}>
              <User size={64} color={colors.primary} />
              <View style={styles.statusBadge}>
                <ShieldCheck size={14} color="#FFF" />
              </View>
            </View>

            <View style={styles.userInfo}>
              <Text variant="h2" align="center" style={styles.userName}>
                {user?.name || "User"}
              </Text>
            </View>

            <View style={styles.infoSection}>
              <View style={styles.infoRow}>
                <View style={styles.iconBox}>
                  <Mail size={20} color={colors.primary} />
                </View>
                <View>
                  <Text variant="caption" color="textDim" style={styles.infoLabel}>
                    EMAIL ADDRESS
                  </Text>
                  <Text style={styles.infoValue}>{user?.email}</Text>
                </View>
              </View>
            </View>
          </Card>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Log Out Safely"
          variant="secondary"
          onPress={logout}
          style={styles.logoutButton}
        />
      </View>
    </Container>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.xxl,
    justifyContent: "space-between",
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.xs,
  },
  cardContainer: {
    marginTop: spacing.xl,
  },
  card: {
    alignItems: "center",
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: `${colors.primary}10`,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.lg,
    borderWidth: 3,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  statusBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    backgroundColor: "#10B981",
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  userInfo: {
    marginBottom: spacing.xl,
  },
  userName: {
    fontWeight: "800",
  },
  infoSection: {
    width: "100%",
    borderTopWidth: 1.5,
    borderTopColor: `${colors.border}50`,
    paddingTop: spacing.lg,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surfaceLight,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
  },
  infoLabel: {
    fontWeight: "700",
  },
  infoValue: {
    fontWeight: "500",
  },
  footer: {
    width: "100%",
  },
  logoutButton: {
    marginBottom: spacing.md,
  },
});
