import { useState } from 'react'
import {
  ChevronRight,
  FileSpreadsheet,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  UserPlus,
  UserRound,
  UsersRound,
} from 'lucide-react'
import Avatar from '../components/Avatar'
import AnimatedContent from '../components/effects/AnimatedContent'
import MagnetButton from '../components/effects/MagnetButton'
import ShinyText from '../components/effects/ShinyText'

export default function AuthPage({ error, mode, notice, onLogin, onModeChange, onRegister }) {
  const [role, setRole] = useState('admin')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    const formData = new FormData(event.currentTarget)

    try {
      if (mode === 'login') {
        await onLogin({
          login: formData.get('login'),
          password: formData.get('password'),
        })
        return
      }

      await onRegister({
        name: formData.get('name'),
        username: formData.get('username') || null,
        email: formData.get('email'),
        password: formData.get('password'),
        nik: formData.get('nik'),
        position: formData.get('position'),
        department: formData.get('department'),
        phone: formData.get('phone') || null,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-visual">
        <div className="auth-brand">
          <span>
            <ShieldCheck size={20} aria-hidden="true" />
          </span>
          <strong>Workly</strong>
        </div>

        <AnimatedContent className="auth-copy">
          <ShinyText as="small">Modern HR Dashboard</ShinyText>
          <h1>Manage employees with clarity, speed, and confidence.</h1>
          <p>
            Login untuk mengelola absensi, cuti, payroll, dan approval pegawai
            dalam pengalaman dashboard yang elegan.
          </p>
        </AnimatedContent>

        <AnimatedContent className="auth-preview-card" delay={130}>
          <div className="auth-preview-header">
            <div>
              <span>Today</span>
              <strong>94%</strong>
            </div>
            <Sparkles size={22} aria-hidden="true" />
          </div>
          <div className="auth-preview-bars" aria-hidden="true">
            <i style={{ '--h': '38%' }} />
            <i style={{ '--h': '72%' }} />
            <i style={{ '--h': '52%' }} />
            <i style={{ '--h': '86%' }} />
            <i style={{ '--h': '62%' }} />
          </div>
          <div className="auth-preview-row">
            <Avatar accent="#6c5ce7" name="Admin Workly" />
            <div>
              <strong>Attendance approved</strong>
              <span>HR activity updated just now</span>
            </div>
          </div>
        </AnimatedContent>
      </section>

      <section className="auth-panel">
        <div className="auth-tabs">
          <button
            className={mode === 'login' ? 'active' : ''}
            onClick={() => onModeChange('login')}
            type="button"
          >
            Login
          </button>
          <button
            className={mode === 'register' ? 'active' : ''}
            onClick={() => onModeChange('register')}
            type="button"
          >
            Register
          </button>
        </div>

        <AnimatedContent className="auth-heading" delay={90}>
          <ShinyText as="p">{mode === 'login' ? 'Welcome back' : 'Employee registration'}</ShinyText>
          <h2>{mode === 'login' ? 'Masuk ke Workly' : 'Daftar akun pegawai'}</h2>
          <span>
            {mode === 'login'
              ? 'Gunakan akun demo atau pilih role untuk melihat dashboard.'
              : 'Registrasi pegawai akan menunggu persetujuan admin.'}
          </span>
        </AnimatedContent>

        {notice && <div className="auth-notice">{notice}</div>}
        {error && <div className="auth-notice error">{error}</div>}

        <form className="auth-form" key={`${mode}-${role}`} onSubmit={handleSubmit}>
          {mode === 'register' && (
            <>
              <AuthInput icon={UserRound} label="Nama lengkap" name="name" placeholder="Nama pegawai" />
              <AuthInput icon={ShieldCheck} label="NIK" name="nik" placeholder="PGW004" />
              <AuthInput icon={UserRound} label="Username" name="username" placeholder="pegawaibaru" required={false} />
              <AuthInput icon={UsersRound} label="Jabatan" name="position" placeholder="Staff Operasional" />
              <AuthInput icon={FileSpreadsheet} label="Departemen" name="department" placeholder="Operasional" />
              <AuthInput icon={UserPlus} label="No. HP" name="phone" placeholder="0812..." required={false} />
            </>
          )}

          <label>
            <span>{mode === 'login' ? 'Email atau username' : 'Email'}</span>
            <div className="auth-input">
              <Mail size={17} aria-hidden="true" />
              <input
                defaultValue={
                  mode === 'login'
                    ? role === 'admin'
                      ? 'admin@workly.test'
                      : 'pegawai@workly.test'
                    : ''
                }
                name={mode === 'login' ? 'login' : 'email'}
                placeholder={mode === 'login' ? 'admin@workly.test' : 'pegawai@workly.test'}
                required
                type={mode === 'login' ? 'text' : 'email'}
              />
            </div>
          </label>

          <label>
            <span>Password</span>
            <div className="auth-input">
              <LockKeyhole size={17} aria-hidden="true" />
              <input
                defaultValue={mode === 'login' ? 'password' : ''}
                name="password"
                placeholder="password"
                required
                type="password"
              />
            </div>
          </label>

          {mode === 'login' && (
            <div className="auth-role">
              <button className={role === 'admin' ? 'active' : ''} onClick={() => setRole('admin')} type="button">
                Admin
              </button>
              <button className={role === 'pegawai' ? 'active' : ''} onClick={() => setRole('pegawai')} type="button">
                Pegawai
              </button>
            </div>
          )}

          <MagnetButton className="auth-submit" disabled={submitting} type="submit">
            {submitting
              ? mode === 'login'
                ? 'Memverifikasi akun...'
                : 'Mengirim registrasi...'
              : mode === 'login'
                ? 'Masuk Dashboard'
                : 'Kirim Registrasi'}
            <ChevronRight size={18} aria-hidden="true" />
          </MagnetButton>
        </form>
      </section>
    </main>
  )
}

function AuthInput({ icon: Icon, label, name, placeholder, required = true }) {
  return (
    <label>
      <span>{label}</span>
      <div className="auth-input">
        <Icon size={17} aria-hidden="true" />
        <input name={name} placeholder={placeholder} required={required} />
      </div>
    </label>
  )
}
