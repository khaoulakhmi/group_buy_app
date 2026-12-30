import { Alert, StyleSheet } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";

import { useTranslation } from "react-i18next";

import { LoginScreen } from "@/features/auth/screens/LoginScreen";

import { colors } from "@/theme";
import { useOtpStore } from "@/store/otp.store";

export default function LoginRoute() {
  const { t } = useTranslation();
  const beginChallenge = useOtpStore((state) => state.beginChallenge);
  function handleBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  function handleSubmit(phone: string) {
    beginChallenge(phone);

    router.push("/auth/verify");
  }

  function handleSellerPress() {
    Alert.alert(t("auth.sellerContact"), t("welcome.comingSoon"));
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <LoginScreen
        onBack={handleBack}
        onSubmit={handleSubmit}
        onSellerPress={handleSellerPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
});
