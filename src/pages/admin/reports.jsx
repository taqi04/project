import { Banknote, CalendarCheck, ClipboardList } from 'lucide-react'
import AnimatedContent from '../../components/effects/AnimatedContent'
import SpotlightCard from '../../components/effects/SpotlightCard'

export default function ReportsPage({ onExport }) {
  const reports = [
    { title: 'Laporan Absensi', type: 'attendances', icon: CalendarCheck, accent: '#6c5ce7' },
    { title: 'Laporan Gaji', type: 'salaries', icon: Banknote, accent: '#00b894' },
    { title: 'Laporan Cuti', type: 'leaves', icon: ClipboardList, accent: '#ff9f43' },
  ]

  return (
    <AnimatedContent className="content-section">
      <div className="section-head">
        <h3>Report Export</h3>
        <p>Export PDF dan XLSX langsung dari backend</p>
      </div>
      <div className="feature-cards">
        {reports.map((report) => {
          const Icon = report.icon

          return (
            <SpotlightCard className="report-card" key={report.title}>
              <span style={{ '--accent': report.accent }}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{report.title}</h3>
              <p>Filter bulan, departemen, dan status</p>
              <div>
                <button onClick={() => onExport(report.type, 'pdf')} type="button">PDF</button>
                <button onClick={() => onExport(report.type, 'xlsx')} type="button">XLSX</button>
              </div>
            </SpotlightCard>
          )
        })}
      </div>
    </AnimatedContent>
  )
}
