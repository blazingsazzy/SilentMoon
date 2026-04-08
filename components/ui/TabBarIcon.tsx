import { StyleSheet, View } from "react-native";
import { SvgProps } from "react-native-svg";

interface TabBarIconProps {
  Icon: React.FC<SvgProps>;
  focused: boolean;
  color?: string;
  activeBackgroundColor?: string;
}

export default function TabBarIcon({
  Icon,
  focused,
  color,
  activeBackgroundColor,
}: TabBarIconProps) {
  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.iconContainer,
          focused && {
            backgroundColor: activeBackgroundColor ?? "#8E97FD",
          },
        ]}
      >
        <Icon width={22} height={22} color={color} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
});