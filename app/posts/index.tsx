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
import { delay } from "@/helpers/common.helper";
import { ApiRequest } from "@/services/api-request";
import { IPostItem } from "@/utils/types";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "@/utils/colors";
import { router } from "expo-router";

const AllPost = () => {
  const insets = useSafeAreaInsets();

  const { data, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      await delay(1000);
      return await ApiRequest<undefined, IPostItem[]>({
        method: "GET",
        url: `/posts?_limit=30`,
      });
    },
  });

  const renderItem: ListRenderItem<IPostItem> = ({ item }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.postItemContainer}
        onPress={() => router.push(`/posts/${item.id}`)}
      >
        <View style={styles.postItemIdContainer}>
          <Text style={styles.postItemId}>{item.id}</Text>
        </View>

        <Text style={styles.postItemTitle}>{item.title.toUpperCase()}</Text>

        <Text style={styles.postItemBoby}>{item.body}</Text>
      </TouchableOpacity>
    );
  };

  const listEmptyComponent = () => {
    return isLoading ? (
      <ActivityIndicator size={"large"} style={{ marginVertical: "auto" }} />
    ) : (
      <Text style={{ color: colors.gray[400] }}>Data is Empty</Text>
    );
  };

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      ListEmptyComponent={listEmptyComponent}
      contentContainerStyle={[
        styles.flatListContentContainer,
        { paddingBottom: insets.bottom },
      ]}
    />
  );
};

export default AllPost;

const styles = StyleSheet.create({
  postItemContainer: {
    backgroundColor: colors.gray[25],
    padding: 16,
    borderRadius: 16,
  },
  postItemIdContainer: {
    height: 40,
    width: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.black,
    marginBottom: 12,
  },
  postItemId: {
    color: colors.white,
    fontWeight: "bold",
  },
  postItemTitle: {
    color: colors.black,
    fontWeight: "bold",
    marginBottom: 4,
  },
  postItemBoby: {
    color: colors.gray[500],
  },
  flatListContentContainer: {
    padding: 16,
    rowGap: 12,
    flexGrow: 1, // để ListEmptyComponent chiếm full chiều cao
  },
});
