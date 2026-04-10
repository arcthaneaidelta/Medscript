import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FileText, 
  User, 
  MessageSquare, 
  Download, 
  RotateCcw, 
  CheckCircle2,
  ChevronRight,
  ChevronLeft
} from 'lucide-react'
import { cn } from './utils'

export default function ReviewInterface({ transcript, onRegenerate, onExport }) {
  const [activeReportTab, setActiveReportTab] = useState('summary')
  const [isExporting, setIsExporting] = useState(false)

  const reportTabs = [
    { id: 'summary', label: 'Consultation Summary', icon: FileText },
    { id: 'patient', label: 'Patient Letter', icon: User },
    { id: 'doctor', label: 'Doctor Letter', icon: MessageSquare },
  ]

  const handleExport = async (format) => {
    setIsExporting(true)
    await onExport(activeReportTab, format)
    setTimeout(() => setIsExporting(false), 2000)
  }

  return (
    <div className="flex h-full gap-6 p-8">
      {/* Left Panel: Transcript */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-bold uppercase tracking-widest text-charcoal-muted flex items-center gap-2">
            <RotateCcw size={14} className="cursor-pointer hover:rotate-180 transition-transform duration-500" onClick={onRegenerate} />
            Original Transcript
          </h2>
          <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-bold">FR-FR</span>
        </div>
        
        <div className="glass-card flex-1 p-6 overflow-y-auto bg-white/40 leading-relaxed">
          {transcript.map((seg, i) => (
            <div key={i} className="mb-4 group">
              <span className="text-[10px] text-charcoal-soft font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                [{new Date(seg.start * 1000).toISOString().substr(14, 5)}]
              </span>
              <p className={cn(
                "mt-1 text-sm transition-all border-l-2 pl-4",
                seg.speaker === 'doctor' ? "border-accent-blue/30" : "border-emerald-400/30"
              )}>
                <span className="font-bold text-[10px] uppercase text-charcoal-soft block mb-1">
                  {seg.speaker === 'doctor' ? 'Docteur' : 'Patient'}
                </span>
                {seg.text}
              </p>
            </div>
          ))}
          {transcript.length === 0 && (
            <div className="h-full flex items-center justify-center text-charcoal-soft italic">
              No transcript data available.
            </div>
          )}
        </div>
      </div>

      {/* Right Panel: Generated Reports */}
      <div className="flex-2 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <nav className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {reportTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveReportTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-medium transition-all",
                  activeReportTab === tab.id 
                    ? "bg-white text-charcoal shadow-sm" 
                    : "text-charcoal-soft hover:text-charcoal"
                )}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </nav>
          
          <div className="flex gap-2">
            <button 
              onClick={() => handleExport('docx')}
              disabled={isExporting}
              className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-2"
            >
              <Download size={14} />
              DOCX
            </button>
            <button 
              onClick={() => handleExport('pdf')}
              disabled={isExporting}
              className="btn-primary py-1.5 px-3 text-xs flex items-center gap-2"
            >
              <FileText size={14} />
              PDF
            </button>
          </div>
        </div>

        <div className="glass-card flex-1 p-10 bg-white relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReportTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="prose prose-sm max-w-none"
            >
              <EditableReportContent type={activeReportTab} />
            </motion.div>
          </AnimatePresence>

          {isExporting && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-20"
            >
              <div className="text-center">
                <div className="w-12 h-12 border-2 border-charcoal border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="font-display font-medium">Exporting Document...</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

function EditableReportContent({ type }) {
  // Mock content generation logic for Phase 1
  const content = {
    summary: `
      # Clinical Consultation Summary
      **Department**: Orthodontics
      **Status**: Routine Adjustment

      ## Objectives
      - Evaluation of molar alignment
      - Tension adjustment of secondary brackets
      - Patient education on elastics usage

      ## Observations
      Patient reports mild sensitivity on upper right quadrant. No signs of gingival inflammation. Alignment progressing as per Phase 1 schedule.

      ## Plan
      Increase wire tension by 0.5mm. Next evaluation in 6 weeks.
    `,
    patient: `
      # Bonjour Jean,

      C'était un plaisir de vous voir aujourd'hui. L'alignement de vos dents progresse très bien !

      **Aujourd'hui, nous avons :**
      - Ajusté la tension de vos bagues.
      - Vérifié l'évolution globale.

      **Rappel pour ce mois :**
      N'oubliez pas de porter vos élastiques toutes les nuits comme discuté. C'est la clé pour finir le traitement à l'heure !

      À très vite,
      L'équipe MedScript Pro
    `,
    doctor: `
      # Rapport Clinique - M. Dupont

      **Diagnostic**: Classe II squelettique compensée.
      **Phase**: Finition active.

      L'ancrage molaire est stable. La correction de la courbe de Spee est presque finalisée. J'ai procédé à une distalisation légère ce jour.

      Évolution conforme au plan de traitement initial.
    `
  }

  return (
    <div 
      contentEditable 
      spellCheck="false"
      className="outline-none focus:ring-0 min-h-full whitespace-pre-wrap"
      dangerouslySetInnerHTML={{ __html: content[type].trim() }}
    />
  )
}
