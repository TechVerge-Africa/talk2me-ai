'use client';

import React from 'react';
import { Track, LocalParticipant, RemoteParticipant } from 'livekit-client';
import { useTracks, isTrackReference, VideoTrack as LiveKitVideoTrack, TrackReferenceOrPlaceholder } from '@livekit/components-react';
import { Mic, MicOff } from 'lucide-react';

interface ParticipantVideoProps {
  participant: LocalParticipant | RemoteParticipant;
  source?: Track.Source;
  className?: string;
  mirrored?: boolean;
  raised?: boolean;
  reactions?: { id: string; sender_id: string; emoji: string; timestamp: string }[];
  isMain?: boolean;
  trackRef?: TrackReferenceOrPlaceholder;
  hideBadge?: boolean;
}

// Renders a single video tile for a participant
export function ParticipantVideo({ 
  participant, 
  source = Track.Source.Camera, 
  className, 
  mirrored, 
  raised, 
  reactions, 
  isMain = false,
  trackRef: externalTrackRef,
  hideBadge = false,
}: ParticipantVideoProps) {
  // Only query all tracks if externalTrackRef was not provided by parent
  const internalTracks = useTracks(externalTrackRef ? [] : [source]);
  const trackRef = externalTrackRef ?? internalTracks.find(t => t.participant.identity === participant.identity);

  const displayName = participant.name || participant.identity;
  const initials = displayName.slice(0, 2).toUpperCase();
  const isSpeaking = participant.isSpeaking;
  const isMicEnabled = participant.isMicrophoneEnabled;
  const isLocal = participant instanceof LocalParticipant;

  // Try parsing metadata for custom avatar URL if present
  let avatarUrl: string | null = null;
  try {
    if (participant.metadata) {
      const parsed = JSON.parse(participant.metadata);
      if (parsed.avatar_url) avatarUrl = parsed.avatar_url;
    }
  } catch {}

  const hasVideo = trackRef && isTrackReference(trackRef) && trackRef.publication?.isSubscribed !== false && !trackRef.publication?.isMuted;

  // Deterministic Google Meet warm/cool palette based on participant identity
  const meetBgColors = [
    '#5c442c', // warm chestnut (Abdul Latif Sulley)
    '#6b5329', // golden amber (IS-HAQ)
    '#1f3a5f', // slate navy (Adejoh Kelvin)
    '#5a2e22', // deep terracotta (ninsau fatawu)
    '#2d4a3e', // forest spruce
    '#4a3250', // deep plum
  ];
  let charCodeSum = 0;
  for (let i = 0; i < (participant.identity || '').length; i++) {
    charCodeSum += (participant.identity || '').charCodeAt(i);
  }
  const tileBgColor = meetBgColors[charCodeSum % meetBgColors.length];

  return (
    <div 
      className={`relative overflow-hidden bg-[#202124] transition-all duration-300 rounded-2xl sm:rounded-3xl flex items-center justify-center ${className ?? ''} ${
        isSpeaking 
          ? 'ring-2 ring-blue-500 shadow-[0_0_24px_rgba(59,130,246,0.3)]' 
          : ''
      }`}
    >
      {hasVideo ? (
        <LiveKitVideoTrack
          trackRef={trackRef}
          className={`w-full h-full object-cover ${mirrored ? 'scale-x-[-1]' : ''}`}
        />
      ) : (
        /* Google Meet signature centered circular avatar against camera-off background */
        <div 
          className="w-full h-full flex items-center justify-center relative transition-colors duration-300"
          style={{ backgroundColor: tileBgColor }}
        >
          <div className="relative">
            {isSpeaking && (
              <span className="absolute -inset-2.5 sm:-inset-3.5 rounded-full bg-white/20 animate-ping pointer-events-none" />
            )}
            <div 
              className={`size-20 sm:size-24 md:size-28 rounded-full overflow-hidden shadow-xl border border-white/10 flex items-center justify-center bg-[#3c4043] text-white transition-transform ${
                isSpeaking ? 'ring-4 ring-white/50 scale-105' : ''
              }`}
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt={displayName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl sm:text-3xl font-medium tracking-wide">
                  {initials}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Top-Right Mute Status Badge (Matches Google Meet Screenshot) */}
      {!isMicEnabled && (
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 size-7 sm:size-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/90 shadow-md">
          <MicOff className="size-3.5 text-white/80" />
        </div>
      )}

      {/* Raised hand indicator — top-left */}
      {raised && (
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-30 flex items-center gap-1 px-2.5 py-1 bg-amber-400 text-amber-950 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm animate-bounce">
          <span>✋</span>
          <span>Raised</span>
        </div>
      )}

      {/* Reaction overlay: show latest reaction for this participant */}
      {reactions && reactions.length > 0 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30">
          {reactions.slice(-1).map(r => (
            <div key={r.id} className="text-5xl animate-pop drop-shadow-xl">{r.emoji}</div>
          ))}
        </div>
      )}

      {/* Google Meet signature Bottom-Left Plain Name Badge */}
      {!hideBadge && (
        <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-6 z-30 flex items-center gap-2 select-none pointer-events-none">
          <span className="text-white text-xs sm:text-sm font-medium tracking-wide drop-shadow-md truncate max-w-[200px] sm:max-w-[320px]">
            {displayName}{isLocal ? ' (You)' : ''}
          </span>
        </div>
      )}
    </div>
  );
}

// Screen share track renderer
export function ScreenShareView({ className }: { className?: string }) {
  const tracks = useTracks([Track.Source.ScreenShare]);
  const screenTrack = tracks[0];

  if (!screenTrack || !isTrackReference(screenTrack)) return null;

  return (
    <div className={`relative overflow-hidden bg-black rounded-2xl ${className ?? ''}`}>
      <LiveKitVideoTrack
        trackRef={screenTrack}
        className="w-full h-full object-contain"
      />
      <div className="absolute top-3 left-3 px-3 py-1.5 bg-red-500/90 backdrop-blur-sm rounded-lg text-white text-[10px] font-bold uppercase tracking-wide flex items-center gap-1.5 shadow-lg">
        <span className="size-1.5 rounded-full bg-white animate-pulse" />
        Screen Share
      </div>
    </div>
  );
}

