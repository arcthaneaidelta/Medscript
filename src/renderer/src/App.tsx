import { useState } from 'react'
import { 
  Mic, 
  History, 
  Settings, 
  FileText, 
  ChevronLeft, 
  ChevronRight,
  PlusCircle,
  Stethoscope,
  LogOut
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn, isDesktop } from './utils'
import ReviewInterface from './ReviewInterface'
import SettingsView from './SettingsView'
import HistoryView from './HistoryView'
import TemplatesView from './TemplatesView'
import LoadingScreen from './LoadingScreen'


export default function App() {
  const [activeTab, setActiveTab] = useState('new')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [sessionTranscript, setSessionTranscript] = useState([])
  const [isLoading, setIsLoading] = useState(true)


  const handleTranscription = (transcript) => {
    setSessionTranscript(transcript)
    setActiveTab('review')
  }

  const handleExport = async (type, format) => {
    console.log(`[Demo] Exporting ${type} as ${format}`)
    if (isDesktop) {
      // Logic for Electron bridge would go here
      // window.api.exportDocument(type, format)
    } else {
      // Mock download behavior for web demo
      const blob = new Blob([`MedScript Pro ${type} report content demo`], { type: 'text/plain' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `medscript_${type}_${format}.txt`
      a.click()
    }
  }

  const menuItems = [
    { id: 'new', label: 'New Consultation', icon: PlusCircle },
    { id: 'history', label: 'Recent History', icon: History },
    { id: 'templates', label: 'Templates', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onFinished={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className="flex h-screen bg-background text-charcoal overflow-hidden font-sans">

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 80 }}
        className="glass-card h-[calc(100vh-2rem)] m-4 flex flex-col items-stretch overflow-hidden bg-white/50"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-charcoal rounded-lg flex items-center justify-center text-white">
            <Stethoscope size={20} />
          </div>
          {sidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-display font-semibold tracking-tight text-lg"
            >
              MedScript Pro
            </motion.span>
          )}
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                activeTab === item.id 
                  ? "bg-charcoal text-white shadow-soft" 
                  : "text-charcoal-muted hover:bg-gray-100"
              )}
            >
              <item.icon size={20} className={cn(activeTab === item.id ? "text-white" : "text-charcoal-soft group-hover:text-charcoal")} />
              {sidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-medium"
                >
                  {item.label}
                </motion.span>
              )}
            </button>
          ))}
        </nav>

        {!isDesktop && (
           <div className="px-6 py-4">
              <div className="bg-emerald-50 text-[10px] text-emerald-600 font-bold p-2 rounded-lg border border-emerald-100 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                WEB DEMO ACTIVE
              </div>
           </div>
        )}

        <div className="p-3 border-t border-gray-100">
           <button
            onClick={() => setActiveTab('signout')}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
              activeTab === 'signout' ? "bg-red-50 text-red-600 shadow-sm" : "text-charcoal-muted hover:bg-red-50 hover:text-red-600"
            )}
          >
            <LogOut size={20} />
            {sidebarOpen && <span className="font-medium">Sign Out</span>}
          </button>

          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full mt-2 flex items-center justify-center p-2 text-charcoal-soft hover:text-charcoal transition-colors"
          >
            {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto p-4 pl-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-full w-full"
          >
            {activeTab === 'new' && (
              <ConsultationView onResult={handleTranscription} />
            )}
            {activeTab === 'review' && (
              <ReviewInterface 
                transcript={sessionTranscript} 
                onRegenerate={() => {}} 
                onExport={handleExport}
              />
            )}
            {activeTab === 'history' && <HistoryView />}
            {activeTab === 'templates' && <TemplatesView />}
            {activeTab === 'settings' && <SettingsView />}
            {activeTab === 'signout' && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12">
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-6">
                  <LogOut size={32} />
                </div>
                <h2 className="text-2xl font-display font-semibold mb-2">Sign Out</h2>
                <p className="text-charcoal-muted max-w-sm mb-8">
                  Are you sure you want to end your session? All local data is securely saved.
                </p>
                <div className="flex gap-4">
                  <button onClick={() => setActiveTab('new')} className="btn-secondary">Cancel</button>
                  <button className="btn-primary bg-red-600 hover:bg-red-700">Confirm Sign Out</button>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

    </div>
    </>
  )
}


