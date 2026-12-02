import { useState } from 'react'
import { createStore } from 'zustand'
import { loadOrders } from '../data/orders.js'
import { QueueContext } from './queueContext.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { createHistory, withUndo } from './withUndo.js'

const undoableQueue = withUndo(queueReducer)

/** Окреме сховище черги на весь час життя кожного провайдера. */
export default function QueueProvider({ children }) {
  const [store] = useState(() =>
    createStore((set) => ({
      history: createHistory(createInitialState(loadOrders())),
      dispatch: (action) =>
        set((state) => ({
          history: undoableQueue(state.history, action),
        })),
    })),
  )

  return <QueueContext value={store}>{children}</QueueContext>
}
