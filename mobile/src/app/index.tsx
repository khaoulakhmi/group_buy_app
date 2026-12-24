import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { colors, spacing, radius, layout } from "@/theme";

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <AppText variant="display">
        مرحباً بك في أوارسَنيس
      </AppText>

      <AppText variant="body" color="inkMuted">
        اشتروا معاً، وفّروا أكثر
      </AppText>

      <View style={styles.card}>
        <AppText variant="title">
          عرض جماعي
        </AppText>

        <AppText variant="priceLg" color="brandInk">
          2,500 دج
        </AppText>
      </View>

      <AppText variant="caption" color="successInk">
        تم تحميل نظام التصميم بنجاح
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: colors.surface,
    padding: layout.screenPadding,
    gap: spacing[4],
  },

  card: {
    backgroundColor: colors.brandSoft,
    padding: spacing[4],
    borderRadius: radius.xl,
    gap: spacing[2],
  },
});