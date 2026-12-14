<script setup lang="ts">
// Invita a instalar la app (plugins/install.client.ts) hasta que se instala o se cierra con la ✕.
const offer = useState<'prompt' | 'ios' | null>('install-offer', () => null)
const dismissed = useState('install-dismissed', () => false)
const { $install } = useNuxtApp()
</script>

<template>
  <div v-if="offer && !dismissed" class="install" role="region" aria-label="Instalar la app">
    <img src="/icons/icon-192.png" alt="" class="install__icon" width="40" height="40" />
    <div class="install__text">
      <strong>Instala el Devocionario</strong>
      <span v-if="offer === 'prompt'">Ábrelo desde un icono y reza también sin conexión.</span>
      <span v-else>
        Toca <strong>Compartir</strong> <AppIcon name="share" :size="14" class="install__inline" /> y luego
        <strong>Añadir a pantalla de inicio</strong>.
      </span>
    </div>
    <button v-if="offer === 'prompt'" type="button" class="install__btn" @click="$install.prompt()">Instalar</button>
    <button type="button" class="install__close" aria-label="No mostrar más" @click="$install.dismiss()">
      <AppIcon name="close" :size="20" />
    </button>
  </div>
</template>

<style scoped>
.install {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: var(--measure);
  margin: calc(0.75rem + var(--safe-t)) auto 0;
  width: calc(100% - 2rem);
  padding: 0.6rem 0.25rem 0.6rem 0.75rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
  font-family: var(--font-ui);
  font-size: 0.95rem;
  line-height: 1.3;
  color: var(--ink);
}

.install__icon {
  flex: none;
  border-radius: 10px;
}

.install__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.install__text span {
  color: var(--ink-soft);
}

.install__inline {
  vertical-align: -2px;
}

.install__btn {
  flex: none;
  min-height: 2.5rem;
  padding: 0 1rem;
  border-radius: 999px;
  background: var(--lapis);
  color: var(--vellum);
  font-weight: 700;
}

.install__close {
  flex: none;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 999px;
  color: var(--ink-faint);
}
</style>
