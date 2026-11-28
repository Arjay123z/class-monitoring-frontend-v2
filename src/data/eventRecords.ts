export type EventType = 'info' | 'warning' | 'error'

export type SessionEvent = {
  id: string
  event: string
  eventType: string
  student: string
  workstation: string
  time: string
  recordedBy: string
  response: string | null
  details: string
  type: EventType
}

export const sessionEvents: SessionEvent[] = [
  {
    id: 'EV-001',
    event: 'Session started',
    eventType: 'Session',
    student: 'None',
    workstation: 'None',
    time: '10:00',
    recordedBy: 'Instructor A',
    response: null,
    details: 'Activity 1 started by Instructor A.',
    type: 'info',
  },
  {
    id: 'EV-002',
    event: 'Student signed in',
    eventType: 'Sign-in',
    student: 'Student C (SAMPLE-0003)',
    workstation: 'PC-03',
    time: '10:01:40',
    recordedBy: 'PC-03',
    response: null,
    details: 'The student account signed in on PC-03.',
    type: 'info',
  },
  {
    id: 'EV-003',
    event: 'Violation detected: game.exe',
    eventType: 'Violation detected',
    student: 'Student C (SAMPLE-0003)',
    workstation: 'PC-03',
    time: '10:42:05',
    recordedBy: 'PC-03',
    response: 'Issue Warning',
    details: 'game.exe is on the blocklist.',
    type: 'warning',
  },
  {
    id: 'EV-004',
    event: 'Workstation unavailable',
    eventType: 'Workstation',
    student: 'Student D (SAMPLE-0004)',
    workstation: 'PC-04',
    time: '10:44:10',
    recordedBy: 'PC-04',
    response: null,
    details: 'Workstation disconnected while the session was running.',
    type: 'error',
  },
]

export type UsageStatus = 'Still signed in' | 'Signed out'

export type UsageRecord = {
  id: string
  workstation: string
  student: string
  status: UsageStatus
  time: string
  details: string
}

export const workstationUsage: UsageRecord[] = [
  {
    id: 'WU-001',
    workstation: 'PC-01',
    student: 'Student A (SAMPLE-0001)',
    status: 'Still signed in',
    time: 'Nov 10, 14:40',
    details: 'Student A is still using this workstation.',
  },
  {
    id: 'WU-002',
    workstation: 'PC-01',
    student: 'Student I (SAMPLE-0009)',
    status: 'Signed out',
    time: 'Nov 10, 13:05',
    details: 'Usage ended when the student signed out.',
  },
  {
    id: 'WU-003',
    workstation: 'PC-01',
    student: 'Student C (SAMPLE-0003)',
    status: 'Signed out',
    time: 'Nov 11, 10:01',
    details: 'Student C signed out at the recorded time.',
  },
]
