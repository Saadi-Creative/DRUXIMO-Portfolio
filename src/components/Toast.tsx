export type ToastKind = 'success' | 'error' | 'info'

export interface ToastContent {
  kind: ToastKind
  message: string
}

interface ToastProps extends ToastContent {
  onDismiss: () => void
}

export function Toast({ kind, message, onDismiss }: ToastProps) {
  return (
    <div className="contact-toast" data-kind={kind} role={kind === 'error' ? 'alert' : 'status'}>
      <p>{message}</p>
      <button type="button" aria-label="Dismiss notification" onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  )
}
