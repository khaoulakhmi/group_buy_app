import {
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { useTranslation } from "react-i18next";

import { AppText } from "../text/AppText";
import { AppIconButton } from "../icon-button/AppIconButton";

import type { IconName } from "../icon/AppIcon";
import type { ButtonTone } from "../button/button.colors";

import {
  colors,
  spacing,
  layout,
} from "@/theme";

type HeaderAction = {
  icon: IconName;
  accessibilityLabel: string;
  onPress: () => void;
  disabled?: boolean;
};

export type AppHeaderProps = {
  title?: string;

  onBack?: () => void;

  endAction?: HeaderAction;

  tone?: ButtonTone;

  style?: StyleProp<ViewStyle>;
};

export function AppHeader({
  title,
  onBack,
  endAction,
  tone = "light",
  style,
}: AppHeaderProps) {
  const { t, i18n } = useTranslation();

  const isRtl = i18n.dir() === "rtl";
  const isDark = tone === "dark";

  return (
    <View
      style={[
        styles.container,

        {
          flexDirection: isRtl
            ? "row-reverse"
            : "row",

          backgroundColor: isDark
            ? colors.feedBg
            : colors.surface,
        },

        style,
      ]}
    >
      {/* Start action */}

      <View style={styles.actionSlot}>
        {onBack && (
          <AppIconButton
            name={
              isRtl
                ? "arrow-right"
                : "arrow-left"
            }
            variant="outline"
            tone={tone}
            size="compact"
            accessibilityLabel={t("common.back")}
            onPress={onBack}
          />
        )}
      </View>

      {/* Header title */}

      <View style={styles.titleContainer}>
        {title && (
          <AppText
            variant="title"
            color={isDark ? "feedInk" : "ink"}
            accessibilityRole="header"
            numberOfLines={2}
            style={styles.title}
          >
            {title}
          </AppText>
        )}
      </View>

      {/* End action */}

      <View style={styles.actionSlot}>
        {endAction && (
          <AppIconButton
            name={endAction.icon}
            variant="ghost"
            tone={tone}
            size="compact"
            accessibilityLabel={
              endAction.accessibilityLabel
            }
            onPress={endAction.onPress}
            disabled={endAction.disabled}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 56,

    alignItems: "center",
    direction: "ltr",

    gap: spacing[2],
    paddingVertical: spacing[1],
  },

  actionSlot: {
    width: layout.minTouchTarget,
    alignItems: "center",
    justifyContent: "center",
  },

  titleContainer: {
    flex: 1,
    minWidth: 0,
  },

  title: {
    textAlign: "center",
  },
});