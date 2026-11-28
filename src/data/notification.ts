export type NotificationStatus =
  | 'pending'
  | 'dismissed'
  | 'warned'
  | 'requested'
  | 'closed'
  | 'not-closed'
  | 'unsupported'

export type NotificationResponse =
  | 'Dismiss notification'
  | 'Issue warning'
  | 'Request application closure'

export type NotificationItem = {
  id: string
  kind: 'rule-conflict'
  title: string
  detail: string
  workstation: string
  studentName: string
  studentId: string
  application: string
  rule: string
  ruleMode: 'Blocklist' | 'Allowlist'
  time: string
  status: NotificationStatus
  response?: NotificationResponse
  note?: string
}

export const initialNotifications: NotificationItem[] = [
  {
    id: 'NTF-001',
    kind: 'rule-conflict',
    title: 'Application Rule Conflict Detected',
    detail: 'PC-03, Student C, game.exe (sample), 10:42',
    workstation: 'PC-03',
    studentName: 'Student C',
    studentId: 'SAMPLE-0003',
    application: 'game.exe (sample)',
    rule: 'Blocklist: game.exe (sample)',
    ruleMode: 'Blocklist',
    time: '10:42',
    status: 'pending',
  },
  {
    id: 'NTF-002',
    kind: 'rule-conflict',
    title: 'Application Rule Conflict Detected',
    detail: 'PC-05, Student E, chat-app.exe (sample), 10:35',
    workstation: 'PC-05',
    studentName: 'Student E',
    studentId: 'SAMPLE-0005',
    application: 'chat-app.exe (sample)',
    rule: 'Blocklist: chat-app.exe (sample)',
    ruleMode: 'Blocklist',
    time: '10:35',
    status: 'requested',
    response: 'Request application closure',
    note: 'Waiting for the result from PC-05. "Closed" appears only after the workstation reports it.',
  },
  {
    id: 'NTF-003',
    kind: 'rule-conflict',
    title: 'Application Rule Conflict Detected',
    detail: 'PC-08, Student H, minecraft.exe (sample), 10:18',
    workstation: 'PC-08',
    studentName: 'Student H',
    studentId: 'SAMPLE-0008',
    application: 'minecraft.exe (sample)',
    rule: 'Blocklist: minecraft.exe (sample)',
    ruleMode: 'Blocklist',
    time: '10:18',
    status: 'closed',
    response: 'Request application closure',
    note: 'PC-08 reported that the application closed.',
  },
  {
    id: 'NTF-004',
    kind: 'rule-conflict',
    title: 'Application Rule Conflict Detected',
    detail: 'PC-07, Student G, steam.exe (sample), 10:02',
    workstation: 'PC-07',
    studentName: 'Student G',
    studentId: 'SAMPLE-0007',
    application: 'steam.exe (sample)',
    rule: 'Blocklist: steam.exe (sample)',
    ruleMode: 'Blocklist',
    time: '10:02',
    status: 'not-closed',
    response: 'Request application closure',
    note: 'PC-07 reported that the application is still running.',
  },
  {
    id: 'NTF-005',
    kind: 'rule-conflict',
    title: 'Application Rule Conflict Detected',
    detail: 'PC-02, Student B, launcher.exe (sample), 09:50',
    workstation: 'PC-02',
    studentName: 'Student B',
    studentId: 'SAMPLE-0002',
    application: 'launcher.exe (sample)',
    rule: 'Blocklist: launcher.exe (sample)',
    ruleMode: 'Blocklist',
    time: '09:50',
    status: 'unsupported',
    response: 'Request application closure',
    note: 'This workstation does not support application closure requests.',
  },
]

const statusLabels: Record<NotificationStatus, string> = {
  pending: 'Pending',
  dismissed: 'Responded',
  warned: 'Responded',
  requested: 'Requested',
  closed: 'Closed',
  'not-closed': 'Not closed',
  unsupported: 'Unsupported',
}

export function getStatusLabel(status: NotificationStatus): string {
  return statusLabels[status]
}

export function getResponseLabel(response?: NotificationResponse): string {
  return response ?? 'No response yet'
}
