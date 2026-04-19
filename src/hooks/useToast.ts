import { toast } from 'sonner'

export type ToastType = 'success' | 'error'

export function useToast() {
  const showToast = (msg: string, type: ToastType = 'success') => {
    if (type === 'error') {
      toast.error(msg)
    } else {
      toast.success(msg)
    }
  }

  return {
    showToast,
    // Provide dummy values to avoid breaking components that expect them
    toast: null,
    hideToast: () => {},
  }
}
