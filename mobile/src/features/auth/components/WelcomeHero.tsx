import {
  View,
  Image,
  StyleSheet,
  type ImageSourcePropType,
} from "react-native";

import { AppText, AppIcon } from "@/components/ui";
import { colors, spacing, radius } from "@/theme";

type WelcomeHeroProps = {
  label: string;
  placeholderLabel: string;
  firstImage?: ImageSourcePropType;
  secondImage?: ImageSourcePropType;
};

export function WelcomeHero({
  label,
  placeholderLabel,
  firstImage,
  secondImage,
}: WelcomeHeroProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.productCard, styles.topCard]}>
        {firstImage ? (
          <Image
            source={firstImage}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <AppText
            variant="caption"
            color="feedMuted"
            style={styles.centeredText}
          >
            {placeholderLabel}
          </AppText>
        )}
      </View>

      <View style={styles.brandCard}>
        <AppIcon
          name="shopping-bag"
          size={36}
          color="onBrand"
        />

        <AppText
          variant="label"
          color="onBrand"
          style={styles.centeredText}
        >
          {label}
        </AppText>
      </View>

      <View style={[styles.productCard, styles.bottomCard]}>
        {secondImage ? (
          <Image
            source={secondImage}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <AppText
            variant="caption"
            color="feedMuted"
            style={styles.centeredText}
          >
            {placeholderLabel}
          </AppText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[2],
    minHeight: 190,
  },

  productCard: {
    flex: 1,
    height: 150,
    backgroundColor: colors.feedSurface,
    borderRadius: radius.xl,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  topCard: {
    alignSelf: "flex-start",
  },

  bottomCard: {
    alignSelf: "flex-end",
  },

  brandCard: {
    flex: 1,
    minHeight: 190,
    backgroundColor: colors.brand,
    borderRadius: radius.xl,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[2],
    padding: spacing[2],
  },

  image: {
    width: "100%",
    height: "100%",
  },

  centeredText: {
    textAlign: "center",
  },
});