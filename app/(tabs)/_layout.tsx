import { Drawer } from "expo-router/drawer";

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1a3d7c",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        drawerActiveTintColor: "#1a3d7c",
        drawerInactiveTintColor: "#333",
        drawerLabelStyle: {
          fontSize: 16,
        },
      }}
    >
      <Drawer.Screen
        name="home"
        options={{
          title: "Home",
        }}
      />

      <Drawer.Screen
        name="important-dates"
        options={{
          title: "Important Dates",
        }}
      />

      <Drawer.Screen
        name="pay-tuition"
        options={{
          title: "Pay Tuition",
        }}
      />

      <Drawer.Screen
        name="conference"
        options={{
          title: "Schedule Conference",
        }}
      />

      <Drawer.Screen
        name="staff"
        options={{
          title: "Staff",
        }}
      />
    </Drawer>
  );
}

