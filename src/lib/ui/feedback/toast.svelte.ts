type ToastAction = {
  label: string;
  onclick: () => void;
  /** Roda quando a pessoa escolhe "Fechar". */
  ondismiss?: () => void;
};
type ToastMessage = { text: string; action?: ToastAction };

/** O aviso na tela, que o Toast.svelte do layout mostra. */
class ToastState {
  message = $state.raw<ToastMessage>();
  open = $state(false);

  close = () => {
    this.open = false;
  };
}

export const toast = new ToastState();

/** Mostra um aviso no lugar do anterior. Com ação, ele fica até a pessoa escolher. */
export function showToast(text: string, action?: ToastAction) {
  toast.message = { text, action };
  toast.open = true;
}
