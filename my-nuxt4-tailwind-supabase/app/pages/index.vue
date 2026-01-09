<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-100">
    <div class="bg-white shadow-md rounded-lg p-8 max-w-md w-full text-center">
      <h1 class="text-2xl font-bold text-slate-900 mb-4">
        Tela de teste - Tailwind + Nuxt 4
      </h1>
      <p class="text-slate-600 mb-4">
        Se você está vendo este layout estilizado, o Tailwind 4 está instalado corretamente.
      </p>
      <p class="text-sm text-green-600 font-medium">
        ✓ Supabase configurado
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const supabase = useSupabaseClient();

onMounted(() => {
  console.log("Supabase client inicializado:", supabase);
});
</script>
