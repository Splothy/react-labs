import { useState } from 'react'
import HistoryButtons from './HistoryButtons.jsx'
import OrderBoard from './OrderBoard.jsx'
import OrderDetails from './OrderDetails.jsx'

/**
 * §4.6. Частина сторінки з чергою: кнопки історії, «Деталі замовлення» й
 * дошка, усередині <main className="queue">. Зберігає id замовлення,
 * відкритого в «Деталях», і не отримує пропсів.
 *
 * Вимоги — у тестах tests/QueuePanel.test.jsx.
 */
export default function QueuePanel() {
  // Відкрите замовлення не входить в історію черги.
  const [openedId, setOpenedId] = useState(null)

  return (
    <main className="queue">
      <HistoryButtons />
      <OrderDetails orderId={openedId} onClose={() => setOpenedId(null)} />
      <OrderBoard onOpen={(order) => setOpenedId(order.id)} />
    </main>
  )
}
