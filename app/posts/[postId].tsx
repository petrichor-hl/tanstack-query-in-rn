import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { Stack, useLocalSearchParams } from "expo-router";
import { colors } from "@/utils/colors";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ICommentItem, IPostItem } from "@/utils/types";
import { delay } from "@/helpers/common.helper";
import { ApiRequest } from "@/services/api-request";
import CommentItem from "@/components/comment-item";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SCREEN_WIDTH } from "@/utils/sizes";

const PostDetail = () => {
  const insets = useSafeAreaInsets();

  const { postId } = useLocalSearchParams<{
    postId: string;
  }>();

  const queryClient = useQueryClient();

  // Lấy posts từ cache và Tìm post tương ứng
  const posts = queryClient.getQueryData<IPostItem[]>(["posts"]);
  const postItem = posts?.find((p) => p.id === Number(postId));

  // Fetch comments của postId khi postItem tồn tại
  const { data, isLoading } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      await delay(1000);
      return await ApiRequest<undefined, ICommentItem[]>({
        method: "GET",
        url: `/posts/${postId}/comments`,
      });
    },
    enabled: !!postItem,
  });

  const renderItem: ListRenderItem<ICommentItem> = ({ item }) => {
    return <CommentItem item={item} />;
  };

  const listEmptyComponent = () => {
    return isLoading ? (
      <ActivityIndicator size={"large"} style={{ marginVertical: "auto" }} />
    ) : (
      <Text style={{ color: colors.gray[400] }}>Data is Empty</Text>
    );
  };

  if (postItem === undefined) {
    return <Text>NOT FOUND POST WITH POST_ID = {postId}</Text>;
  }

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <Stack.Screen options={{ title: `posts/${postId}` }} />

      <View style={styles.postItemContainer}>
        <View style={styles.postItemIdContainer}>
          <Text style={styles.postItemId}>{postItem.id}</Text>
        </View>

        <Text style={styles.postItemTitle}>{postItem.title.toUpperCase()}</Text>

        <Text style={styles.postItemBoby}>{postItem.body}</Text>
      </View>

      <Text style={styles.comments}>Comments:</Text>

      <FlatList
        data={data}
        renderItem={renderItem}
        ListEmptyComponent={listEmptyComponent}
        contentContainerStyle={styles.flatListContentContainer}
        style={{
          width: SCREEN_WIDTH,
          alignSelf: "center",
        }}
      />
    </View>
  );
};

export default PostDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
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
  comments: {
    color: colors.black,
    fontWeight: "bold",
    fontSize: 18,
    marginTop: 16,
    marginBottom: 8,
  },
  flatListContentContainer: {
    paddingHorizontal: 16,
    rowGap: 12,
    flexGrow: 1, // để ListEmptyComponent chiếm full chiều cao
  },
});
