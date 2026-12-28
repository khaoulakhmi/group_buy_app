import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui";
import { colors, spacing, radius } from "@/theme";

type WelcomeStepProps = {
  number: number;
  description: string;
};

export function WelcomeStep({
  number,
  description,
}: WelcomeStepProps) {
  return (
    <View style={styles.container}>
      <View style={styles.number}>
        <AppText
          variant="title"
          color="onBrand"
          style={styles.numberText}
        >
          {number}
        </AppText>
      </View>

      <AppText
        variant="body"
        color="feedInk"
        style={styles.description}
      >
        {description}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },

  number: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
  },

  numberText: {
    textAlign: "center",
  },

  description: {
    flex: 1,
  },
});