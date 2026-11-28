import { useMemo, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { CheckCircle2, Clock3, Paperclip, Send, XCircle } from 'lucide-react'
import { deliveryRecords } from '../../data/distribution'
import type { DeliveryRecord, DeliveryStatus } from '../../data/distribution'
import { workstations } from '../../data/workstations'
import './ActivityDistribution.css'

type RecipientMode = 'all' | 'selected'

const statusIcons: Record<DeliveryStatus, typeof CheckCircle2> = {
  Delivered: CheckCircle2,
  Failed: XCircle,
  Pending: Clock3,
}

function ActivityDistribution() {
  const [message, setMessage] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [recipientMode, setRecipientMode] = useState<RecipientMode>('all')
  const [selectedWorkstations, setSelectedWorkstations] = useState<string[]>([
    'PC-01',
    'PC-02',
    'PC-03',
  ])
  const [records, setRecords] = useState<DeliveryRecord[]>(deliveryRecords)
  const [feedback, setFeedback] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const recipients = useMemo(() => {
    if (recipientMode === 'all') {
      return workstations.filter((workstation) => workstation.studentName)
    }

    return workstations.filter((workstation) =>
      selectedWorkstations.includes(workstation.id)
    )
  }, [recipientMode, selectedWorkstations])

  function toggleWorkstation(id: string) {
    setSelectedWorkstations((current) =>
      current.includes(id)
        ? current.filter((workstationId) => workstationId !== id)
        : [...current, id]
    )
  }

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    setFiles(Array.from(event.target.files ?? []))
    event.target.value = ''
  }

  function recordDelivery(kind: 'instructions' | 'files') {
    if (recipients.length === 0) {
      setFeedback('Select at least one workstation before sending.')
      return
    }

    const sentAt = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })

    setRecords((current) => [
      ...recipients.map((workstation) => ({
        workstation: workstation.id,
        student: workstation.studentName ?? 'No student signed in',
        status: 'Delivered' as const,
        time: sentAt,
      })),
      ...current,
    ])

    setFeedback(
      kind === 'instructions'
        ? `Instructions sent to ${recipients.length} workstation${recipients.length === 1 ? '' : 's'}.`
        : `${files.length} file${files.length === 1 ? '' : 's'} sent to ${recipients.length} workstation${recipients.length === 1 ? '' : 's'}.`
    )
  }

  function sendInstructions() {
    if (!message.trim()) {
      setFeedback('Type an instruction message before sending.')
      return
    }

    recordDelivery('instructions')
    setMessage('')
  }

  function sendFiles() {
    if (files.length === 0) {
      setFeedback('Choose at least one file before sending.')
      return
    }

    recordDelivery('files')
    setFiles([])
  }

  return (
    <div className="distribution">
      <header className="dist-header">
        <h1>Activity Distribution</h1>
        <p>Send instructions and files to workstations over the local network.</p>
      </header>

      <div className="dist-grid">
        <section className="dist-card dist-send-form" aria-label="Send activity materials">
          <div className="dist-field">
            <label htmlFor="instructions">Instructions (text message)</label>
            <input
              id="instructions"
              type="text"
              value={message}
              placeholder="Type a message for students"
              onChange={(event) => setMessage(event.target.value)}
            />
          </div>

          <button
            type="button"
            className="dist-button dist-button-primary"
            onClick={sendInstructions}
          >
            <Send size={15} />
            Send
          </button>

          <div className="dist-field">
            <label>Files (any type)</label>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="dist-file-input"
              onChange={handleFiles}
            />
            <button
              type="button"
              className="dist-button dist-button-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              <Paperclip size={15} />
              Choose files
            </button>
            {files.length > 0 && (
              <ul className="dist-file-list">
                {files.map((file) => (
                  <li key={file.name}>{file.name}</li>
                ))}
              </ul>
            )}
          </div>

          <fieldset className="dist-recipients">
            <legend>Send to</legend>

            <label className="dist-radio">
              <input
                type="radio"
                name="recipients"
                checked={recipientMode === 'all'}
                onChange={() => setRecipientMode('all')}
              />
              <span>All with a signed-in student</span>
            </label>

            <label className="dist-radio">
              <input
                type="radio"
                name="recipients"
                checked={recipientMode === 'selected'}
                onChange={() => setRecipientMode('selected')}
              />
              <span>Selected workstations</span>
            </label>

            <div className="dist-workstations">
              {workstations.map((workstation) => (
                <button
                  key={workstation.id}
                  type="button"
                  className={
                    selectedWorkstations.includes(workstation.id)
                      ? 'dist-workstation selected'
                      : 'dist-workstation'
                  }
                  aria-pressed={selectedWorkstations.includes(workstation.id)}
                  onClick={() => {
                    setRecipientMode('selected')
                    toggleWorkstation(workstation.id)
                  }}
                >
                  {workstation.id.toLowerCase()}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            className="dist-button dist-button-primary"
            onClick={sendFiles}
          >
            <Send size={15} />
            Send files
          </button>

          {feedback && <p className="dist-feedback">{feedback}</p>}
        </section>

        <section className="dist-card dist-delivery" aria-label="Delivery status">
          <h2>Delivery status</h2>

          <div className="dist-table" role="table" aria-label="Delivery status">
            <div className="dist-table-row dist-table-head" role="row">
              <span role="columnheader">Workstation</span>
              <span role="columnheader">Student</span>
              <span role="columnheader">Delivery status</span>
            </div>

            {records.map((record, index) => {
              const StatusIcon = statusIcons[record.status]

              return (
                <div className="dist-table-row" role="row" key={`${record.workstation}-${record.time}-${index}`}>
                  <span role="cell" data-label="Workstation">
                    {record.workstation}
                  </span>
                  <span role="cell" data-label="Student">
                    {record.student}
                  </span>
                  <span role="cell" data-label="Delivery status">
                    <span className={`dist-status dist-status-${record.status.toLowerCase()}`}>
                      <StatusIcon size={14} />
                      {record.status}
                    </span>
                    <span className="dist-time">{record.time}</span>
                  </span>
                </div>
              )
            })}
          </div>

          <p className="dist-note">
            Delivered means the complete file was received. A failed delivery must be
            retried before the student can open the materials.
          </p>
        </section>
      </div>
    </div>
  )
}

export default ActivityDistribution
