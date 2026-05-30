export const defaultSettings = {
  cardHighlight: true,
  density: 'comfortable',
  motionMode: 'normal',
  rightPanelDefaultOpen: true,
}

const settingsKey = 'workly_settings'

export function loadSettings() {
  try {
    const storedSettings = JSON.parse(localStorage.getItem(settingsKey) || '{}')

    return { ...defaultSettings, ...storedSettings }
  } catch {
    return defaultSettings
  }
}

export function saveSettings(settings) {
  localStorage.setItem(settingsKey, JSON.stringify(settings))
}
