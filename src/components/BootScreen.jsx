import { ShieldCheck } from 'lucide-react'

export default function BootScreen() {
  return (
    <div className="boot-screen">
      <div className="boot-card">
        <span className="brand-mark">
          <ShieldCheck size={20} aria-hidden="true" />
        </span>
        <strong>Memuat Workly...</strong>
      </div>
    </div>
  )
}
