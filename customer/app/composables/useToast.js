import { ref } from 'vue';

const toasts = ref([]);

export const useToast = () => {
  const show = (message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random().toString();
    toasts.value.push({ id, message, type });
    setTimeout(() => {
      remove(id);
    }, duration);
  };

  const remove = (id) => {
    toasts.value = toasts.value.filter(t => t.id !== id);
  };

  return {
    toasts,
    show,
    success: (msg, dur) => show(msg, 'success', dur),
    error: (msg, dur) => show(msg, 'error', dur),
    info: (msg, dur) => show(msg, 'info', dur),
    warning: (msg, dur) => show(msg, 'warning', dur),
    remove
  };
};