function ConsultationView({ onResult }) {
  const [isRecording, setIsRecording] = useState(false)

  return (
    <div className="h-full flex flex-col gap-6 p-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">New Consultation</h1>
          <p className="text-charcoal-muted mt-1">Ready to record orthodontic session</p>
        </div>
        <div className="text-xs text-charcoal-soft font-mono uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full">
          ID: #8392-ORTO
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
        {/* Recording Panel */}
        <section className="glass-card p-12 flex flex-col items-center justify-center relative overflow-hidden bg-white">
          <div className="absolute top-0 left-0 w-full h-1 bg-gray-50 opacity-10"></div>
          
          <div className="relative mb-12">
            <motion.button
              onClick={() => setIsRecording(!isRecording)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-premium",
                isRecording ? "bg-red-500 scale-110" : "bg-charcoal"
              )}
            >
              {isRecording ? (
                <div className="w-8 h-8 bg-white rounded-sm animate-pulse" />
              ) : (
                <Mic size={32} className="text-white" />
              )}
            </motion.button>
            
            {isRecording && (
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-red-500 rounded-full -z-10"
              />
            )}
          </div>

          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">{isRecording ? "Recording Live" : "Start Recording"}</h2>
            <p className="text-charcoal-muted max-w-xs mx-auto">
              {isRecording 
                ? "Orthodontic session in progress. Speak clearly."
                : "Capture patient dialogue and clinical observations."}
            </p>
          </div>

          {/* Fake Waveform */}
          <div className="mt-12 h-16 flex items-center gap-1">
            {[...Array(24)].map((_, i) => (
              <motion.div
                key={i}
                animate={isRecording ? { 
                  height: [10, Math.random() * 40 + 10, 10] 
                } : { height: 4 }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                className={cn("w-1 rounded-full transition-colors", isRecording ? "bg-red-400" : "bg-gray-200")}
              />
            ))}
          </div>

          <div className="mt-8 font-mono text-charcoal-muted text-sm tracking-widest">
            {isRecording ? "00:12:45" : "00:00:00"}
          </div>
        </section>

        {/* Live Transcript / Preview */}
        <section className="flex flex-col gap-6">
          <div className="glass-card flex-1 p-8 bg-gray-50/50 border-dashed border-2 border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-charcoal-muted uppercase text-xs tracking-widest">Live Transcript (French)</h3>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-emerald-600 font-bold">READY</span>
              </div>
            </div>
            
            <div className="space-y-4 opacity-40 select-none">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
            
            <div className="mt-12 text-center text-charcoal-soft text-sm italic">
               Waiting for clinical session to begin...
            </div>
          </div>
          
          <div className="flex gap-3">
             <button className="flex-1 btn-secondary text-sm" onClick={() => setIsRecording(false)}>Cancel</button>
             <button 
              onClick={() => {
                // Mock result
                onResult([
                  { start: 0, end: 5, speaker: 'doctor', text: "Bonjour, comment se passe l'adaptation avec vos nouveaux élastiques ?" },
                  { start: 5, end: 8, speaker: 'patient', text: "Un peu difficile au début, mais ça va mieux maintenant." },
                  { start: 8, end: 12, speaker: 'doctor', text: "C'est normal. L'alignement progresse bien, nous allons resserrer un peu aujourd'hui." }
                ])
              }}
              disabled={isRecording}
              className={cn("flex-1 btn-primary text-sm", isRecording && "opacity-50 cursor-not-allowed")}
            >
              Finish & Generate
            </button>
          </div>

        </section>
      </div>

      <footer className="text-[10px] text-charcoal-soft text-center mt-auto opacity-50">
        Data staying on this device • Secured by MedScript Pro • v1.0.0 Alpha • oiseau
      </footer>
    </div>
  )
}
