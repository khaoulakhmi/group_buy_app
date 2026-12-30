import { useState } from "react";

import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { useTranslation } from "react-i18next";

import {
  AppHeader,
  AppText,
  AppInput,
  AppButton,
} from "@/components/ui";

import {
  colors,
  spacing,
  layout,
} from "@/theme";

import { useOtpCountdown } from "@/hooks/useOtpCountdown";

import {
  OTP_LENGTH,
  isValidOtp,
  formatCountdown,
} from "../utils/otp";

export type OtpScreenProps = {
  phone: string;

  resendAt: number;
  expiresAt: number;

  onBack: () => void;
  onVerify: (code: string) => void;
  onResend: () => void;

  verifying?: boolean;
  resending?: boolean;

  error?: string;
  resendError?: string;

  preview?: boolean;
};

export function OtpScreen({
  phone,
  resendAt,
  expiresAt,

  onBack,
  onVerify,
  onResend,

  verifying = false,
  resending = false,

  error,
  resendError,

  preview = false,
}: OtpScreenProps) {
  const { t, i18n } = useTranslation();

  const [code, setCode] = useState("");

  const textAlign =
    i18n.dir() === "rtl" ? "right" : "left";

  const {
    resendSeconds,
    expiresSeconds,
    canResend,
    isExpired,
  } = useOtpCountdown(resendAt, expiresAt);

  const isValid = isValidOtp(code);

  const isBusy = verifying || resending;

  function handleVerify() {
    if (
      !isValid ||
      isBusy ||
      Date.now() >= expiresAt
    ) {
      return;
    }

    Keyboard.dismiss();

    onVerify(code);
  }

  function handleResend() {
    if (
      isBusy ||
      Date.now() < resendAt
    ) {
      return;
    }

    onResend();
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : undefined
      }
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}

        <AppHeader onBack={onBack} />

        {/* Introduction */}

        <View style={styles.introduction}>
          <AppText
            variant="display"
            style={{ textAlign }}
          >
            {t("auth.verificationCode")}
          </AppText>

          <AppText
            variant="body"
            color="inkMuted"
            style={{ textAlign }}
          >
            {t("auth.otpDescription")}
          </AppText>

          <AppText
            variant="title"
            style={styles.phone}
          >
            {phone}
          </AppText>

          <AppButton
            label={t("auth.changePhone")}
            variant="ghost"
            size="compact"
            onPress={onBack}
            disabled={isBusy}
          />
        </View>

        {/* Verification form */}

        <View style={styles.form}>
          <AppInput
            variant="otp"
            label={t("auth.verificationCode")}
            value={code}
            length={OTP_LENGTH}
            onChangeText={setCode}
            error={error}
            disabled={isBusy || isExpired}
          />

          <AppButton
            label={t("auth.verifyOtp")}
            variant="primary"
            onPress={handleVerify}
            loading={verifying}
            disabled={
              !isValid ||
              isExpired ||
              resending
            }
          />

          {/* Resend section */}

          <View style={styles.resend}>
            <AppText
              color="inkMuted"
              variant="bodySm"
              style={styles.centerText}
            >
              {t("auth.didNotReceiveOtp")}
            </AppText>

            {canResend ? (
              <AppButton
                label={t("auth.resendOtp")}
                variant="ghost"
                size="compact"
                onPress={handleResend}
                loading={resending}
                disabled={verifying}
              />
            ) : (
              <AppText
                variant="label"
                color="inkMuted"
                style={styles.centerText}
              >
                {t("auth.resendIn", {
                  time: formatCountdown(
                    resendSeconds,
                  ),
                })}
              </AppText>
            )}

            {resendError && (
              <AppText
                variant="caption"
                color="dangerInk"
                style={styles.centerText}
              >
                {resendError}
              </AppText>
            )}
          </View>

          {/* Expiration */}

          {isExpired ? (
            <AppText
              variant="caption"
              color="dangerInk"
              accessibilityLiveRegion="polite"
              style={styles.centerText}
            >
              {t("auth.otpExpired")}
            </AppText>
          ) : (
            <AppText
              variant="caption"
              color="inkMuted"
              style={styles.centerText}
            >
              {t("auth.otpExpiresIn", {
                time: formatCountdown(
                  expiresSeconds,
                ),
              })}
            </AppText>
          )}

          {/* Temporary development notice */}

          {preview && (
            <AppText
              variant="caption"
              color="infoInk"
              style={styles.centerText}
            >
              {t("auth.otpPreviewNotice")}
            </AppText>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },

  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",

    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing[4],

    gap: spacing[6],
  },

  introduction: {
    gap: spacing[2],
    marginTop: spacing[4],
  },

  phone: {
    textAlign: "center",
    writingDirection: "ltr",
  },

  form: {
    gap: spacing[4],
  },

  resend: {
    alignItems: "center",
    gap: spacing[2],
    marginTop: spacing[2],
  },

  centerText: {
    textAlign: "center",
  },
});