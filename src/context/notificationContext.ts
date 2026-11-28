import { createContext, useContext } from 'react'
import type { NotificationItem, NotificationResponse } from '../data/notification'

export type NotificationContextValue = {
  notifications: NotificationItem[]
  pendingCount: number
  respond: (id: string, response: NotificationResponse) => void
}

export const NotificationContext = createContext<NotificationContextValue | null>(null)

export function useNotifications(): NotificationContextValue {
  const value = useContext(NotificationContext)
  if (!value) {
    throw new Error('useNotifications must be used inside NotificationProvider')
  }
  return value
}
