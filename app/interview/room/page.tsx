import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import RoomContent from "./RoomContent";

function RoomLoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-white font-mono">
      <div className="flex items-center gap-3">
        <Loader2 className="w-6 h-6 animate-spin text-cyber-cyan" />
        <span>Loading Interview Room...</span>
      </div>
    </div>
  );
}

export default function InterviewRoomPage() {
  return (
    <Suspense fallback={<RoomLoadingFallback />}>
      <RoomContent />
    </Suspense>
  );
}
