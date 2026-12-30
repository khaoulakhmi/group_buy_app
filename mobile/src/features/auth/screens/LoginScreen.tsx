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

import {
  isValidAlgerianPhone,
  toInternationalPhone,
} from "../utils/phone";

export type LoginScreenProps = {
  onBack: () => void;

  onSubmit: (phone: string) => void;

  onSellerPress: () => void;

  loading?: boolean;
  submitError?: string;
};

export function LoginScreen({
  onBack,
  onSubmit,
  onSellerPress,
  loading = false,
  submitError,
}: LoginScreenProps) {
  const { t, i18n } = useTranslation();

  const [phone, setPhone] = useState("");

  const [submitted, setSubmitted] =
    useState(false);

  const isRtl = i18n.dir() === "rtl";

  const textAlign = isRtl ? "right" : "left";

  const isValid = isValidAlgerianPhone(phone);

  const phoneError =
    submitted && !isValid
      ? t("auth.invalidPhone")
      : undefined;

  function handleSubmit() {
    setSubmitted(true);

    if (!isValid || loading) {
      return;
    }

    Keyboard.dismiss();

    onSubmit(toInternationalPhone(phone));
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
        {/* Navigation */}

        <AppHeader onBack={onBack} />

        {/* Introduction */}

        <View style={styles.introduction}>
          <AppText
            variant="display"
            style={{ textAlign }}
          >
            {t("auth.phoneLoginTitle")}
          </AppText>

          <AppText
            variant="body"
            color="inkMuted"
            style={{ textAlign }}
          >
            {t("auth.phoneLoginDescription")}
          </AppText>
        </View>

        {/* Login form */}

        <View style={styles.form}>
          <AppInput
            variant="phone"
            label={t("auth.phoneNumber")}
            placeholder="555 123 456"
            countryCode="+213"
            value={phone}
            onChangeText={setPhone}
            error={phoneError}
            disabled={loading}
          />

          <AppButton
            label={t("auth.sendOtp")}
            onPress={handleSubmit}
            variant="primary"
            loading={loading}
            disabled={phone.length === 0}
          />

          {submitError && (
            <AppText
              variant="caption"
              color="dangerInk"
              accessibilityLiveRegion="polite"
              style={{ textAlign }}
            >
              {submitError}
            </AppText>
          )}

          <AppText
            variant="caption"
            color="inkMuted"
            style={styles.terms}
          >
            {t("auth.termsNotice")}
          </AppText>
        </View>

        {/* Seller action */}

        <View style={styles.footer}>
          <AppButton
            label={t("auth.sellerContact")}
            variant="ghost"
            onPress={onSellerPress}
          />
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

  form: {
    gap: spacing[4],
  },

  terms: {
    textAlign: "center",
  },

  footer: {
    marginTop: "auto",
    paddingTop: spacing[6],

    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});