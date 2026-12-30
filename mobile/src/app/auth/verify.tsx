import { Alert, StyleSheet } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import {
  Redirect,
  router,
} from "expo-router";

import { useTranslation } from "react-i18next";

import { OtpScreen } from "@/features/auth/screens/OtpScreen";

import { useOtpStore } from "@/store/otp.store";

import { colors } from "@/theme";

export default function VerifyRoute() {
  const { t } = useTranslation();

  const challenge = useOtpStore(
    (state) => state.challenge,
  );

  const beginChallenge = useOtpStore(
    (state) => state.beginChallenge,
  );

  const clearChallenge = useOtpStore(
    (state) => state.clearChallenge,
  );

  if (!challenge) {
    return <Redirect href="/auth/login" />;
  }

  const phone = challenge.phone;

  function handleBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/auth/login");
    }

    clearChallenge();
  }

  function handleVerify() {
    Alert.alert(
      t("auth.previewTitle"),
      t("auth.verifyPreviewMessage"),
    );
  }

  function handleResend() {
    beginChallenge(phone);

    Alert.alert(
      t("auth.previewTitle"),
      t("auth.resendPreviewMessage"),
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <OtpScreen
        key={challenge.expiresAt}
        phone={phone}
        resendAt={challenge.resendAt}
        expiresAt={challenge.expiresAt}
        onBack={handleBack}
        onVerify={handleVerify}
        onResend={handleResend}
        preview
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