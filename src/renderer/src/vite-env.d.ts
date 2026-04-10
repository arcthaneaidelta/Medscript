/// <reference types="vite/client" />

interface Window {
  api: {
    transcribe: (audioPath: string) => Promise<any>;
    generateReport: (transcript: string, type: string) => Promise<any>;
    exportDocx: (data: any) => Promise<any>;
  };
}
