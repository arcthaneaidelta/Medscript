import { useState } from 'react'
import { 
  Search, 
  Calendar, 
  User, 
  ExternalLink, 
  MoreHorizontal,
  ChevronRight,
  FileCheck
} from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from './utils'

export default function HistoryView() {
  const [searchTerm, setSearchTerm] = useState('')

  const historyItems = [
    { id: 1, patient: 'Jean Dupont', date: 'Oct 12, 2026', type: 'Consultation', status: 'Completed' },
    { id: 2, patient: 'Marie Curie', date: 'Oct 11, 2026', type: 'Adjustment', status: 'Exported' },
    { id: 3, patient: 'Pierre Gasly', date: 'Oct 10, 2026', type: 'Initial Exam', status: 'Pending Review' },
    { id: 4, patient: 'Charles Leclerc', date: 'Oct 09, 2026', type: 'Emergency', status: 'Completed' },
    { id: 5, patient: 'Esteban Ocon', date: 'Oct 08, 2026', type: 'Regular Checkup', status: 'Completed' },
  ]

  const filteredItems = historyItems.filter(item => 
    item.patient.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="h-full flex flex-col gap-8 p-12 max-w-6xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Recent History</h1>
          <p className="text-charcoal-muted mt-1">Review and manage your previous clinical sessions</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-soft" size={18} />
          <input 
            type="text" 
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10 w-64 bg-white"
          />
        </div>
      </header>

      <div className="glass-card overflow-hidden bg-white/50 border-0 shadow-premium">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 italic text-[10px] text-charcoal-soft uppercase tracking-widest">
              <th className="px-8 py-4 font-bold">Patient</th>
              <th className="px-8 py-4 font-bold">Session Type</th>
              <th className="px-8 py-4 font-bold">Date</th>
              <th className="px-8 py-4 font-bold">Status</th>
              <th className="px-8 py-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredItems.map((item, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={item.id} 
                className="group hover:bg-white/80 transition-colors"
              >
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-accent-blue-soft border border-accent-blue/10 flex items-center justify-center text-accent-blue font-bold text-xs">
                      {item.patient[0]}
                    </div>
                    <span className="font-semibold text-charcoal">{item.patient}</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-sm text-charcoal-muted">
                  {item.type}
                </td>
                <td className="px-8 py-5 text-sm text-charcoal-muted">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-charcoal-soft" />
                    {item.date}
                  </div>
                </td>
                <td className="px-8 py-5">
                   <div className={cn(
                     "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                     item.status === 'Completed' ? "bg-emerald-50 text-emerald-600" :
                     item.status === 'Exported' ? "bg-accent-blue-soft text-accent-blue" :
                     "bg-amber-50 text-amber-600"
                   )}>
                     <div className={cn("w-1.5 h-1.5 rounded-full", 
                        item.status === 'Completed' ? "bg-emerald-500" :
                        item.status === 'Exported' ? "bg-accent-blue" :
                        "bg-amber-500"
                     )} />
                     {item.status}
                   </div>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 rounded-lg hover:bg-gray-100 text-charcoal-soft hover:text-charcoal transition-colors">
                      <ExternalLink size={16} />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-gray-100 text-charcoal-soft hover:text-charcoal transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                    <button className="p-2 rounded-lg bg-charcoal text-white hover:bg-black transition-all">
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        
        {filteredItems.length === 0 && (
          <div className="py-20 text-center text-charcoal-soft italic">
            No history found matching "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  )
}
