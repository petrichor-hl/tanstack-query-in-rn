import { Text, View } from "react-native";
import React from "react";
import { colors } from "@/utils/colors";
import { ITodoItem } from "@/utils/types";
import Feather from "@expo/vector-icons/Feather";

interface TodoItemProps {
  item: ITodoItem;
}

const TodoItem = ({ item }: TodoItemProps) => {
  return (
    <View
      style={{
        borderRadius: 12,
        backgroundColor: item.completed
          ? colors.success[100]
          : colors.indigo[100],
        flexDirection: "row",
        alignItems: "stretch", // 👈 quan trọng
        overflow: "hidden",
        paddingRight: 16,
      }}
    >
      <View
        style={{
          width: 50,
          backgroundColor: item.completed
            ? colors.success[600]
            : colors.indigo[600],
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: colors.white, fontWeight: "bold" }}>
          #{item.id}
        </Text>
      </View>

      <Text
        style={{
          flex: 1,
          margin: 16,
          textDecorationLine: item.completed ? "line-through" : "none",
        }}
      >
        {item.title}
      </Text>

      {item.completed && (
        <Feather
          name="check-circle"
          size={20}
          color={colors.success[500]}
          style={{ alignSelf: "center" }}
        />
      )}
    </View>
  );
};

export default TodoItem;
