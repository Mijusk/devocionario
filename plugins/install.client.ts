// Aviso de instalar la app (components/InstallBanner.vue). Chrome, Edge y Samsung Internet avisan
// de que se puede instalar con `beforeinstallprompt`; Safari de iPhone y iPad nunca lo hace, así que
// allí el aviso explica el menú Compartir. En otros navegadores no sale.

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const DISMISSED_KEY = 'dv:install-dismissed'

export default defineNuxtPlugin(() => {
  const offer = useState<'prompt' | 'ios' | null>('install-offer', () => null)
  const dismissed = useState('install-dismissed', () => localStorage.getItem(DISMISSED_KEY) === '1')
  let deferred: InstallPromptEvent | null = null

  const standalone =
    window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  // Solo Safari: los otros navegadores del iPhone se nombran en el user agent.
  const iosSafari = ios && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(navigator.userAgent)

  if (!standalone) {
    if (iosSafari) offer.value = 'ios'
    // Retenerlo también quita la barra propia de Chrome: así solo hay un aviso.
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      deferred = e as InstallPromptEvent
      offer.value = 'prompt'
    })
    window.addEventListener('appinstalled', () => {
      deferred = null
      offer.value = null
    })
  }

  return {
    provide: {
      install: {
        /** Abre la ventana de instalar del navegador (tiene que seguir a un toque). */
        async prompt() {
          if (!deferred) return
          const event = deferred
          deferred = null
          offer.value = null
          await event.prompt()
          // Un evento sirve una vez; si dijo que no, el navegador puede mandar otro más adelante.
          await event.userChoice
        },
        /** La ✕: no vuelve a salir en este dispositivo. */
        dismiss() {
          dismissed.value = true
          localStorage.setItem(DISMISSED_KEY, '1')
        },
      },
    },
  }
})
