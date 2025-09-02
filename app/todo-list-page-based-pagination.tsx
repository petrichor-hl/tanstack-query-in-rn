import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { PaginationParams, ITodoItem } from "@/utils/types";
import { colors } from "@/utils/colors";
import { ApiRequest } from "@/services/api-request";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { delay } from "@/helpers/common.helper";
import TodoItem from "@/components/todo-item";

const TodoListPageBasedPagination = () => {
  const insets = useSafeAreaInsets();

  const { _page, _limit } = useLocalSearchParams<{
    _page: string;
    _limit: string;
  }>();

  const { data, isLoading } = useQuery({
    queryKey: ["todos", _page],
    queryFn: async () => {
      await delay(1000);
      return await ApiRequest<PaginationParams, ITodoItem[]>({
        method: "GET",
        url: `/todos?_page=${_page}&${_limit}`,
      });
    },
  });

  const renderItem: ListRenderItem<ITodoItem> = ({ item }) => {
    return <TodoItem item={item} />;
  };

  const disabledBack = _page === "1";
  const disabledNext = Number(_page) === Math.ceil(200 / Number(_limit));

  const listEmptyComponent = () => {
    return isLoading ? (
      <ActivityIndicator size={"large"} style={{ marginVertical: "auto" }} />
    ) : (
      <Text style={{ color: colors.gray[400] }}>Data is Empty</Text>
    );
  };

  return (
    <React.Fragment>
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.button,
            disabledBack && { backgroundColor: colors.gray[300] },
          ]}
          disabled={disabledBack}
          onPress={() => router.setParams({ _page: Number(_page) - 1 })}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>

        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Page {_page}</Text>

        <TouchableOpacity
          style={[
            styles.button,
            disabledNext && { backgroundColor: colors.gray[300] },
          ]}
          disabled={disabledNext}
          onPress={() => router.setParams({ _page: Number(_page) + 1 })}
        >
          <Ionicons name="arrow-forward" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        ListEmptyComponent={listEmptyComponent}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: insets.bottom,
          rowGap: 12,
          flexGrow: 1,
        }}
      />
    </React.Fragment>
  );
};

export default TodoListPageBasedPagination;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  button: {
    width: 40,
    height: 40,
    backgroundColor: colors.rose[600],
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
