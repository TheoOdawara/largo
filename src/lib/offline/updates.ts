import { registerSW } from 'virtual:pwa-register';
import { showToast } from '../ui/feedback/toast.svelte.ts';

const CHECK_INTERVAL = 60 * 60 * 1_000;

/** Registra o service worker e avisa quando há versão nova. A página só recarrega em "Atualizar". */
export function watchUpdates() {
  const update = registerSW({
    immediate: true,
    onNeedRefresh() {
      showToast('Há uma versão nova do LARGO.', {
        label: 'Atualizar',
        onclick() {
          // A biblioteca só recarrega a página que já abriu com um service worker, e a da primeira visita não.
          navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), {
            once: true,
          });
          void update();
        },
      });
    },
    onRegisteredSW(_address, registration) {
      // Um app instalado passa dias aberto. Sem internet, a procura falha e fica para a próxima.
      const check = () => void registration?.update().catch(() => undefined);
      setInterval(check, CHECK_INTERVAL);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check();
      });
    },
  });
}
