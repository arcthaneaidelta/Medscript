import { useState } from 'react'
import { 
  FileText, 
  Plus, 
  Edit3, 
  ChevronRight,
  Stethoscopes,
  UserCheck,
  ClipboardList,
  Heart
} from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from './utils'

export default function TemplatesView() {
  const templates = [
    { 
      id: 'summary', 
      title: 'Consultation Summary', 
      description: 'Standard medical structural output for clinical records.',
      icon: ClipboardList,
      color: 'bg-accent-blue-soft text-accent-blue'
    },
    { 
      id: 'patient', 
      title: 'Patient Letter', 
      description: 'Muted French letter for patients explaining session results.',
      icon: UserCheck,
      color: 'bg-emerald-50 text-emerald-600'
    },
    { 
      id: 'doctor', 
      title: 'Referral Letter', 
      description: 'Professional French correspondence for other specialists.',
      icon: FileText,
      color: 'bg-charcoal-soft/10 text-charcoal'
    },
    { 
      id: 'ortho', 
      title: 'Ortho Adjustment Note', 
      description: 'Specific template for monthly bracket adjustments.',
      icon: Heart,
      color: 'bg-red-50 text-red-500'
    }
  ]

  return (
    <div className="h-full flex flex-col gap-8 p-12 max-w-6xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
           <h1 className="text-3xl font-display font-semibold tracking-tight">Report Templates</h1>
           <p className="text-charcoal-muted mt-1">Manage and customize your AI-powered report outputs</p>
        </div>
        
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Create New Template
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={template.id}
            className="glass-card p-8 group hover:premium-shadow transition-all duration-300 bg-white flex flex-col h-full"
          >
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6", template.color)}>
              <template.icon size={24} />
            </div>
            
            <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-blue transition-colors">
              {template.title}
            </h3>
            <p className="text-charcoal-muted text-sm leading-relaxed mb-8 flex-1">
              {template.description}
            </p>
            
            <div className="flex gap-2">
              <button className="flex-1 btn-secondary text-xs flex items-center justify-center gap-2">
                <Edit3 size={14} />
                Edit
              </button>
              <button className="p-2 rounded-xl bg-gray-50 text-charcoal-soft hover:bg-charcoal hover:text-white transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
