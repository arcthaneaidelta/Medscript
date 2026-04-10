import { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  Cpu, 
  Globe, 
  Shield, 
  Save, 
  Zap,
  HardDrive
} from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from './utils'

export default function SettingsView() {
  const [modelSize, setModelSize] = useState('base')
  const [language, setLanguage] = useState('fr')
  const [localOnly, setLocalOnly] = useState(true)

  return (
    <div className="h-full flex flex-col gap-8 p-12 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-display font-semibold tracking-tight">System Settings</h1>
        <p className="text-charcoal-muted mt-1">Configure your clinical workspace and AI parameters</p>
      </header>

      <div className="space-y-8">
        {/* AI Configuration */}
        <section className="glass-card p-8 bg-white/50">
          <div className="flex items-center gap-3 mb-6">
            <Cpu className="text-accent-blue" size={20} />
            <h2 className="text-lg font-semibold">Transcription Engine</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-charcoal-muted">Whisper Model Size</label>
              <select 
                value={modelSize}
                onChange={(e) => setModelSize(e.target.value)}
                className="w-full input-field bg-white"
              >
                <option value="tiny">Tiny (Fastest, low accuracy)</option>
                <option value="base">Base (Recommended for Phase 1)</option>
                <option value="small">Small (Better French nuances)</option>
                <option value="medium">Medium (High accuracy, slower)</option>
                <option value="large-v3">Large-v3 (Clinical Grade, requires GPU)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-charcoal-muted">Primary Language</label>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full input-field bg-white"
              >
                <option value="fr">French (Français)</option>
                <option value="en">English</option>
                <option value="auto">Auto-detect</option>
              </select>
            </div>
          </div>
        </section>

        {/* Privacy & Security */}
        <section className="glass-card p-8 bg-white/50">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="text-emerald-500" size={20} />
            <h2 className="text-lg font-semibold">Privacy & Continuity</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="font-medium text-charcoal">Local-Only Processing</p>
                <p className="text-sm text-charcoal-muted">Ensures all clinical data stays on this device. No cloud transmission.</p>
              </div>
              <div 
                onClick={() => setLocalOnly(!localOnly)}
                className={cn(
                  "w-12 h-6 rounded-full transition-all cursor-pointer relative",
                  localOnly ? "bg-emerald-500" : "bg-gray-300"
                )}
              >
                <motion.div 
                  animate={{ x: localOnly ? 24 : 0 }}
                  className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm" 
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <div className="flex items-center gap-3">
                <Zap className="text-emerald-600" size={18} />
                <span className="text-sm font-medium text-emerald-800">System Status: Clinical Modules Locally Cached</span>
              </div>
              <CheckCircle2 size={18} className="text-emerald-600" />
            </div>
          </div>
        </section>

        {/* Storage */}
        <section className="glass-card p-8 bg-white/50">
           <div className="flex items-center gap-3 mb-6">
            <HardDrive className="text-charcoal-soft" size={20} />
            <h2 className="text-lg font-semibold">Storage & Exports</h2>
          </div>
          
          <div className="space-y-4">
             <div className="flex items-center justify-between text-sm">
                <span className="text-charcoal-muted">Export Directory</span>
                <span className="font-mono text-charcoal-soft">C:/Users/Clinician/MedScript/Exports</span>
             </div>
             <button className="btn-secondary w-full text-xs">Change Export Path</button>
          </div>
        </section>

        <div className="flex justify-end pt-4">
          <button className="btn-primary flex items-center gap-2">
            <Save size={18} />
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  )
}
