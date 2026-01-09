import { ref, reactive, watch, onMounted } from 'vue'

export interface DesignSystemTokens {
  // Colors
  bg: string
  bgElevated: string
  bgElevatedSoft: string
  borderSubtle: string
  accentPrimary: string
  accentSecondary: string
  accentInfo: string
  accentWarning: string
  accentDanger: string
  textPrimary: string
  textSecondary: string
  // Radius
  radiusSm: string
  radiusMd: string
  radiusLg: string
  radiusXl: string
  // Border Width
  borderThin: string
  borderBase: string
  borderThick: string
  // Shadow
  shadowSoft: string
}

export interface DesignSystemState {
  theme: 'dark' | 'light'
  tokens: {
    dark: DesignSystemTokens
    light: DesignSystemTokens
  }
}

const STORAGE_KEY = 'glint-design-system'

const defaultDarkTokens: DesignSystemTokens = {
  bg: '#050509',
  bgElevated: '#0e0f13',
  bgElevatedSoft: '#15161c',
  borderSubtle: '#23242f',
  accentPrimary: '#f97316',
  accentSecondary: '#22c55e',
  accentInfo: '#3b82f6',
  accentWarning: '#eab308',
  accentDanger: '#ef4444',
  textPrimary: '#f9fafb',
  textSecondary: '#9ca3af',
  radiusSm: '4px',
  radiusMd: '8px',
  radiusLg: '12px',
  radiusXl: '16px',
  borderThin: '1px',
  borderBase: '1.5px',
  borderThick: '2px',
  shadowSoft: '0 18px 45px rgba(0, 0, 0, 0.45)',
}

const defaultLightTokens: DesignSystemTokens = {
  bg: '#f8fafc',
  bgElevated: '#ffffff',
  bgElevatedSoft: '#f1f5f9',
  borderSubtle: '#e2e8f0',
  accentPrimary: '#ea580c',
  accentSecondary: '#16a34a',
  accentInfo: '#2563eb',
  accentWarning: '#ca8a04',
  accentDanger: '#dc2626',
  textPrimary: '#020617',
  textSecondary: '#64748b',
  radiusSm: '4px',
  radiusMd: '8px',
  radiusLg: '12px',
  radiusXl: '16px',
  borderThin: '1px',
  borderBase: '1.5px',
  borderThick: '2px',
  shadowSoft: '0 18px 45px rgba(0, 0, 0, 0.25)',
}

const state = reactive<DesignSystemState>({
  theme: 'dark',
  tokens: {
    dark: { ...defaultDarkTokens },
    light: { ...defaultLightTokens },
  },
})

const isInitialized = ref(false)

function applyTokensToDOM() {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  const currentTokens = state.tokens[state.theme]

  // Set theme attribute
  root.setAttribute('data-theme', state.theme)

  // Apply all tokens as CSS variables
  root.style.setProperty('--ds-bg', currentTokens.bg)
  root.style.setProperty('--ds-bg-elevated', currentTokens.bgElevated)
  root.style.setProperty('--ds-bg-elevated-soft', currentTokens.bgElevatedSoft)
  root.style.setProperty('--ds-border-subtle', currentTokens.borderSubtle)
  root.style.setProperty('--ds-accent-primary', currentTokens.accentPrimary)
  root.style.setProperty('--ds-accent-secondary', currentTokens.accentSecondary)
  root.style.setProperty('--ds-accent-info', currentTokens.accentInfo)
  root.style.setProperty('--ds-accent-warning', currentTokens.accentWarning)
  root.style.setProperty('--ds-accent-danger', currentTokens.accentDanger)
  root.style.setProperty('--ds-text-primary', currentTokens.textPrimary)
  root.style.setProperty('--ds-text-secondary', currentTokens.textSecondary)
  root.style.setProperty('--ds-radius-sm', currentTokens.radiusSm)
  root.style.setProperty('--ds-radius-md', currentTokens.radiusMd)
  root.style.setProperty('--ds-radius-lg', currentTokens.radiusLg)
  root.style.setProperty('--ds-radius-xl', currentTokens.radiusXl)
  root.style.setProperty('--ds-border-thin', currentTokens.borderThin)
  root.style.setProperty('--ds-border-base', currentTokens.borderBase)
  root.style.setProperty('--ds-border-thick', currentTokens.borderThick)
  root.style.setProperty('--ds-shadow-soft', currentTokens.shadowSoft)
}

function saveToStorage() {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function loadFromStorage(): boolean {
  if (typeof localStorage === 'undefined') return false

  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as DesignSystemState
      state.theme = parsed.theme || 'dark'
      state.tokens.dark = { ...defaultDarkTokens, ...parsed.tokens?.dark }
      state.tokens.light = { ...defaultLightTokens, ...parsed.tokens?.light }
      return true
    } catch (e) {
      console.warn('Failed to parse design system config from localStorage:', e)
    }
  }
  return false
}

function resetToDefaults() {
  state.tokens.dark = { ...defaultDarkTokens }
  state.tokens.light = { ...defaultLightTokens }
  applyTokensToDOM()
  saveToStorage()
}

function setTheme(theme: 'dark' | 'light') {
  state.theme = theme
  applyTokensToDOM()
  saveToStorage()
}

function toggleTheme() {
  setTheme(state.theme === 'dark' ? 'light' : 'dark')
}

function updateToken<K extends keyof DesignSystemTokens>(
  key: K,
  value: DesignSystemTokens[K],
  theme?: 'dark' | 'light'
) {
  const targetTheme = theme || state.theme
  state.tokens[targetTheme][key] = value
  if (targetTheme === state.theme) {
    applyTokensToDOM()
  }
  saveToStorage()
}

function getCurrentTokens(): DesignSystemTokens {
  return state.tokens[state.theme]
}

async function saveToCode(): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch('/api/save-tokens', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        theme: state.theme,
        tokens: state.tokens,
      }),
    })
    return await response.json()
  } catch (error) {
    console.error('Error saving tokens to code:', error)
    return { success: false, message: 'Erro de conexão ao salvar tokens.' }
  }
}

export function useDesignSystem() {
  onMounted(() => {
    if (!isInitialized.value) {
      loadFromStorage()
      applyTokensToDOM()
      isInitialized.value = true
    }
  })

  return {
    state,
    isInitialized,
    setTheme,
    toggleTheme,
    updateToken,
    getCurrentTokens,
    resetToDefaults,
    applyTokensToDOM,
    saveToCode,
    defaultDarkTokens,
    defaultLightTokens,
  }
}
