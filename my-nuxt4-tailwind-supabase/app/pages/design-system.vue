<template>
  <div class="min-h-screen bg-bg p-8">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold text-text-primary">Design System</h1>
          <p class="text-text-secondary text-sm mt-1">Configure os tokens de tema do seu aplicativo</p>
        </div>
        <div class="flex items-center gap-4">
          <span v-if="saveMessage" class="text-sm text-accent-secondary">{{ saveMessage }}</span>
          <button
            @click="handleSaveToCode"
            :disabled="isSaving"
            class="px-4 py-2 text-sm bg-accent-secondary text-white rounded-md hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {{ isSaving ? 'Salvando...' : '💾 Salvar no Código' }}
          </button>
          <button
            @click="resetToDefaults"
            class="px-4 py-2 text-sm text-text-secondary hover:text-text-primary border border-border-subtle rounded-md transition-colors"
          >
            Resetar Padrões
          </button>
          <button
            @click="toggleTheme"
            class="px-4 py-2 text-sm bg-accent-primary text-white rounded-md hover:opacity-90 transition-opacity"
          >
            {{ state.theme === 'dark' ? '☀️ Light' : '🌙 Dark' }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Left Column: Controls -->
        <div class="space-y-6">
          <!-- Theme Selector -->
          <BaseCard>
            <h2 class="text-lg font-semibold text-text-primary mb-4">Tema Atual</h2>
            <div class="flex gap-4">
              <button
                @click="setTheme('dark')"
                :class="[
                  'flex-1 py-3 px-4 rounded-md border transition-all',
                  state.theme === 'dark'
                    ? 'bg-accent-primary text-white border-accent-primary'
                    : 'bg-bg-elevated-soft text-text-secondary border-border-subtle hover:border-text-secondary'
                ]"
              >
                🌙 Dark
              </button>
              <button
                @click="setTheme('light')"
                :class="[
                  'flex-1 py-3 px-4 rounded-md border transition-all',
                  state.theme === 'light'
                    ? 'bg-accent-primary text-white border-accent-primary'
                    : 'bg-bg-elevated-soft text-text-secondary border-border-subtle hover:border-text-secondary'
                ]"
              >
                ☀️ Light
              </button>
            </div>
          </BaseCard>

          <!-- Colors -->
          <BaseCard>
            <h2 class="text-lg font-semibold text-text-primary mb-4">Cores</h2>
            <div class="grid grid-cols-2 gap-4">
              <div v-for="color in colorTokens" :key="color.token" class="flex flex-col gap-2">
                <label class="text-xs text-text-secondary">{{ color.label }}</label>
                <div class="flex items-center gap-2">
                  <input
                    type="color"
                    :value="currentTokens[color.token as keyof typeof currentTokens]"
                    @input="updateColor(color.token, ($event.target as HTMLInputElement).value)"
                    class="w-10 h-10 rounded-md border border-border-subtle cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    :value="currentTokens[color.token as keyof typeof currentTokens]"
                    @input="updateColor(color.token, ($event.target as HTMLInputElement).value)"
                    class="flex-1 px-3 py-2 text-sm bg-bg-elevated border border-border-subtle rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-primary"
                  />
                </div>
              </div>
            </div>
          </BaseCard>

          <!-- Accent Colors -->
          <BaseCard>
            <h2 class="text-lg font-semibold text-text-primary mb-4">Cores de Destaque</h2>
            <div class="grid grid-cols-2 gap-4">
              <div v-for="color in accentTokens" :key="color.token" class="flex flex-col gap-2">
                <label class="text-xs text-text-secondary">{{ color.label }}</label>
                <div class="flex items-center gap-2">
                  <input
                    type="color"
                    :value="currentTokens[color.token as keyof typeof currentTokens]"
                    @input="updateColor(color.token, ($event.target as HTMLInputElement).value)"
                    class="w-10 h-10 rounded-md border border-border-subtle cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    :value="currentTokens[color.token as keyof typeof currentTokens]"
                    @input="updateColor(color.token, ($event.target as HTMLInputElement).value)"
                    class="flex-1 px-3 py-2 text-sm bg-bg-elevated border border-border-subtle rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-primary"
                  />
                </div>
              </div>
            </div>
          </BaseCard>

          <!-- Radius -->
          <BaseCard>
            <h2 class="text-lg font-semibold text-text-primary mb-4">Raio de Borda</h2>
            <div class="space-y-4">
              <div v-for="r in radiusTokens" :key="r.token" class="flex flex-col gap-2">
                <div class="flex items-center justify-between">
                  <label class="text-xs text-text-secondary">{{ r.label }}</label>
                  <span class="text-xs text-text-primary font-mono">{{ parseRadius(currentTokens[r.token as keyof typeof currentTokens] as string) }}px</span>
                </div>
                <input
                  type="range"
                  :value="parseRadius(currentTokens[r.token as keyof typeof currentTokens] as string)"
                  :min="r.min"
                  :max="r.max"
                  step="1"
                  @input="updateRadius(r.token, parseFloat(($event.target as HTMLInputElement).value))"
                  class="w-full h-2 bg-bg-elevated-soft rounded-lg appearance-none cursor-pointer accent-accent-primary"
                />
              </div>
            </div>
          </BaseCard>

          <!-- Border Width -->
          <BaseCard>
            <h2 class="text-lg font-semibold text-text-primary mb-4">Espessura de Borda</h2>
            <div class="space-y-4">
              <div v-for="b in borderTokens" :key="b.token" class="flex flex-col gap-2">
                <div class="flex items-center justify-between">
                  <label class="text-xs text-text-secondary">{{ b.label }}</label>
                  <span class="text-xs text-text-primary font-mono">{{ parseBorder(currentTokens[b.token as keyof typeof currentTokens] as string) }}px</span>
                </div>
                <input
                  type="range"
                  :value="parseBorder(currentTokens[b.token as keyof typeof currentTokens] as string)"
                  :min="b.min"
                  :max="b.max"
                  :step="b.step"
                  @input="updateBorder(b.token, parseFloat(($event.target as HTMLInputElement).value))"
                  class="w-full h-2 bg-bg-elevated-soft rounded-lg appearance-none cursor-pointer accent-accent-primary"
                />
              </div>
            </div>
          </BaseCard>
        </div>

        <!-- Right Column: Preview -->
        <div class="space-y-6">
          <BaseCard>
            <h2 class="text-lg font-semibold text-text-primary mb-4">Preview ao Vivo</h2>
            
            <!-- Buttons Preview -->
            <div class="mb-6">
              <h3 class="text-sm font-medium text-text-secondary mb-3">Botões</h3>
              <div class="flex flex-wrap gap-3">
                <BaseButton variant="primary">Primary</BaseButton>
                <BaseButton variant="secondary">Secondary</BaseButton>
                <BaseButton variant="ghost">Ghost</BaseButton>
              </div>
            </div>

            <!-- Badges Preview -->
            <div class="mb-6">
              <h3 class="text-sm font-medium text-text-secondary mb-3">Badges</h3>
              <div class="flex flex-wrap gap-3">
                <BaseBadge variant="info">Info</BaseBadge>
                <BaseBadge variant="success">Success</BaseBadge>
                <BaseBadge variant="warning">Warning</BaseBadge>
                <BaseBadge variant="danger">Danger</BaseBadge>
              </div>
            </div>

            <!-- Card Preview -->
            <div>
              <h3 class="text-sm font-medium text-text-secondary mb-3">Card Aninhado</h3>
              <BaseCard class="bg-bg-elevated-soft">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-text-primary font-medium">Item de Exemplo</p>
                    <p class="text-text-secondary text-sm">Descrição do item</p>
                  </div>
                  <BaseBadge variant="success">Ativo</BaseBadge>
                </div>
              </BaseCard>
            </div>
          </BaseCard>

          <!-- Sample UI -->
          <BaseCard>
            <h2 class="text-lg font-semibold text-text-primary mb-4">Exemplo de Interface</h2>
            <div class="space-y-4">
              <div class="flex items-center gap-4 p-4 bg-bg-elevated-soft rounded-md border border-border-subtle">
                <div class="w-12 h-12 rounded-lg bg-accent-primary flex items-center justify-center text-white font-bold">
                  G
                </div>
                <div class="flex-1">
                  <p class="text-text-primary font-medium">Glint App</p>
                  <p class="text-text-secondary text-sm">Design System v1.0</p>
                </div>
                <BaseButton variant="ghost">Editar</BaseButton>
              </div>

              <div class="grid grid-cols-3 gap-3">
                <div class="p-4 bg-bg-elevated-soft rounded-md border border-border-subtle text-center">
                  <p class="text-2xl font-bold text-accent-primary">128</p>
                  <p class="text-text-secondary text-xs">Usuários</p>
                </div>
                <div class="p-4 bg-bg-elevated-soft rounded-md border border-border-subtle text-center">
                  <p class="text-2xl font-bold text-accent-secondary">95%</p>
                  <p class="text-text-secondary text-xs">Uptime</p>
                </div>
                <div class="p-4 bg-bg-elevated-soft rounded-md border border-border-subtle text-center">
                  <p class="text-2xl font-bold text-accent-info">42</p>
                  <p class="text-text-secondary text-xs">Tarefas</p>
                </div>
              </div>
            </div>
          </BaseCard>

          <!-- Navigation -->
          <BaseCard>
            <h2 class="text-lg font-semibold text-text-primary mb-4">Navegação</h2>
            <div class="flex gap-4">
              <NuxtLink to="/" class="text-accent-primary hover:underline text-sm">Home</NuxtLink>
              <NuxtLink to="/teste" class="text-accent-primary hover:underline text-sm">Página de Teste</NuxtLink>
            </div>
          </BaseCard>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useDesignSystem, type DesignSystemTokens } from '~/composables/useDesignSystem'

