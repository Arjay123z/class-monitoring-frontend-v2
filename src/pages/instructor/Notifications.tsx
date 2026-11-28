import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Clock3,
  Info,
  ShieldAlert,
  XCircle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useNotifications } from '../../context/notificationContext'
import { useSession } from '../../context/sessionContext'
import { getResponseLabel, getStatusLabel } from '../../data/notification'
import type { NotificationResponse, NotificationStatus } from '../../data/notification'
import './Notifications.css'

const statusIcons: Record<NotificationStatus, LucideIcon> = {
  pending: Clock3,
  dismissed: CheckCircle2,
  warned: AlertTriangle,
  requested: Clock3,
  closed: CheckCircle2,
  'not-closed': XCircle,
  unsupported: Info,
}

const responses: {
  value: NotificationResponse
  label: string
  description: string
  icon: LucideIcon
}[] = [
  {
    value: 'Dismiss notification',
    label: 'Dismiss Notification',
    description: 'Sends nothing to the student.',
    icon: Ban,
  },
  {
    value: 'Issue warning',
    label: 'Issue Warning',
    description: 'A warning appears on the student screen.',
    icon: AlertTriangle,
  },
  {
    value: 'Request application closure',
    label: 'Request Application Closure',
    description: 'The result appears only after the workstation reports it.',
    icon: XCircle,
  },
]

function Notifications() {
  const { session } = useSession()
  const { notifications, pendingCount, respond } = useNotifications()
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedId, setSelectedId] = useState('')
  const requestedId = searchParams.get('notification')
  const selected =
    notifications.find((item) => item.id === requestedId) ??
    notifications.find((item) => item.id === selectedId) ??
    notifications.find((item) => item.status === 'pending') ??
    notifications[0]

  function selectNotification(id: string) {
    setSelectedId(id)
    if (searchParams.has('notification')) {
      setSearchParams({}, { replace: true })
    }
  }

  return (
    <div className="notif">
      <header className="notif-header">
        <h1>Notifications</h1>
        <p>Review a detected conflict and choose a response.</p>
      </header>

      {!session ? (
        <section className="notif-card notif-empty">
          <div className="notif-empty-icon">
            <BellPlaceholder />
          </div>
          <h2>No active session</h2>
          <p>
            Violation notifications apply while a Laboratory Activity is running.
            Start a session to review conflicts from participating workstations.
          </p>
        </section>
      ) : session.type === 'Laboratory Examination' ? (
        <section className="notif-card notif-empty">
          <div className="notif-empty-icon">
            <ShieldAlert size={22} />
          </div>
          <h2>Examination in progress</h2>
          <p>
            The Student Client blocks unauthorized applications and warns the
            student. No notification response is needed. Blocked attempts are
            recorded in Event Records.
          </p>
          <Link className="notif-link" to="/instructor/events">
            Open Event Records
          </Link>
        </section>
      ) : selected ? (
        <div className="notif-layout">
          <section className="notif-card notif-list" aria-label="Notification list">
            <div className="notif-list-head">
              <h2>Notification list</h2>
              <span>{pendingCount} pending</span>
            </div>
            <div className="notif-list-items">
              {notifications.map((item) => {
                const StatusIcon = statusIcons[item.status]
                return (
                  <button
                    type="button"
                    key={item.id}
                    className={
                      item.id === selected.id
                        ? 'notif-list-item selected'
                        : 'notif-list-item'
                    }
                    onClick={() => selectNotification(item.id)}
                  >
                    <span className="notif-item-top">
                      <span className={`notif-chip notif-chip-${item.status}`}>
                        <StatusIcon size={12} />
                        {getStatusLabel(item.status)}
                      </span>
                      <span className="notif-item-time">{item.time}</span>
                    </span>
                    <strong className="notif-item-title">{item.title}</strong>
                    <span className="notif-item-detail">{item.detail}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="notif-card notif-detail" aria-label="Notification detail">
            <div className="notif-detail-head">
              <div>
                <span className={`notif-chip notif-chip-${selected.status}`}>
                  {(() => {
                    const StatusIcon = statusIcons[selected.status]
                    return <StatusIcon size={12} />
                  })()}
                  {getStatusLabel(selected.status)}
                </span>
                <h2>{selected.title}</h2>
              </div>
              <span className="notif-detail-time">{selected.time}</span>
            </div>

            <div className="notif-facts" role="table" aria-label="Detected conflict">
              <div className="notif-fact-row" role="row">
                <span className="notif-fact-label" role="rowheader">Workstation</span>
                <span className="notif-fact-value" role="cell">{selected.workstation}</span>
              </div>
              <div className="notif-fact-row" role="row">
                <span className="notif-fact-label" role="rowheader">Student</span>
                <span className="notif-fact-value" role="cell">
                  {selected.studentName} ({selected.studentId})
                </span>
              </div>
              <div className="notif-fact-row" role="row">
                <span className="notif-fact-label" role="rowheader">
                  Application rule violated
                </span>
                <span className="notif-fact-value" role="cell">
                  {selected.application}. {selected.rule}
                </span>
              </div>
              <div className="notif-fact-row" role="row">
                <span className="notif-fact-label" role="rowheader">Time detected</span>
                <span className="notif-fact-value" role="cell">{selected.time}</span>
              </div>
              <div className="notif-fact-row" role="row">
                <span className="notif-fact-label" role="rowheader">Your response</span>
                <span className="notif-fact-value" role="cell">
                  {getResponseLabel(selected.response)}
                </span>
              </div>
            </div>

            {selected.status === 'pending' ? (
              <div className="notif-actions">
                <h3>Choose a response</h3>
                <div className="notif-action-grid">
                  {responses.map(({ value, label, description, icon: Icon }) => (
                    <button
                      type="button"
                      key={value}
                      className="notif-action"
                      onClick={() => respond(selected.id, value)}
                    >
                      <Icon size={18} />
                      <strong>{label}</strong>
                      <small>{description}</small>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="notif-response">
                <h3>Response recorded</h3>
                <p>{selected.note}</p>
              </div>
            )}

            <div className="notif-disclaimer">
              <Info size={16} />
              <p>
                A detected conflict is not proof of misconduct. The account shows
                which student signed in on this workstation, not who is at the
                computer.
              </p>
            </div>
          </section>
        </div>
      ) : (
        <section className="notif-card notif-empty">
          <div className="notif-empty-icon">
            <CheckCircle2 size={22} />
          </div>
          <h2>No application conflicts detected</h2>
          <p>
            This only covers the rules set for this session. It does not mean
            nothing else happened.
          </p>
        </section>
      )}
    </div>
  )
}

function BellPlaceholder() {
  return <Info size={22} />
}

export default Notifications
