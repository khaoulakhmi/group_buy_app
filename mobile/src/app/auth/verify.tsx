import { StyleSheet } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { StatusBar } from "expo-status-bar";

import {
  Redirect,
  router,
} from "expo-router";

import { useTranslation } from "react-i18next";

import { OtpScreen } from "@/features/auth/screens/OtpScreen";

import {
  useRequestOtp,
  useVerifyOtp,
} from "@/hooks/useAuthMutations";

import { getAuthErrorKey } from "@/utils/authErrors";

import { useOtpStore } from "@/store/otp.store";

import { useAuthStore } from "@/store/auth.store";

import { colors } from "@/theme";

export default function VerifyRoute() {
  const { t } = useTranslation();

  const verifyOtp = useVerifyOtp();
  const resendOtp = useRequestOtp();

  const challenge = useOtpStore(
    (state) => state.challenge,
  );

  const beginChallenge = useOtpStore(
    (state) => state.beginChallenge,
  );

  const clearChallenge = useOtpStore(
    (state) => state.clearChallenge,
  );

  const session = useAuthStore(
    (state) => state.session,
  );

  const setSession = useAuthStore(
    (state) => state.setSession,
  );

  if (session) {
    return <Redirect href="/auth/session-preview" />;
  }

  if (!challenge) {
    return <Redirect href="/auth/login" />;
  }

  const phone = challenge.phone;

  const isBusy =
    verifyOtp.isPending ||
    resendOtp.isPending;

  function handleBack() {
    if (isBusy) {
      return;
    }

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/auth/login");
    }

    clearChallenge();
  }

  function handleVerify(code: string) {
    if (isBusy) {
      return;
    }

    verifyOtp.mutate(
      {
        phone,
        code,
      },
      {
        onSuccess: (data) => {
          setSession(data);

          clearChallenge();

          verifyOtp.reset();
        },
      },
    );
  }

  function handleResend() {
    if (
      isBusy ||
      Date.now() < challenge!.resendAt
    ) {
      return;
    }

    verifyOtp.reset();

    resendOtp.mutate(
      { phone },
      {
        onSuccess: (data) => {
          beginChallenge(phone, {
            expiresIn: data.expiresIn,
            resendAfter: data.resendAfter,
          });

          resendOtp.reset();
        },
      },
    );
  }

  const verificationError = verifyOtp.isError
    ? t(
        getAuthErrorKey(
          verifyOtp.error,
          "verify",
        ),
      )
    : undefined;

  const resendError = resendOtp.isError
    ? t(
        getAuthErrorKey(
          resendOtp.error,
          "request",
        ),
      )
    : undefined;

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

        verifying={verifyOtp.isPending}
        resending={resendOtp.isPending}

        error={verificationError}
        resendError={resendError}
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