import {
  Alert,
  StyleSheet,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Redirect } from "expo-router";

import { useTranslation } from "react-i18next";

import {
  AppText,
  AppIcon,
  AppButton,
} from "@/components/ui";

import { useAuthStore } from "@/store/auth.store";

import { useLogout } from "@/hooks/useAuthMutations";

import { getAuthErrorKey } from "@/utils/authErrors";

import {
  colors,
  spacing,
  layout,
} from "@/theme";

export default function SessionPreviewRoute() {
  const { t } = useTranslation();

  const session = useAuthStore(
    (state) => state.session,
  );

  const clearSession = useAuthStore(
    (state) => state.clearSession,
  );

  const logout = useLogout();

  if (!session) {
    return <Redirect href="/auth/login" />;
  }

  const { user, accessToken } = session;

  function handleLogout() {
    if (logout.isPending) {
      return;
    }

    logout.mutate(
      accessToken,
      {
        onSuccess: () => {
          clearSession();

          logout.reset();
        },

        onError: (error) => {
          Alert.alert(
            t(
              getAuthErrorKey(
                error,
                "logout",
              ),
            ),
          );
        },
      },
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <AppIcon
          name="check-circle"
          color="success"
          size={64}
        />

        <AppText variant="titleLg">
          Authentication successful
        </AppText>

        <AppText>
          {user.phone}
        </AppText>

        <AppText>
          Role: {user.role}
        </AppText>

        <AppText>
          Profile complete:{" "}
          {session.isProfileComplete
            ? "Yes"
            : "No"}
        </AppText>

        <AppButton
          label={t("auth.logout")}
          variant="outline"
          onPress={handleLogout}
          loading={logout.isPending}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },

  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: layout.screenPadding,
    gap: spacing[4],
  },
});