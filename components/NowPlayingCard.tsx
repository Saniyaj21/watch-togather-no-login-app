import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../contexts/ThemeContext";
import { useRoom } from "../contexts/RoomContext";
import ConfirmDialog from "./ConfirmDialog";

type Props = { myName: string };

// Shows the video currently in the player. The host can remove it for everyone.
export default function NowPlayingCard({ myName }: Props) {
  const { theme } = useTheme();
  const { state, clearVideo } = useRoom();
  const [confirmVisible, setConfirmVisible] = useState(false);

  if (!state.videoUrl) return null;

  const isHost = state.hostName === myName;
  const displayUrl =
    state.videoUrl.length > 45 ? state.videoUrl.slice(0, 42) + "..." : state.videoUrl;

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Ionicons name="play-circle" size={18} color={theme.primary} />
      <View style={styles.info}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Now playing</Text>
        <Text style={[styles.url, { color: theme.text }]} numberOfLines={1}>
          {displayUrl}
        </Text>
      </View>
      {isHost && (
        <TouchableOpacity
          onPress={() => setConfirmVisible(true)}
          style={[styles.removeBtn, { backgroundColor: theme.danger + "22" }]}
          activeOpacity={0.7}
          hitSlop={{ top: 6, right: 6, bottom: 6, left: 6 }}
          accessibilityLabel="Remove current video"
        >
          <Ionicons name="close" size={14} color={theme.danger} />
          <Text style={[styles.removeText, { color: theme.danger }]}>Remove</Text>
        </TouchableOpacity>
      )}

      <ConfirmDialog
        visible={confirmVisible}
        icon="close-circle-outline"
        title="Remove video"
        message="This removes the current video from the player for everyone in the room."
        confirmLabel="Remove"
        destructive
        onConfirm={() => {
          setConfirmVisible(false);
          clearVideo();
        }}
        onCancel={() => setConfirmVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 12,
    marginTop: 12,
    gap: 10,
  },
  info: { flex: 1, gap: 2 },
  label: { fontSize: 11, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },
  url: { fontSize: 13, fontWeight: "500" },
  removeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    height: 28,
    borderRadius: 6,
  },
  removeText: { fontSize: 12, fontWeight: "600" },
});
