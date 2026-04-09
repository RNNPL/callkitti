import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function HomeScreen() {
  const [mode, setMode] = useState<"none" | "create" | "join">("none");

  return (
    <View className="flex-1 bg-green-900 items-center justify-center px-6">
      
      {/* Title */}
      <Text className="text-4xl font-bold text-white mb-10">
        Call kitti
      </Text>

      {/* Buttons */}
      {mode === "none" && (
        <>
          <TouchableOpacity
            className="bg-yellow-500 w-70 py-4 rounded-2xl mb-4"
            onPress={() => setMode("create")}
          >
            <Text className="text-center text-lg font-bold">
              Create Room
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-blue-500 w-70 py-4 rounded-2xl"
            onPress={() => setMode("join")}
          >
            <Text className="text-center text-lg font-bold text-white">
              Join Room
            </Text>
          </TouchableOpacity>
        </>
      )}

      {/* Create Room UI */}
      {mode === "create" && (
        <View className="w-full">
          <Text className="text-white text-lg mb-4 text-center">
            Create a Room
          </Text>

          <TouchableOpacity
            className="bg-green-500  py-4 rounded-2xl mb-3"
            onPress={() => {
              // TODO: create room logic
            }}
          >
            <Text className="text-center W-70 font-bold text-lg">
              Start Room
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setMode("none")}>
            <Text className="text-center text-white">Back</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Join Room UI */}
      {mode === "join" && (
        <View className="w-full">
          <Text className="text-white text-lg mb-4 text-center">
            Join Room
          </Text>

          {/* Later: Input field */}

          <TouchableOpacity
            className="bg-blue-600 py-4 rounded-2xl mb-3"
            onPress={() => {
              // TODO: join room logic
            }}
          >
            <Text className="text-center font-bold text-lg text-white">
              Join
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setMode("none")}>
            <Text className="text-center text-white">Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}