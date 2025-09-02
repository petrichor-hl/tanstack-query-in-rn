import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { colors } from "@/utils/colors";
import { ICommentItem } from "@/utils/types";

interface CommentItemProps {
  item: ICommentItem;
}

const CommentItem = ({ item }: CommentItemProps) => {
  return (
    <View
      style={{
        padding: 16,
        borderRadius: 12,
        backgroundColor: colors.gray[25],
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 4,
        }}
      >
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.commentId}>#{item.id}</Text>
      </View>

      <Text numberOfLines={3} style={styles.commentBody}>
        {item.body}
      </Text>
    </View>
  );
};

export default CommentItem;

const styles = StyleSheet.create({
  email: {
    color: colors.black,
    fontWeight: "bold",
  },
  commentId: {
    color: colors.gray[500],
  },
  commentBody: {
    color: colors.black,
  },
});
