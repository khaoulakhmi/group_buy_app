import { Alert, StyleSheet } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { StatusBar } from "expo-status-bar";

import {
  Redirect,
  router,
} from "expo-router";

import { useTranslation } from "react-i18next";

import { LoginScreen } from "@/features/auth/screens/LoginScreen";

import { useRequestOtp } from "@/hooks/useAuthMutations";

import { getAuthErrorKey } from "@/utils/authErrors";

import { useOtpStore } from "@/store/otp.store";

import { useAuthStore } from "@/store/auth.store";

import { colors } from "@/theme";

export default function LoginRoute() {
  const { t } = useTranslation();

  const requestOtp = useRequestOtp();

  const beginChallenge = useOtpStore(
    (state) => state.beginChallenge,
  );

  const session = useAuthStore(
    (state) => state.session,
  );

  function handleBack() {
    if (requestOtp.isPending) {
      return;
    }

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  function handleSubmit(phone: string) {
    if (requestOtp.isPending) {
      return;
    }

    requestOtp.mutate(
      { phone },
      {
        onSuccess: (data) => {
          beginChallenge(phone, {
            expiresIn: data.expiresIn,
            resendAfter: data.resendAfter,
          });

          requestOtp.reset();

          router.push("/auth/verify");
        },
      },
    );
  }

  function handleSellerPress() {
    Alert.alert(
      t("auth.sellerContact"),
      t("welcome.comingSoon"),
    );
  }

  const submitError = requestOtp.isError
    ? t(
        getAuthErrorKey(
          requestOtp.error,
          "request",
        ),
      )
    : undefined;

  if (session) {
    return <Redirect href="/auth/session-preview" />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <LoginScreen
        onBack={handleBack}
        onSubmit={handleSubmit}
        onSellerPress={handleSellerPress}
        loading={requestOtp.isPending}
        submitError={submitError}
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