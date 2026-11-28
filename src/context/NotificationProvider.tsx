import { useState } from 'react'
import type { ReactNode } from 'react'
import { initialNotifications } from '../data/notification'
import type { NotificationItem, NotificationResponse } from '../data/notification'
import { NotificationContext } from './notificationContext'

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initialNotifications
  )

  function respond(id: string, response: NotificationResponse) {
    setNotifications((current) =>
      current.map((item) => {
        if (item.id !== id || item.status !== 'pending') {
          return item
        }

        if (response === 'Dismiss notification') {
          return {
            ...item,
            status: 'dismissed',
            response,
            note: 'No message was sent to the student.',
          }
        }

        if (response === 'Issue warning') {
          return {
            ...item,
            status: 'warned',
            response,
            note: 'A warning appears on the student screen.',
          }
        }

        return {
          ...item,
          status: 'requested',
          response,
          note: `Waiting for the result from ${item.workstation}. "Closed" appears only after the workstation reports it.`,
        }
      })
    )
  }

  const pendingCount = notifications.filter(
    (item) => item.status === 'pending'
  ).length

  return (
    <NotificationContext.Provider value={{ notifications, pendingCount, respond }}>
      {children}
    </NotificationContext.Provider>
  )
}
