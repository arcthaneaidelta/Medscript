import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  // We can add custom backend calls here
  transcribe: (audioPath: string) => ipcRenderer.invoke('transcribe', audioPath),
  generateReport: (transcript: string, type: string) => ipcRenderer.invoke('generate-report', { transcript, type }),
  exportDocx: (data: any) => ipcRenderer.invoke('export-docx', data),
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
