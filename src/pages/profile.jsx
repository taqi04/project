import { Camera, UploadCloud } from 'lucide-react'
import { useEffect, useState } from 'react'
import Avatar from '../components/Avatar'
import AnimatedContent from '../components/effects/AnimatedContent'
import MagnetButton from '../components/effects/MagnetButton'
import SpotlightCard from '../components/effects/SpotlightCard'
import ShinyText from '../components/effects/ShinyText'

export default function ProfilePage({ onUpdate, user }) {
  const employee = user?.employee || {}
  const [photoFile, setPhotoFile] = useState(null)
  const [photoPreview, setPhotoPreview] = useState(employee.photo || '')
  const [form, setForm] = useState({
    address: employee.address || '',
    name: user?.name || '',
    password: '',
    phone: employee.phone || '',
  })

  useEffect(() => {
    return () => {
      if (photoPreview.startsWith('blob:')) {
        URL.revokeObjectURL(photoPreview)
      }
    }
  }, [photoPreview])

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const updatePhoto = (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    setPhotoFile(file)
    setPhotoPreview((current) => {
      if (current.startsWith('blob:')) {
        URL.revokeObjectURL(current)
      }

      return URL.createObjectURL(file)
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const payload = new FormData()

    Object.entries(form).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        payload.append(key, value)
      }
    })

    if (photoFile) {
      payload.append('photo', photoFile)
    }

    await onUpdate(payload)
    setPhotoFile(null)
    setForm((current) => ({ ...current, password: '' }))
  }

  return (
    <div className="stacked-page">
      <AnimatedContent as="section" className="profile-summary content-section">
        <SpotlightCard className="profile-hero">
          <label className="profile-photo-picker">
            <Avatar accent="#6c5ce7" name={user?.name} src={photoPreview} />
            <input accept="image/jpeg,image/png,image/webp" onChange={updatePhoto} type="file" />
            <span>
              <Camera size={16} aria-hidden="true" />
            </span>
          </label>
          <div>
            <ShinyText>Profil Pegawai</ShinyText>
            <h3>{user?.name}</h3>
            <p>{employee.position || user?.role}</p>
          </div>
        </SpotlightCard>
        <div className="profile-facts">
          <Fact label="NIK" value={employee.nik || '-'} />
          <Fact label="Departemen" value={employee.department || '-'} />
          <Fact label="Username" value={user?.username || '-'} />
          <Fact label="Status" value={employee.status || user?.approval_status || '-'} />
        </div>
      </AnimatedContent>

      <AnimatedContent as="section" className="content-section" delay={120}>
        <div className="section-head">
          <div>
            <h3>Update Profil</h3>
            <p>Data sensitif seperti NIK, jabatan, departemen, dan role tetap dikunci.</p>
          </div>
        </div>
        <form className="inline-form profile-form" onSubmit={handleSubmit}>
          <Input label="Nama" name="name" onChange={updateField} required value={form.name} />
          <Input label="No. HP" name="phone" onChange={updateField} placeholder="0812..." value={form.phone} />
          <Input label="Password baru" minLength={8} name="password" onChange={updateField} placeholder="Opsional" type="password" value={form.password} />
          <Input className="wide-field" label="Alamat" name="address" onChange={updateField} placeholder="Alamat pegawai" value={form.address} />
          <label className="profile-upload-field">
            <span>Foto profil</span>
            <input accept="image/jpeg,image/png,image/webp" onChange={updatePhoto} type="file" />
            <strong>
              <UploadCloud size={17} aria-hidden="true" />
              {photoFile ? photoFile.name : 'Pilih foto JPG, PNG, atau WebP'}
            </strong>
          </label>
          <MagnetButton type="submit">Simpan Profil</MagnetButton>
        </form>
      </AnimatedContent>
    </div>
  )
}

function Fact({ label, value }) {
  return (
    <span>
      {label}
      <strong>{value}</strong>
    </span>
  )
}

function Input({ className, label, name, onChange, required = false, type = 'text', value, ...props }) {
  return (
    <label className={className}>
      <span>{label}</span>
      <input {...props} onChange={(event) => onChange(name, event.target.value)} required={required} type={type} value={value} />
    </label>
  )
}
