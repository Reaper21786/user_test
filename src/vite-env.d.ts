/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  // Add other env variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  onYouTubeIframeAPIReady: () => void;
  YT: {
    Player: any;
    PlayerState: {
      PLAYING: number;
      PAUSED: number;
      ENDED: number;
    };
  };
}

// Add RecordRTC types
declare module 'recordrtc' {
  export default class RecordRTC {
    constructor(stream: MediaStream, options: any);
    startRecording(): void;
    stopRecording(callback: () => void): void;
    getBlob(): Promise<Blob>;
  }
}

// Add WaveSurfer types
declare module 'wavesurfer.js' {
  export default class WaveSurfer {
    static create(options: any): WaveSurfer;
    load(url: string): void;
    play(): void;
    pause(): void;
    stop(): void;
    destroy(): void;
  }
}