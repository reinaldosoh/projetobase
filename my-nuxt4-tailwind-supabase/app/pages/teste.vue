<template>
  <div class="min-h-screen flex items-center justify-center bg-bg p-8">
    <div class="max-w-lg w-full space-y-6">
      <!-- Main Card -->
      <BaseCard class="text-center">
        <h1 class="text-2xl font-bold text-text-primary mb-4">
          Tela de Teste - Design System
        </h1>
        <p class="text-text-secondary mb-6">
          Se você está vendo este layout estilizado, o Tailwind 4 e o Design System estão funcionando corretamente.
        </p>
        
        <!-- Status Badges -->
        <div class="flex flex-wrap justify-center gap-3 mb-6">
          <BaseBadge variant="success">✓ Tailwind 4</BaseBadge>
          <BaseBadge variant="success">✓ Supabase</BaseBadge>
          <BaseBadge variant="info">✓ Design System</BaseBadge>
        </div>

        <!-- Buttons -->
        <div class="flex flex-wrap justify-center gap-3 mb-6">
          <BaseButton variant="primary" @click="toggleTheme">
            {{ state.theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode' }}
          </BaseButton>
          <BaseButton variant="ghost">
            <NuxtLink to="/design-system">Configurar Tema</NuxtLink>
          </BaseButton>
        </div>
      </BaseCard>

      <!-- Stats Card -->
      <BaseCard>
        <h2 class="text-lg font-semibold text-text-primary mb-4">Exemplo de Estatísticas</h2>
        <div class="grid grid-cols-3 gap-4">
          <div class="text-center p-4 bg-bg-elevated-soft rounded-md">
            <p class="text-2xl font-bold text-accent-primary">42</p>
            <p class="text-xs text-text-secondary">Projetos</p>
          </div>
          <div class="text-center p-4 bg-bg-elevated-soft rounded-md">
            <p class="text-2xl font-bold text-accent-secondary">128</p>
            <p class="text-xs text-text-secondary">Tarefas</p>
          </div>
          <div class="text-center p-4 bg-bg-elevated-soft rounded-md">
            <p class="text-2xl font-bold text-accent-info">95%</p>
            <p class="text-xs text-text-secondary">Completo</p>
          </div>
        </div>
      </BaseCard>

      <!-- Alerts Card -->
      <BaseCard>
        <h2 class="text-lg font-semibold text-text-primary mb-4">Alertas</h2>
        <div class="space-y-3">
          <div class="flex items-center gap-3 p-3 bg-accent-info/10 border border-accent-info/30 rounded-md">
            <BaseBadge variant="info">Info</BaseBadge>
            <p class="text-sm text-text-primary">Mensagem informativa</p>
          </div>
          <div class="flex items-center gap-3 p-3 bg-accent-warning/10 border border-accent-warning/30 rounded-md">
            <BaseBadge variant="warning">Aviso</BaseBadge>
            <p class="text-sm text-text-primary">Mensagem de aviso</p>
          </div>
          <div class="flex items-center gap-3 p-3 bg-accent-danger/10 border border-accent-danger/30 rounded-md">
            <BaseBadge variant="danger">Erro</BaseBadge>
            <p class="text-sm text-text-primary">Mensagem de erro</p>
          </div>
        </div>
      </BaseCard>

      <!-- Navigation -->
      <div class="text-center">
        <NuxtLink to="/" class="text-accent-primary hover:underline text-sm mr-4">Home</NuxtLink>
        <NuxtLink to="/design-system" class="text-accent-primary hover:underline text-sm">Design System</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDesignSystem } from '~/composables/useDesignSystem'

const supabase = useSupabaseClient()
const { state, toggleTheme } = useDesignSystem()

onMounted(() => {
  console.log("Supabase client inicializado:", supabase)
})
</script>
