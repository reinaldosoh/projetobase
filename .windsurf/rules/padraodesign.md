---
description: Regras globais do Design System Glint para garantir consistência visual em todos os componentes e layouts
globs: ["**/*.vue", "**/*.ts", "**/*.css"]
alwaysApply: true
trigger: glob
---

# Design System Glint - Regras Globais

## Visão Geral

Este projeto utiliza um Design System centralizado que permite customização dinâmica de tokens via interface. **Todos os componentes e layouts DEVEM seguir estas regras** para garantir que mudanças no Design System reflitam globalmente.

---

## 1. CORES - Nunca Use Valores Hardcoded

### ❌ PROIBIDO
```vue
<!-- Nunca use cores fixas -->
<div class="bg-slate-900 text-white border-gray-700">
<div class="bg-[#050509] text-[#f9fafb]">
<div style="background-color: #0e0f13">
```

### ✅ CORRETO
```vue
<!-- Use SEMPRE os tokens do Design System -->
<div class="bg-bg text-text-primary border-border-subtle">
<div class="bg-bg-elevated text-text-secondary">
<div class="bg-bg-elevated-soft">
```

### Tokens de Cor Disponíveis

| Token | Uso |
|-------|-----|
| `bg-bg` | Background principal da página |
| `bg-bg-elevated` | Cards, modais, elementos elevados |
| `bg-bg-elevated-soft` | Backgrounds sutis, hovers |
| `border-border-subtle` | Bordas de cards, inputs, divisores |
| `text-text-primary` | Texto principal, títulos |
| `text-text-secondary` | Texto secundário, descrições, labels |
| `bg-accent-primary` / `text-accent-primary` | CTAs, botões principais (laranja) |
| `bg-accent-secondary` / `text-accent-secondary` | Status success, badges positivos (verde) |
| `bg-accent-info` / `text-accent-info` | Informações, links (azul) |
| `bg-accent-warning` / `text-accent-warning` | Avisos (amarelo) |
| `bg-accent-danger` / `text-accent-danger` | Erros, ações destrutivas (vermelho) |

---

## 2. RADIUS - Use Tokens de Borda

### ❌ PROIBIDO
```vue
<div class="rounded-[8px]">
<div class="rounded-2xl">
<div style="border-radius: 12px">
```

### ✅ CORRETO
```vue
<div class="rounded-sm">   <!-- 4px -->
<div class="rounded-md">   <!-- 8px - padrão para cards/buttons -->
<div class="rounded-lg">   <!-- 12px -->
<div class="rounded-xl">   <!-- 16px -->
```

---

## 3. SOMBRAS - Use o Token de Sombra

### ❌ PROIBIDO
```vue
<div class="shadow-lg">
<div class="shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
```

### ✅ CORRETO
```vue
<div class="shadow-soft">
```

---

## 4. BORDAS - Use Tokens de Espessura

### ❌ PROIBIDO
```vue
<div class="border-[1.5px]">
<div style="border-width: 2px">
```

### ✅ CORRETO
```vue
<div class="border border-border-subtle">      <!-- usa --ds-border-thin -->
<div class="border-base border-border-subtle"> <!-- usa --ds-border-base -->
<div class="border-thick border-border-subtle"> <!-- usa --ds-border-thick -->
```

---

## 5. TIPOGRAFIA

### Fonte
- A fonte base é `Inter, system-ui` definida no body via CSS.
- **Não defina** `font-family` inline em componentes.

### Tamanhos
Use as classes padrão do Tailwind:
- `text-xs` - labels pequenos
- `text-sm` - células de tabela, descrições
- `text-base` - corpo de texto
- `text-lg` / `text-xl` - títulos de seções
- `text-2xl` / `text-3xl` - títulos principais

---

## 6. COMPONENTES BASE OBRIGATÓRIOS

Sempre que possível, use os componentes base do Design System:

### BaseCard
```vue
<BaseCard>
  <!-- Conteúdo do card -->
</BaseCard>

<!-- Com classe adicional -->
<BaseCard class="bg-bg-elevated-soft">
  <!-- Conteúdo -->
</BaseCard>
```

