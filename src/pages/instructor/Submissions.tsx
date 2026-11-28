import { CheckCircle2, Clock3, FileText, Info, XCircle } from 'lucide-react'
import { useSession } from '../../context/sessionContext'
import {
  getNotSubmittedCount,
  getSubmittedCount,
  submissions,
} from '../../data/submissions'
import type { Submission } from '../../data/submissions'
import './Submissions.css'

function SubmissionRow({ item }: { item: Submission }) {
  const isSubmitted = item.status === 'submitted'

  return (
    <tr>
      <td data-label="Student">
        <span className="sub-student">
          <span className="sub-avatar">{item.student.replace('Student ', '')}</span>
          <span>
            <strong>{item.student}</strong>
            <small>{item.studentId}</small>
          </span>
        </span>
      </td>
      <td data-label="Status">
        <span
          className={`sub-chip ${isSubmitted ? 'sub-chip-ok' : 'sub-chip-wait'}`}
        >
          {isSubmitted ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
          {isSubmitted ? 'Submitted' : 'Not submitted'}
        </span>
      </td>
      <td data-label="Submitted file">
        {item.file ? (
          <span className="sub-file">
            <FileText size={14} />
            {item.file}
          </span>
        ) : (
          <span className="sub-none">None</span>
        )}
      </td>
      <td data-label="Time">
        {item.time ? (
          <span className="sub-time">
            <Clock3 size={13} />
            {item.time}
          </span>
        ) : (
          <span className="sub-none">—</span>
        )}
      </td>
    </tr>
  )
}

function Submissions() {
  const { session } = useSession()
  const activityName = session?.name ?? 'Activity 1'
  const submitted = submissions.filter((item) => item.status === 'submitted')
  const notSubmitted = submissions.filter(
    (item) => item.status === 'not-submitted'
  )

  return (
    <div className="submissions">
      <header className="sub-header">
        <h1>Submissions</h1>
        <p>{activityName}, by Student.</p>
      </header>

      <div className="sub-summary" aria-label="Submission summary">
        <span className="sub-summary-item sub-summary-ok">
          <CheckCircle2 size={16} />
          Submitted ({getSubmittedCount(submissions)})
        </span>
        <span className="sub-summary-item sub-summary-wait">
          <XCircle size={16} />
          Not submitted ({getNotSubmittedCount(submissions)})
        </span>
      </div>

      <div className="sub-layout">
        <section className="sub-card" aria-label="Submitted students">
          <div className="sub-card-head">
            <h2>Submitted</h2>
            <span>{submitted.length}</span>
          </div>
          {submitted.length === 0 ? (
            <p className="sub-empty">No submissions received yet.</p>
          ) : (
            <div className="sub-table-wrap">
              <table className="sub-table">
                <thead>
                  <tr>
                    <th scope="col">Student</th>
                    <th scope="col">Status</th>
                    <th scope="col">Submitted file</th>
                    <th scope="col">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {submitted.map((item) => (
                    <SubmissionRow key={item.id} item={item} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="sub-card" aria-label="Students not submitted">
          <div className="sub-card-head">
            <h2>Not submitted</h2>
            <span>{notSubmitted.length}</span>
          </div>
          {notSubmitted.length === 0 ? (
            <p className="sub-empty">Everyone has submitted.</p>
          ) : (
            <div className="sub-table-wrap">
              <table className="sub-table">
                <thead>
                  <tr>
                    <th scope="col">Student</th>
                    <th scope="col">Status</th>
                    <th scope="col">Submitted file</th>
                    <th scope="col">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {notSubmitted.map((item) => (
                    <SubmissionRow key={item.id} item={item} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <div className="sub-note">
        <Info size={16} />
        <p>
          Only re-submittable files can be listed here. Submitted files remain
          visible during the activity.
        </p>
      </div>
    </div>
  )
}

export default Submissions
