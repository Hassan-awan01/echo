"use client";
import { useEffect, useState } from "react";
import Vapi from "@vapi-ai/web";

interface TranscriptMessage {
  role: "user" | "assistant";
  text: string;
}

export const useVapi = () => {
  const [vapi, setVapi] = useState<Vapi | null>(null);
  const [isSpeechActive, setIsSpeechActive] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);

  useEffect(() => {
    const vapiInstance = new Vapi("");
    setVapi(vapiInstance);
    vapiInstance.on("call-start", () => {
      setIsConnected(true);
      setIsConnecting(false);
      setMessages([]);
    });
    vapiInstance.on("call-end", () => {
      setIsConnected(false);
      setIsConnecting(false);
      setIsSpeechActive(false);
    });
    vapiInstance.on("speech-start", () => {
      setIsSpeechActive(true);
    });
    vapiInstance.on("speech-end", () => {
      setIsSpeechActive(false);
    });
    vapiInstance.on("message", (message) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        setMessages((prev) => [
          ...prev,
          {
            role: message.role === "user" ? "user" : "assistant",
            text: message.transcript,
          },
        ]);
      }
    });
    vapiInstance.on("error", (error) => {
      console.log(error, "VAPI ERROR");
      setIsConnecting(false);
    });

    return () => {
      vapiInstance?.stop();
    };
  }, []);

  const startCall = () => {
    setIsConnecting(true);
    if (vapi) vapi.start("");
  };

  const endCall = () => {
    setIsConnecting(false);
    if (vapi) vapi.stop();
  };

  return {
    isConnected,
    isConnecting,
    isSpeechActive,
    messages,
    startCall,
    endCall,
  };
};
