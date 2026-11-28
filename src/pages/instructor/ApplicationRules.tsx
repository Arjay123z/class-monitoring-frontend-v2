import { useState } from 'react'
import type { FormEvent } from 'react'
import { CheckCircle2, Info, Lock } from 'lucide-react'
import { useSession } from '../../context/sessionContext'
import {
  initialApplications,
  initialWebsites,
} from '../../data/rules'
import type { RuleItem, RuleMode } from '../../data/rules'
import './ApplicationRules.css'

function ApplicationRulesContent({ isExam }: { isExam: boolean }) {
  const [mode, setMode] = useState<RuleMode>(isExam ? 'allowlist' : 'blocklist')
  const [applications, setApplications] = useState<RuleItem[]>(
    initialApplications[isExam ? 'allowlist' : 'blocklist']
  )
  const [websites, setWebsites] = useState<RuleItem[]>(
    initialWebsites[isExam ? 'allowlist' : 'blocklist']
  )
  const [application, setApplication] = useState('')
  const [website, setWebsite] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState('')

  const ruleLabel = mode === 'blocklist' ? 'Not allowed' : 'Allowed'
  const locked = isExam

  function addItem(
    event: FormEvent,
    value: string,
    items: RuleItem[],
    prefix: string,
    setter: (items: RuleItem[]) => void
  ) {
    event.preventDefault()
    const cleaned = value.trim().toLowerCase()

    if (!cleaned) {
      setError('Enter a value before adding it.')
      return
    }

    if (items.some((item) => item.value.toLowerCase() === cleaned)) {
      setError('This rule already exists.')
      return
    }

    setError('')
    setSaved('')
    setter([...items, { id: `${prefix}-${Date.now()}`, value: cleaned }])
  }

  function changeMode(nextMode: RuleMode) {
    setMode(nextMode)
    setApplications(initialApplications[nextMode])
    setWebsites(initialWebsites[nextMode])
    setApplication('')
    setWebsite('')
    setError('')
    setSaved('')
  }

  function saveRules() {
    setSaved('Rules saved. Participating workstations receive them now.')
  }

  return (
    <div className="rules">
      <header className="rules-header">
        <h1>Application Rules</h1>
        <p>
          Set the application and website rules for a session.
          {isExam && ' This examination is running, so its rules are locked.'}
        </p>
      </header>

      <div className="rules-layout">
        <div className="rules-main">
          <section className="rules-card" aria-labelledby="ruleModeHeading">
            <h2 id="ruleModeHeading">Rule mode</h2>

            <div className="rules-modes">
              <label
                className={
                  mode === 'blocklist'
                    ? 'rules-mode selected'
                    : 'rules-mode'
                }
              >
                <input
                  type="radio"
                  name="ruleMode"
                  checked={mode === 'blocklist'}
                  disabled={locked}
                  onChange={() => changeMode('blocklist')}
                />
                <span className="rules-mode-title">
                  <strong>Blocklist</strong>
                  {mode === 'blocklist' && <span className="rules-tag">Selected</span>}
                </span>
                <span className="rules-mode-copy">
                  The listed applications are not allowed. Anything else is fine.
                </span>
              </label>

              <label
                className={
                  mode === 'allowlist'
                    ? 'rules-mode selected'
                    : 'rules-mode'
                }
              >
                <input
                  type="radio"
                  name="ruleMode"
                  checked={mode === 'allowlist'}
                  disabled={locked}
                  onChange={() => changeMode('allowlist')}
                />
                <span className="rules-mode-title">
                  <strong>Allowlist</strong>
                  {isExam && <span className="rules-tag">Only option</span>}
                </span>
                <span className="rules-mode-copy">
                  Only the listed applications are allowed. Any other application
                  is a violation.
                </span>
              </label>
            </div>
          </section>

          <section className="rules-card" aria-labelledby="applicationsHeading">
            <h2 id="applicationsHeading">Applications</h2>
            <p className="rules-hint">
              Application (executable file name). Include the extension. Letter
              case is ignored.
            </p>

            <form
              className="rules-add"
              onSubmit={(event) =>
                addItem(
                  event,
                  application,
                  applications,
                  'app',
                  (items) => {
                    setApplications(items)
                    setApplication('')
                  }
                )
              }
            >
              <input
                aria-label="Application executable file name"
                type="text"
                value={application}
                disabled={locked}
                placeholder="e.g. game.exe"
                onChange={(event) => setApplication(event.target.value)}
              />
              <button type="submit" className="rules-primary" disabled={locked}>
                Add application
              </button>
            </form>

            <div className="rules-table" role="table" aria-label="Application rules">
              <div className="rules-table-head" role="row">
                <span role="columnheader">Application</span>
                <span role="columnheader">Rule</span>
                <span role="columnheader">Actions</span>
              </div>
              {applications.map((item) => (
                <div className="rules-table-row" role="row" key={item.id}>
                  <span role="cell" data-label="Application">
                    {item.value}
                  </span>
                  <span role="cell" data-label="Rule">
                    <span className="rules-chip">{ruleLabel}</span>
                  </span>
                  <span role="cell" data-label="Actions">
                    <button
                      type="button"
                      className="rules-secondary"
                      disabled={locked}
                      onClick={() =>
                        setApplications((current) =>
                          current.filter((app) => app.id !== item.id)
                        )
                      }
                    >
                      Remove
                    </button>
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rules-card" aria-labelledby="websitesHeading">
            <h2 id="websitesHeading">Websites</h2>
            <p className="rules-hint">
              Website. Enter the address without http://.
            </p>

            <form
              className="rules-add"
              onSubmit={(event) =>
                addItem(
                  event,
                  website,
                  websites,
                  'web',
                  (items) => {
                    setWebsites(items)
                    setWebsite('')
                  }
                )
              }
            >
              <input
                aria-label="Website domain"
                type="text"
                value={website}
                disabled={locked}
                placeholder="e.g. games.example.com"
                onChange={(event) => setWebsite(event.target.value)}
              />
              <button type="submit" className="rules-primary" disabled={locked}>
                Add website
              </button>
            </form>

            <div className="rules-table" role="table" aria-label="Website rules">
              <div className="rules-table-head" role="row">
                <span role="columnheader">Website</span>
                <span role="columnheader">Rule</span>
                <span role="columnheader">Actions</span>
              </div>
              {websites.map((item) => (
                <div className="rules-table-row" role="row" key={item.id}>
                  <span role="cell" data-label="Website">
                    {item.value}
                  </span>
                  <span role="cell" data-label="Rule">
                    <span className="rules-chip">{ruleLabel}</span>
                  </span>
                  <span role="cell" data-label="Actions">
                    <button
                      type="button"
                      className="rules-secondary"
                      disabled={locked}
                      onClick={() =>
                        setWebsites((current) =>
                          current.filter((site) => site.id !== item.id)
                        )
                      }
                    >
                      Remove
                    </button>
                  </span>
                </div>
              ))}
            </div>
          </section>

          {error && <p className="rules-error">{error}</p>}

          <div className="rules-save-row">
            <button
              type="button"
              className="rules-primary"
              disabled={locked}
              onClick={saveRules}
            >
              Save Rules
            </button>
            {saved && (
              <span className="rules-success">
                <CheckCircle2 size={14} />
                {saved}
              </span>
            )}
          </div>
        </div>

        <aside className="rules-side">
          <section className="rules-card rules-how">
            <h2>How rules work</h2>
            <p>
              A running application is a violation when it is on a blocklist, or
              when it is not on an allowlist. The Student Client blocks launching
              a violating application, and checks applications that are already
              running when a session starts or a student signs in.
            </p>
            <p>
              Rules apply to all participating workstations. A detected conflict
              is not proof of misconduct.
            </p>
            <p>
              Website rules apply in Google Chrome, Microsoft Edge, Brave, and
              Mozilla Firefox on the pilot laboratory computers. A website is
              matched by its domain name.
            </p>
            {locked && (
              <p className="rules-locked">
                <Lock size={14} />
                Examination rules are locked after the session starts.
              </p>
            )}
            <p className="rules-note">
              <Info size={14} />
              Proposed behavior: a blocked website shows a Website blocked page,
              and the attempt is recorded.
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}

function ApplicationRules() {
  const { session } = useSession()
  const isExam = session?.type === 'Laboratory Examination'

  return <ApplicationRulesContent key={isExam ? 'exam' : 'activity'} isExam={isExam} />
}

export default ApplicationRules
