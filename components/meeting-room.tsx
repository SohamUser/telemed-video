"use client";

import {
  CallControls,
  CallParticipantsList,
  CallStatsButton,
  CallingState,
  PaginatedGridLayout,
  SpeakerLayout,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { LayoutList, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type CallLayoutType = "grid" | "speaker-left" | "speaker-right";

export const MeetingRoom = () => {
  const router = useRouter();
  const [showParticipants, setShowParticipants] = useState(false);
  const [layout, setLayout] = useState<CallLayoutType>("speaker-left");

  const { useCallCallingState } = useCallStateHooks();
  const callingState = useCallCallingState();

  if (callingState !== CallingState.JOINED) return <p>Loading...</p>;

  const CallLayout = () => {
    switch (layout) {
      case "grid":
        return <PaginatedGridLayout />;
      case "speaker-right":
        return <SpeakerLayout participantsBarPosition="left" />;
      default:
        return <SpeakerLayout participantsBarPosition="right" />;
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-white">
      <div className="relative flex size-full items-center justify-center">
        <div className="flex size-full max-w-[1000px] items-center">
          <CallLayout />
        </div>

        {/* Participants list overlay on mobile */}
        {showParticipants && (
          <div className="absolute inset-y-0 right-0 w-64 bg-[#1e1e1e] z-20 md:static md:block">
            <CallParticipantsList onClose={() => setShowParticipants(false)} />
          </div>
        )}
      </div>

      {/* Controls - sticky bottom */}
      <div className="fixed bottom-0 flex w-full flex-wrap items-center justify-center gap-3 p-2 bg-[#111]/80 backdrop-blur-md">
        <CallControls onLeave={() => router.push("/")} />
        <CallStatsButton />
        <button
          onClick={() => setShowParticipants((prev) => !prev)}
          className="rounded-2xl bg-[#19232D] px-3 py-2 hover:bg-[#4C535B]"
        >
          <Users size={20} />
        </button>
        <button
          onClick={() =>
            setLayout((prev) =>
              prev === "grid" ? "speaker-left" : prev === "speaker-left" ? "speaker-right" : "grid"
            )
          }
          className="rounded-2xl bg-[#19232D] px-3 py-2 hover:bg-[#4C535B]"
        >
          <LayoutList size={20} />
        </button>
      </div>
    </div>
  );
};
