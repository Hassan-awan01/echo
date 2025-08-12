"use client";
import { Button } from "@workspace/ui/components/button";

import { useVapi } from "@/module/widget/vapi/use-vapi";
export default function Page() {
  const {
    isConnected,
    isConnecting,
    isSpeechActive,
    messages,
    startCall,
    endCall,
  } = useVapi();
  return (
    <div className="flex items-center justify-center min-h-svh  mx-auto w-full max-w-md flex-col">
      <Button onClick={() => startCall()}>Start Call</Button>
      <Button onClick={() => endCall()}>End Call</Button>
      <p>isConnected: {`${isConnected}`}</p>
      <p>isConnecting: {`${isConnecting}`}</p>
      <p>isSpeaking: {`${isSpeechActive}`}</p>
      <p>messages: {`${JSON.stringify(messages)}`}</p>
    </div>
  );
}
