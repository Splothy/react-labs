import { createContext, use } from 'react'
import { useStore } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

/** Контекст передає стабільне сховище, а хуки підписуються на його частини. */
export const QueueContext = createContext(null)

/** { queue, canUndo, canRedo } з найближчого QueueProvider. */
export function useQueue() {
  const store = use(QueueContext)
  const selector = useShallow(({ history }) => ({
    queue: history.present,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  }))
  if (store === null) {
    throw new Error('useQueue must be used within a QueueProvider')
  }
  return useStore(store, selector)
}

/** Стабільний dispatch без підписки на зміни історії. */
export function useQueueDispatch() {
  const store = use(QueueContext)
  if (store === null) {
    throw new Error('useQueueDispatch must be used within a QueueProvider')
  }
  return useStore(store, (state) => state.dispatch)
}
