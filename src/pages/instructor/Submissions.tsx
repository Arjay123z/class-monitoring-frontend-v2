import { useSession } from '../../context/sessionContext'
import { submissions } from '../../data/submissions'
import type { Submission } from '../../data/submissions'
import './Submissions.css'

function SubmissionRow({ item }: { item: Submission }) {
  const isSubmitted = item.status === 'submitted'

  return (
    <tr>
      <td data-label="Student">{item.student}</td>
      <td data-label="Status">{isSubmitted ? 'Submitted' : 'Not submitted'}</td>
      <td data-label="Submitted file">{item.file ?? 'None'}</td>
      <td data-label="Time">{item.time ?? '—'}</td>
    </tr>
  )
}

function Submissions() {
  const { session } = useSession()
  const activityName = session?.name ?? 'Activity 1'
  const notSubmitted = submissions.filter(
    (item) => item.status === 'not-submitted'
  )

  return (
    <div className="submissions">
      <header className="sub-header">
        <h1>Submissions</h1>
        <p>{activityName}, by Student.</p>
      </header>

      <div className="sub-layout">
        <section className="sub-card sub-table-card" aria-label="Student submissions">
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
                {submissions.map((item) => (
                  <SubmissionRow key={item.id} item={item} />
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="sub-card sub-missing" aria-label="Students not submitted">
          <div className="sub-missing-head">
            <h2>Not submitted ({notSubmitted.length})</h2>
          </div>
          <ul className="sub-missing-list">
            {notSubmitted.map((item) => (
              <li key={item.id}>{item.student}</li>
            ))}
          </ul>
          <p className="sub-missing-note">
            Only re-submittable can list. Submitted files during the activity are
            shown here.
          </p>
        </aside>
      </div>
    </div>
  )
}

export default Submissions