const { state, setTheme, toggleTheme, updateToken, resetToDefaults, saveToCode } = useDesignSystem()

const isSaving = ref(false)
const saveMessage = ref('')

async function handleSaveToCode() {
  isSaving.value = true
  saveMessage.value = ''
  const result = await saveToCode()
  saveMessage.value = result.message
  isSaving.value = false
  
  setTimeout(() => {
    saveMessage.value = ''
  }, 3000)
}

const currentTokens = computed(() => state.tokens[state.theme])

const colorTokens = [
  { label: 'Background', token: 'bg' },
  { label: 'Elevated', token: 'bgElevated' },
  { label: 'Elevated Soft', token: 'bgElevatedSoft' },
  { label: 'Border Subtle', token: 'borderSubtle' },
  { label: 'Text Primary', token: 'textPrimary' },
  { label: 'Text Secondary', token: 'textSecondary' },
]

const accentTokens = [
  { label: 'Primary (CTA)', token: 'accentPrimary' },
  { label: 'Secondary (Success)', token: 'accentSecondary' },
  { label: 'Info', token: 'accentInfo' },
  { label: 'Warning', token: 'accentWarning' },
  { label: 'Danger', token: 'accentDanger' },
]

const radiusTokens = [
  { label: 'Small', token: 'radiusSm', min: 0, max: 20 },
  { label: 'Medium', token: 'radiusMd', min: 0, max: 24 },
  { label: 'Large', token: 'radiusLg', min: 0, max: 32 },
  { label: 'Extra Large', token: 'radiusXl', min: 0, max: 40 },
]

const borderTokens = [
  { label: 'Thin', token: 'borderThin', min: 0.5, max: 3, step: 0.5 },
  { label: 'Base', token: 'borderBase', min: 0.5, max: 4, step: 0.5 },
  { label: 'Thick', token: 'borderThick', min: 1, max: 5, step: 0.5 },
]

function updateColor(token: string, value: string) {
  updateToken(token as keyof DesignSystemTokens, value)
}

function parseRadius(value: string): number {
  return parseInt(value.replace('px', ''), 10) || 0
}

function parseBorder(value: string): number {
  return parseFloat(value.replace('px', '')) || 0
}

function updateRadius(token: string, value: number) {
  updateToken(token as keyof DesignSystemTokens, `${value}px`)
}

function updateBorder(token: string, value: number) {
  updateToken(token as keyof DesignSystemTokens, `${value}px`)
}
</script>
