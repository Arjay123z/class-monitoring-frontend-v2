import { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Info,
  Monitor,
  XCircle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useSession } from '../../context/sessionContext'
import {
  sessionEvents,
  workstationUsage,
} from '../../data/eventRecords'
import type { EventType } from '../../data/eventRecords'
import './EventRecords.css'

type Tab = 'events' | 'usage'

const eventIcons: Record<EventType, LucideIcon> = {
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="ev-detail-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function EventRecords() {
  const { session } = useSession()
  const [tab, setTab] = useState<Tab>('events')
  const [selectedEventId, setSelectedEventId] = useState(sessionEvents[2].id)
  const [selectedUsageId, setSelectedUsageId] = useState(workstationUsage[0].id)
  const activityName = session?.name ?? 'Activity 1'
  const selectedEvent =
    sessionEvents.find((event) => event.id === selectedEventId) ?? sessionEvents[0]
  const selectedUsage =
    workstationUsage.find((item) => item.id === selectedUsageId) ??
    workstationUsage[0]
  const EventIcon = eventIcons[selectedEvent.type]

  return (
    <div className="events">
      <header className="ev-header">
        <h1>Event Records</h1>
        <p>Events of Sessions, and workstation usage history.</p>
      </header>

      <div className="ev-tabs" role="tablist" aria-label="Event record views">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'events'}
          className={tab === 'events' ? 'ev-tab selected' : 'ev-tab'}
          onClick={() => setTab('events')}
        >
          Session events
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'usage'}
          className={tab === 'usage' ? 'ev-tab selected' : 'ev-tab'}
          onClick={() => setTab('usage')}
        >
          Workstation usage history
        </button>
      </div>

      {tab === 'events' ? (
        <div className="ev-layout" role="tabpanel">
          <div className="ev-main">
            <section className="ev-card ev-session" aria-label="Current session">
              <div className="ev-session-icon">
                <Monitor size={18} />
              </div>
              <div className="ev-session-info">
                <strong>{activityName} (your session)</strong>
                <span>
                  <Clock3 size={12} /> Session started
                </span>
              </div>
              <span className="ev-chip ev-chip-live">
                <CheckCircle2 size={12} /> Monitoring live
              </span>
            </section>

            <section className="ev-card" aria-label="Session event log">
              <div className="ev-card-head">
                <h2>Session events</h2>
                <span>{sessionEvents.length} events</span>
              </div>
              <div className="ev-table-wrap">
                <table className="ev-table">
                  <thead>
                    <tr>
                      <th scope="col">Event</th>
                      <th scope="col">Student</th>
                      <th scope="col">Workstation</th>
                      <th scope="col">Time</th>
                      <th scope="col">Response</th>
                      <th scope="col">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessionEvents.map((event) => {
                      const Icon = eventIcons[event.type]
                      return (
                        <tr
                          key={event.id}
                          className={
                            event.id === selectedEvent.id ? 'selected' : undefined
                          }
                          onClick={() => setSelectedEventId(event.id)}
                        >
                          <td data-label="Event">
                            <span className={`ev-event ev-event-${event.type}`}>
                              <Icon size={14} />
                              {event.event}
                            </span>
                          </td>
                          <td data-label="Student">{event.student}</td>
                          <td data-label="Workstation">{event.workstation}</td>
                          <td data-label="Time">
                            <span className="ev-time">{event.time}</span>
                          </td>
                          <td data-label="Response">
                            {event.response ? (
                              <span className="ev-chip ev-chip-response">
                                {event.response}
                              </span>
                            ) : (
                              <span className="ev-none">—</span>
                            )}
                          </td>
                          <td data-label="Details">
                            <button
                              type="button"
                              className="ev-details-btn"
                              onClick={(clickEvent) => {
                                clickEvent.stopPropagation()
                                setSelectedEventId(event.id)
                              }}
                            >
                              Details <ChevronRight size={13} />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <aside className="ev-card ev-detail" aria-label="Event details">
            <div className="ev-detail-head">
              <span className={`ev-detail-icon ev-event-${selectedEvent.type}`}>
                <EventIcon size={16} />
              </span>
              <h2>Event details</h2>
            </div>
            <DetailRow label="Event type" value={selectedEvent.eventType} />
            <DetailRow label="Detected" value={selectedEvent.time} />
            <DetailRow label="Recorded by" value={selectedEvent.recordedBy} />
            <DetailRow label="Student" value={selectedEvent.student} />
            <DetailRow label="Workstation" value={selectedEvent.workstation} />
            <DetailRow label="Details" value={selectedEvent.details} />
            <DetailRow
              label="Response issued"
              value={selectedEvent.response ?? 'None'}
            />
          </aside>
        </div>
      ) : (
        <div className="ev-layout" role="tabpanel">
          <div className="ev-main">
            <section className="ev-card" aria-label="Workstation usage history">
              <div className="ev-card-head">
                <h2>Workstation usage history</h2>
                <span>{workstationUsage.length} records</span>
              </div>
              <div className="ev-table-wrap">
                <table className="ev-table">
                  <thead>
                    <tr>
                      <th scope="col">Workstation</th>
                      <th scope="col">Student</th>
                      <th scope="col">Status</th>
                      <th scope="col">Time</th>
                      <th scope="col">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {workstationUsage.map((item) => (
                      <tr
                        key={item.id}
                        className={
                          item.id === selectedUsage.id ? 'selected' : undefined
                        }
                        onClick={() => setSelectedUsageId(item.id)}
                      >
                        <td data-label="Workstation">{item.workstation}</td>
                        <td data-label="Student">{item.student}</td>
                        <td data-label="Status">
                          <span
                            className={
                              item.status === 'Still signed in'
                                ? 'ev-chip ev-chip-live'
                                : 'ev-chip ev-chip-out'
                            }
                          >
                            {item.status}
                          </span>
                        </td>
                        <td data-label="Time">
                          <span className="ev-time">{item.time}</span>
                        </td>
                        <td data-label="Details">
                          <button
                            type="button"
                            className="ev-details-btn"
                            onClick={(clickEvent) => {
                              clickEvent.stopPropagation()
                              setSelectedUsageId(item.id)
                            }}
                          >
                            Details <ChevronRight size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <aside className="ev-card ev-detail" aria-label="Usage details">
            <div className="ev-detail-head">
              <span className="ev-detail-icon ev-event-info">
                <Monitor size={16} />
              </span>
              <h2>Usage details</h2>
            </div>
            <DetailRow label="Workstation" value={selectedUsage.workstation} />
            <DetailRow label="Student" value={selectedUsage.student} />
            <DetailRow label="Status" value={selectedUsage.status} />
            <DetailRow label="Recorded" value={selectedUsage.time} />
            <DetailRow label="Details" value={selectedUsage.details} />
          </aside>
        </div>
      )}
    </div>
  )
}

export default EventRecords
