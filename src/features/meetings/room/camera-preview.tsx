'use client';

import { useEffect, useRef, useState, useCallback } from "react";
import { VideoOff, RefreshCw, ShieldAlert } from "lucide-react";
import { AiOrb } from "@/packages/ui/ai-effects";

type PermState = "idle" | "requesting" | "granted" | "denied" | "unsupported" | "unavailable" | "error";

interface CameraPreviewProps {
  detectedPhrase?: string;
  camOn: boolean;
  deviceId?: string;
  avatarUrl?: string | null;
  name?: string;
  isSpeaking?: boolean;
}

export function CameraPreview({
  detectedPhrase,
  camOn,
  deviceId,
  avatarUrl,
  name = 'You',
  isSpeaking = false,
}: CameraPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [permState, setPermState] = useState<PermState>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => { t.stop(); t.enabled = false; });
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  const startCamera = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setPermState("unavailable");
      setErrorMsg("Camera API not available. Please use HTTPS and a modern browser.");
      return;
    }

    setPermState("requesting");
    setErrorMsg(null);

    const deviceConstraints = deviceId ? { deviceId: { exact: deviceId } } : {};

    // Try constraint levels from strictest to most permissive
    const cascades = [
      {
        video: {
          ...deviceConstraints,
          width: { ideal: 1280, min: 640 },
          height: { ideal: 720, min: 480 },
          frameRate: { ideal: 30, min: 15 },
        },
      },
      {
        video: {
          ...deviceConstraints,
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
      },
      { video: deviceId ? { deviceId: { exact: deviceId } } : true },
      { video: true },
    ];

    for (const constraints of cascades) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
        setPermState("granted");
        setErrorMsg(null);
        return;
      } catch (err: unknown) {
        const errorObj = err as { name?: string };
        const errName = errorObj?.name ?? "";
        if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
          setPermState("denied");
          setErrorMsg("Camera permission was denied. Please allow camera access in your browser or device settings.");
          return;
        }
        if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
          setPermState("unavailable");
          setErrorMsg("No camera found on this device.");
          return;
        }
        if (errName === "NotReadableError" || errName === "TrackStartError") {
          setPermState("error");
          setErrorMsg("Camera is in use by another application. Please close it and try again.");
          return;
        }
      }
    }

    setPermState("error");
    setErrorMsg("Could not start camera. Check your device settings.");
  }, [deviceId]);

  useEffect(() => {
    let active = true;
    if (camOn) {
      void (async () => {
        await startCamera();
        if (!active) stopStream();
      })();
    } else {
      stopStream();
      queueMicrotask(() => {
        setPermState("idle");
        setErrorMsg(null);
      });
    }
    return () => {
      active = false;
      stopStream();
    };
  }, [camOn, startCamera, stopStream]);

  const isBlocked = permState === "denied" || permState === "unavailable" || permState === "error";
  const isLoading = permState === "requesting";
  const initials = (name || 'U').slice(0, 2).toUpperCase();

  return (
    <div className="relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#202124] flex items-center justify-center">

      {/* Real Video Stream */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        controls={false}
        className={`absolute inset-0 w-full h-full object-cover scale-x-[-1] transition-opacity duration-300 ${
          camOn && permState === "granted" ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Off state — Google Meet signature circular avatar */}
      {(!camOn || permState === "idle") && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#282a2d]">
          <div className="relative">
            {isSpeaking && (
              <span className="absolute -inset-3 rounded-full bg-emerald-400/20 animate-ping" />
            )}
            <div className={`size-24 sm:size-32 rounded-full overflow-hidden shadow-2xl border-2 border-white/10 flex items-center justify-center bg-gradient-to-tr from-[#3c4043] to-[#5f6368] ${
              isSpeaking ? 'ring-4 ring-emerald-400/40' : ''
            }`}>
              {avatarUrl ? (
                <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl sm:text-4xl font-semibold text-white tracking-wider">
                  {initials}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Loading / requesting permission */}
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#202124]/90 backdrop-blur-sm gap-3 z-30">
          <div className="size-9 rounded-full border-2 border-t-transparent border-blue-500 animate-spin" />
          <p className="text-white/80 text-xs font-medium">Starting camera…</p>
        </div>
      )}

      {/* Permission denied / error */}
      {isBlocked && camOn && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#202124]/95 backdrop-blur-sm gap-3 px-6 text-center z-30">
          <div className="size-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <ShieldAlert className="size-6 text-amber-400" />
          </div>
          <p className="text-white/85 text-xs font-medium leading-relaxed max-w-xs">{errorMsg}</p>
          {permState === "error" && (
            <button
              onClick={startCamera}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-colors"
            >
              <RefreshCw className="size-3" />
              Try Again
            </button>
          )}
        </div>
      )}

      {/* Translated phrase bubble if present */}
      {detectedPhrase && camOn && permState === "granted" && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[80%] z-20">
          <div className="bg-black/80 backdrop-blur px-4 py-2 rounded-xl text-center border border-white/10 shadow-lg">
            <p className="text-sm font-medium text-white">&quot;{detectedPhrase}&quot;</p>
          </div>
        </div>
      )}
    </div>
  );
}
