import type React from "react";
import { StatusBar, StyleSheet, View, type ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, spacing } from "../../constants/theme";

interface ContainerProps extends ViewProps {
  padding?: boolean;
  safe?: boolean;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  padding = true,
  safe = true,
  style,
  ...props
}) => {
  const content = (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      {children}
    </>
  );

  if (safe) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.container, padding && styles.padded, style]} {...props}>
          {content}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={[styles.container, padding && styles.padded, style]} {...props}>
      {content}
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  padded: {
    paddingHorizontal: spacing.lg,
  },
});