### BaseButton
```vue
<BaseButton variant="primary">Ação Principal</BaseButton>
<BaseButton variant="secondary">Sucesso</BaseButton>
<BaseButton variant="ghost">Ação Secundária</BaseButton>
```

### BaseBadge
```vue
<BaseBadge variant="info">Informação</BaseBadge>
<BaseBadge variant="success">Sucesso</BaseBadge>
<BaseBadge variant="warning">Aviso</BaseBadge>
<BaseBadge variant="danger">Erro</BaseBadge>
```

---

## 7. ESTRUTURA DE PÁGINA

### Template Base para Páginas
```vue
<template>
  <div class="min-h-screen bg-bg p-8">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-text-primary">Título</h1>
        <p class="text-text-secondary text-sm mt-1">Descrição</p>
      </div>
      
      <!-- Conteúdo -->
      <BaseCard>
        <!-- ... -->
      </BaseCard>
    </div>
  </div>
</template>
```

---

## 8. ESTADOS E INTERAÇÕES

### Hover States
```vue
<!-- Backgrounds -->
<div class="hover:bg-bg-elevated-soft">

<!-- Textos -->
<span class="text-text-secondary hover:text-text-primary">

<!-- Bordas -->
<div class="border-border-subtle hover:border-accent-primary">
```

### Focus States
```vue
<input class="focus:outline-none focus:ring-1 focus:ring-accent-primary">
<button class="focus:ring-2 focus:ring-offset-2 focus:ring-accent-primary">
```

### Disabled States
```vue
<button class="disabled:opacity-50 disabled:cursor-not-allowed">
```

---

## 9. OPACIDADES PARA BACKGROUNDS DE ACCENT

Para backgrounds sutis com cores de accent:
```vue
<div class="bg-accent-info/10 border border-accent-info/30">
<div class="bg-accent-warning/10 border border-accent-warning/30">
<div class="bg-accent-danger/10 border border-accent-danger/30">
<div class="bg-accent-secondary/20">
```

---

## 10. TRANSIÇÕES

Sempre adicione transições suaves:
```vue
<div class="transition-all duration-200">
<div class="transition-colors">
<button class="transition-opacity hover:opacity-90">
```

---

## 11. CHECKLIST ANTES DE COMMITAR

- [ ] Nenhuma cor hardcoded (hex, rgb, slate, gray, etc.)
- [ ] Usando tokens de cor do Design System
- [ ] Usando `rounded-sm/md/lg/xl` ao invés de valores arbitrários
- [ ] Usando `shadow-soft` ao invés de outras sombras
- [ ] Componentes base utilizados onde aplicável
- [ ] Transições adicionadas em elementos interativos
- [ ] Textos usando `text-text-primary` ou `text-text-secondary`
- [ ] Backgrounds usando `bg-bg`, `bg-bg-elevated`, ou `bg-bg-elevated-soft`

---

## 12. ACESSANDO O DESIGN SYSTEM

- **Página de configuração:** `/design-system`
- **Composable:** `useDesignSystem()`
- **Alternar tema:** `toggleTheme()` ou botão na UI
- **Persistência:** Configurações salvas automaticamente no `localStorage`

### Exemplo de uso do composable:
```vue
<script setup lang="ts">
import { useDesignSystem } from '~/composables/useDesignSystem'

const { state, toggleTheme, updateToken } = useDesignSystem()
</script>
```

---

## Referência Rápida de Classes

```
BACKGROUNDS:
bg-bg | bg-bg-elevated | bg-bg-elevated-soft

TEXTOS:
text-text-primary | text-text-secondary

ACCENTS:
text-accent-primary | bg-accent-primary
text-accent-secondary | bg-accent-secondary
text-accent-info | bg-accent-info
text-accent-warning | bg-accent-warning
text-accent-danger | bg-accent-danger

BORDAS:
border-border-subtle

RADIUS:
rounded-sm | rounded-md | rounded-lg | rounded-xl

SOMBRA:
shadow-soft
```
---
trigger: manual
---

