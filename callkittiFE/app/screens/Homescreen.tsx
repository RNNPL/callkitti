import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { socket } from "../../lib/socket"; // adjust if path different

export default function HomeScreen() {
  const [mode, setMode] = useState<"none" | "create" | "join">("none");
  const [roomCode, setRoomCode] = useState("");
  const [createdRoom, setCreatedRoom] = useState("");
  useEffect(() => {
      socket.on("connect", () => {
    console.log("Connected to server:", socket.id);
  });
    socket.on("disconnect", () => {
    console.log("Disconnected from server");
  });

    socket.on("room_created", (code: string) => {
      console.log("Room created:", code);
      setCreatedRoom(code);
    });

    socket.on("room_joined", (code: string) => {
      console.log("Joined room:", code);

    });

    socket.on("error", (msg: string) => {
      console.log("Error:", msg);
    });

    return () => {
       socket.off("connect");
    socket.off("disconnect");
      socket.off("room_created");
      socket.off("room_joined");
      socket.off("error");
    };
  }, []);
  return (
    <View className="flex-1 bg-green-900 items-center justify-center px-6">
      {/* Title */}
      <Text className="text-4xl font-bold text-white mb-10">Call kitti</Text>

      {/* Buttons */}
      {mode === "none" && (
        <>
          <TouchableOpacity
            className="bg-yellow-500 w-70 py-4 rounded-2xl mb-4"
            onPress={() => setMode("create")}
          >
            <Text className="text-center text-lg font-bold">Create Room</Text>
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
              console.log("Create room clicked");
              socket.emit("create_room");
            }}
          >
            <Text className="text-center W-70 font-bold text-lg">
              Start Room
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setMode("none")}>
            <Text className="text-center text-white">Back</Text>
          </TouchableOpacity>
          {createdRoom !== "" && (
            <Text className="text-white text-center mt-4">
              Room Code: {createdRoom}
            </Text>
          )}
        </View>
      )}

      {/* Join Room UI */}
      {mode === "join" && (
        <View className="w-full">
          <Text className="text-white text-lg mb-4 text-center">Join Room</Text>

          {/* Later: Input field */}
          <TextInput
            placeholder="Enter Room Code"
            value={roomCode}
            onChangeText={setRoomCode}
            className="bg-white rounded-xl px-4 py-3 mb-3"
          />

          <TouchableOpacity
            className="bg-blue-600 py-4 rounded-2xl mb-3"
            onPress={() => {
              if (!roomCode.trim()) {
                console.log("Enter room code");
                return;
              }
              socket.emit("join_room", roomCode);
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
