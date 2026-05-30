import {
  Gauge,
  LogOut,
  MonitorCog,
  Paintbrush,
  UserRound,
} from 'lucide-react'
import AnimatedContent from '../components/effects/AnimatedContent'
import MagnetButton from '../components/effects/MagnetButton'
import SpotlightCard from '../components/effects/SpotlightCard'
import StatusBadge from '../components/StatusBadge'

export default function SettingsPage({ currentUser, onLogout, onNavigate, onSettingsChange, settings }) {
  const updateSetting = (field, value) => {
    onSettingsChange({ ...settings, [field]: value })
  }

  return (
    <div className="stacked-page settings-page">
      <AnimatedContent as="section" className="settings-hero content-section">
        <div>
          <span>Workly Settings</span>
          <h3>Atur tampilan, akun, dan sesi kerja Workly.</h3>
          <p>Preferensi ini hanya mengubah pengalaman di browser kamu, bukan data backend.</p>
        </div>
        <MonitorCog size={38} aria-hidden="true" />
      </AnimatedContent>

      <div className="settings-grid">
        <SettingsCard
          description="Sesuaikan cara dashboard tampil saat pertama dibuka."
          icon={Gauge}
          title="Tampilan"
        >
          <ToggleRow
            checked={settings.rightPanelDefaultOpen}
            description="Saat halaman dibuka ulang, ringkasan kanan langsung tampil."
            label="Buka ringkasan kanan otomatis"
            onChange={(value) => updateSetting('rightPanelDefaultOpen', value)}
          />
          <SegmentRow
            label="Mode animasi"
            onChange={(value) => updateSetting('motionMode', value)}
            options={[
              { label: 'Normal', value: 'normal' },
              { label: 'Ringan', value: 'light' },
            ]}
            value={settings.motionMode}
          />
          <SegmentRow
            label="Kepadatan tampilan"
            onChange={(value) => updateSetting('density', value)}
            options={[
              { label: 'Comfortable', value: 'comfortable' },
              { label: 'Compact', value: 'compact' },
            ]}
            value={settings.density}
          />
        </SettingsCard>

        <SettingsCard
          description="Atur detail visual kecil supaya halaman terasa nyaman dipakai."
          icon={Paintbrush}
          title="Preferensi UI"
        >
          <ToggleRow
            checked={settings.cardHighlight}
            description="Kartu akan memberi respons halus saat disentuh kursor."
            label="Efek hover pada kartu"
            onChange={(value) => updateSetting('cardHighlight', value)}
          />
          <InfoRow label="Tema" value="Workly Light" />
          <InfoRow label="Animasi" value={settings.motionMode === 'light' ? 'Ringan' : 'Normal'} />
        </SettingsCard>

        <SettingsCard
          description="Lihat akun yang sedang aktif dan pindah ke halaman profil."
          icon={UserRound}
          title="Akun"
        >
          <div className="settings-user">
            <div>
              <strong>{currentUser.name}</strong>
              <span>{currentUser.email || currentUser.username}</span>
            </div>
            <StatusBadge status={currentUser.role} />
          </div>
          <div className="settings-actions">
            <MagnetButton onClick={() => onNavigate('profile')}>
              <UserRound size={16} aria-hidden="true" />
              Buka Profil
            </MagnetButton>
            <MagnetButton onClick={onLogout}>
              <LogOut size={16} aria-hidden="true" />
              Logout
            </MagnetButton>
          </div>
        </SettingsCard>

        <SettingsCard
          className="settings-about"
          description="Ringkasan versi dan modul utama yang tersedia di Workly."
          icon={MonitorCog}
          title="Tentang Workly"
        >
          <InfoRow label="Nama" value="Workly" />
          <InfoRow label="Versi" value="v1.0" />
          <InfoRow label="Modul" value="Absensi, cuti, gaji, registrasi pegawai" />
        </SettingsCard>
      </div>
    </div>
  )
}

function SettingsCard({ children, className = '', description, icon: Icon, title }) {
  return (
    <AnimatedContent as={SpotlightCard} className={`settings-card ${className}`}>
      <div className="settings-card-head">
        <span>
          <Icon size={18} aria-hidden="true" />
        </span>
        <div>
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
      </div>
      <div className="settings-card-body">{children}</div>
    </AnimatedContent>
  )
}

function ToggleRow({ checked, description, label, onChange }) {
  return (
    <label className="settings-row settings-toggle-row">
      <div>
        <strong>{label}</strong>
        <span>{description}</span>
      </div>
      <input checked={checked} onChange={(event) => onChange(event.target.checked)} type="checkbox" />
      <i aria-hidden="true" />
    </label>
  )
}

function SegmentRow({ label, onChange, options, value }) {
  return (
    <div className="settings-row">
      <div className="settings-row-copy">
        <strong>{label}</strong>
      </div>
      <div className="settings-segment">
        {options.map((option) => (
          <button
            className={value === option.value ? 'active' : ''}
            key={option.value}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="settings-row settings-info-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
