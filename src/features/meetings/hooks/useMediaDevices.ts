'use client';

import { useState, useEffect, useCallback } from 'react';

export interface MediaDeviceInfoItem {
  deviceId: string;
  label: string;
  kind: MediaDeviceKind;
}

export function useMediaDevices() {
  const [audioInputs, setAudioInputs] = useState<MediaDeviceInfoItem[]>([]);
  const [audioOutputs, setAudioOutputs] = useState<MediaDeviceInfoItem[]>([]);
  const [videoInputs, setVideoInputs] = useState<MediaDeviceInfoItem[]>([]);

  const [selectedAudioInput, setSelectedAudioInputState] = useState<string>(() => {
    try {
      return localStorage.getItem('t2_pref_audio_input') || '';
    } catch {
      return '';
    }
  });

  const [selectedAudioOutput, setSelectedAudioOutputState] = useState<string>(() => {
    try {
      return localStorage.getItem('t2_pref_audio_output') || '';
    } catch {
      return '';
    }
  });

  const [selectedVideoInput, setSelectedVideoInputState] = useState<string>(() => {
    try {
      return localStorage.getItem('t2_pref_video_input') || '';
    } catch {
      return '';
    }
  });

  const setAudioInput = useCallback((deviceId: string) => {
    setSelectedAudioInputState(deviceId);
    try {
      localStorage.setItem('t2_pref_audio_input', deviceId);
    } catch {}
  }, []);

  const setAudioOutput = useCallback((deviceId: string) => {
    setSelectedAudioOutputState(deviceId);
    try {
      localStorage.setItem('t2_pref_audio_output', deviceId);
    } catch {}
  }, []);

  const setVideoInput = useCallback((deviceId: string) => {
    setSelectedVideoInputState(deviceId);
    try {
      localStorage.setItem('t2_pref_video_input', deviceId);
    } catch {}
  }, []);

  const enumerate = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.enumerateDevices) {
      return;
    }

    try {
      const devices = await navigator.mediaDevices.enumerateDevices();

      const aIns: MediaDeviceInfoItem[] = [];
      const aOuts: MediaDeviceInfoItem[] = [];
      const vIns: MediaDeviceInfoItem[] = [];

      let micIdx = 1;
      let speakerIdx = 1;
      let camIdx = 1;

      for (const d of devices) {
        if (d.kind === 'audioinput') {
          aIns.push({
            deviceId: d.deviceId,
            label: d.label || `Microphone ${micIdx++}`,
            kind: d.kind,
          });
        } else if (d.kind === 'audiooutput') {
          aOuts.push({
            deviceId: d.deviceId,
            label: d.label || `Speaker ${speakerIdx++}`,
            kind: d.kind,
          });
        } else if (d.kind === 'videoinput') {
          vIns.push({
            deviceId: d.deviceId,
            label: d.label || `Camera ${camIdx++}`,
            kind: d.kind,
          });
        }
      }

      setAudioInputs(aIns);
      setAudioOutputs(aOuts);
      setVideoInputs(vIns);

      // Default selection if none stored or current selection is invalid
      if (aIns.length > 0) {
        setSelectedAudioInputState((prev) => (prev && aIns.some((d) => d.deviceId === prev) ? prev : aIns[0].deviceId));
      }
      if (aOuts.length > 0) {
        setSelectedAudioOutputState((prev) => (prev && aOuts.some((d) => d.deviceId === prev) ? prev : aOuts[0].deviceId));
      }
      if (vIns.length > 0) {
        setSelectedVideoInputState((prev) => (prev && vIns.some((d) => d.deviceId === prev) ? prev : vIns[0].deviceId));
      }
    } catch (err) {
      console.warn('[useMediaDevices] Failed to enumerate devices:', err);
    }
  }, []);

  useEffect(() => {
    enumerate();

    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.addEventListener) {
      const handleDeviceChange = () => {
        enumerate();
      };
      navigator.mediaDevices.addEventListener('devicechange', handleDeviceChange);
      return () => {
        navigator.mediaDevices.removeEventListener('devicechange', handleDeviceChange);
      };
    }
  }, [enumerate]);

  return {
    audioInputs,
    audioOutputs,
    videoInputs,
    selectedAudioInput,
    selectedAudioOutput,
    selectedVideoInput,
    setAudioInput,
    setAudioOutput,
    setVideoInput,
    refreshDevices: enumerate,
  };
}

