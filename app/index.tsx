import AppButton from "@/components/app-button";
import { colors } from "@/utils/colors";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        rowGap: 8,
      }}
    >
      <Text style={styles.title}>
        TANSTACK <Text style={{ color: colors.orange[500] }}>QUERY</Text>
      </Text>

      <AppButton
        title="Todo List (Page-based Pagination)"
        onPress={() =>
          router.push("/todo-list-page-based-pagination?_page=1&_limit=15")
        }
      />

      <AppButton title="All Posts" onPress={() => router.push("/posts")} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontWeight: "bold",
    fontSize: 24,
    alignSelf: "center",
  },
});
