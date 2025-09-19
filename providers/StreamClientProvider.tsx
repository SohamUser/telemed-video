"use client";

import { StreamVideo, StreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState, type PropsWithChildren } from "react";

import { tokenProvider } from "@/actions/stream.actions";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;

export const StreamClientProvider = ({ children }: PropsWithChildren) => {
  const [videoClient, setVideoClient] = useState<StreamVideoClient>();

  // 👇 Hardcode user here (change id between doctor & patient)
  const user = {
    id: "doctor-1",      // 🔴 replace with "patient-1" when testing patient side
    name: "Doctor John", // display name
    image: "https://i.pravatar.cc/150?img=3", // optional avatar
  };

  useEffect(() => {
    if (!apiKey) throw new Error("Stream api key missing.");

    const client = new StreamVideoClient({
      apiKey,
      user,
      tokenProvider: () => tokenProvider(user.id), // pass id to server
    });

    setVideoClient(client);
  }, []);

  if (!videoClient) return <p>Loading video client...</p>;

  return <StreamVideo client={videoClient}>{children}</StreamVideo>;
};
