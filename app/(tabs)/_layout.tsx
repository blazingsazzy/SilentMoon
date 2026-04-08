import { useEffect, useMemo, useState } from "react";
import { Tabs, useRouter, useSegments } from "expo-router";
import { StyleSheet } from "react-native";

import TabBarIcon from "@/components/ui/TabBarIcon";
import { useAppContext } from "@/context/AppContext";
import { colors, fonts } from "@/constants/theme";
import { getUser } from "@/lib/storage/user";

import HomeIcon from "@/assets/images/tab-home.svg";
import SleepIcon from "@/assets/images/tab-sleep.svg";
import MeditateIcon from "@/assets/images/tab-meditate.svg";
import MusicIcon from "@/assets/images/tab-music.svg";
import ProfileIcon from "@/assets/images/tab-profile.svg";

export default function TabsLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { sleepOnboardingSeen, isAppReady } = useAppContext();
  const [userName, setUserName] = useState<string>("Profile");

  const isSleepTheme = useMemo(() => {
  return (segments as string[]).includes("sleep");
}, [segments]);

  const activeIconColor = colors.white;
  const inactiveIconColor = isSleepTheme
    ? "rgba(235, 235, 245, 0.6)"
    : "#A0A3B1";

  const activeBackgroundColor = colors.primary;

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await getUser();
        if (user?.name) {
          setUserName(user.name);
        }
      } catch {
        // fallback stays "Profile"
      }
    };

    loadUser();
  }, []);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: [styles.tabBar, isSleepTheme && styles.sleepTabBar],
        tabBarLabelStyle: styles.tabLabel,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: inactiveIconColor,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              Icon={HomeIcon}
              focused={focused}
              color={focused ? activeIconColor : inactiveIconColor}
              activeBackgroundColor={activeBackgroundColor}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="sleep"
        options={{
          tabBarLabel: "Sleep",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              Icon={SleepIcon}
              focused={focused}
              color={focused ? activeIconColor : inactiveIconColor}
              activeBackgroundColor={activeBackgroundColor}
            />
          ),
        }}
        listeners={{
          tabPress: (e) => {
            if (!isAppReady) return;

            if (!sleepOnboardingSeen) {
              e.preventDefault();
              router.push("/sleep-welcome");
            }
          },
        }}
      />

      <Tabs.Screen
        name="meditate"
        options={{
          tabBarLabel: "Meditate",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              Icon={MeditateIcon}
              focused={focused}
              color={focused ? activeIconColor : inactiveIconColor}
              activeBackgroundColor={activeBackgroundColor}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="music"
        options={{
          tabBarLabel: "Music",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              Icon={MusicIcon}
              focused={focused}
              color={focused ? activeIconColor : inactiveIconColor}
              activeBackgroundColor={activeBackgroundColor}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: userName,
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              Icon={ProfileIcon}
              focused={focused}
              color={focused ? activeIconColor : inactiveIconColor}
              activeBackgroundColor={activeBackgroundColor}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    height: 70,
    paddingBottom: 10,
    paddingTop: 8,
  },
  sleepTabBar: {
    backgroundColor: "#03174C",
    borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabLabel: {
    fontFamily: fonts.medium,
    fontSize: 11,
    marginTop: 2,
  },
});