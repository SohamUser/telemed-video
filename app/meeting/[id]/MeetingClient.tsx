// app/meeting/[id]/MeetingClient.tsx
"use client";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import {
  Call,
  StreamCall,
  StreamTheme,
  useStreamVideoClient,
} from "@stream-io/video-react-sdk";
import { useEffect, useRef, useState } from "react";

import { MeetingRoom } from "@/components/meeting-room";
import { MeetingSetup } from "@/components/meeting-setup";

export default function MeetingClient({ id }: { id: string }) {
  const client = useStreamVideoClient();
  const [call, setCall] = useState<Call | undefined>();
  const callRef = useRef<Call | null>(null);

  // create the call object once and keep it (do NOT call join() here)
  useEffect(() => {
    if (!client) return;
    if (callRef.current) {
      // already created
      setCall(callRef.current);
      return;
    }

    const c = client.call("default", id);
    callRef.current = c;
    setCall(c);

    // cleanup on unmount
    return () => {
      (async () => {
        try {
          // leave if joined
          await c.leave();
        } catch (err) {
          // ignore
        } finally {
          callRef.current = null;
        }
      })();
    };
  }, [client, id]);

  if (!call) return <p>loading...</p>;

  // MeetingSetup will call call.join() when user clicks "Join meeting"
  // MeetingRoom expects the call to be joined and uses useCall hooks internally
  return (
    <StreamCall call={call}>
      <StreamTheme>
        <main className="h-screen w-full">
          <MeetingManager call={call} />
        </main>
      </StreamTheme>
    </StreamCall>
  );
}

/**
 * Manager component to choose setup vs room.
 * Keeps isSetupComplete local and renders your existing components.
 */
function MeetingManager({ call }: { call: Call }) {
  const [isSetupComplete, setIsSetupComplete] = useState(false);

  return (
    <>
      {!isSetupComplete ? (
        <MeetingSetup setIsSetupComplete={setIsSetupComplete} />
      ) : (
        <MeetingRoom />
      )}
    </>
  );
}
