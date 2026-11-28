export type SubmissionStatus = 'submitted' | 'not-submitted'

export type Submission = {
  id: string
  student: string
  studentId: string
  status: SubmissionStatus
  file: string | null
  time: string | null
}

export const submissions: Submission[] = [
  {
    id: 'SUB-001',
    student: 'Student A',
    studentId: 'SAMPLE-0001',
    status: 'submitted',
    file: 'output_a.docx',
    time: '11:00',
  },
  {
    id: 'SUB-002',
    student: 'Student B',
    studentId: 'SAMPLE-0002',
    status: 'not-submitted',
    file: null,
    time: null,
  },
  {
    id: 'SUB-003',
    student: 'Student C',
    studentId: 'SAMPLE-0003',
    status: 'submitted',
    file: 'output_c.docx',
    time: '11:02',
  },
  {
    id: 'SUB-004',
    student: 'Student D',
    studentId: 'SAMPLE-0004',
    status: 'not-submitted',
    file: null,
    time: null,
  },
  {
    id: 'SUB-005',
    student: 'Student E',
    studentId: 'SAMPLE-0005',
    status: 'not-submitted',
    file: null,
    time: null,
  },
]

export function getSubmittedCount(items: Submission[]): number {
  return items.filter((item) => item.status === 'submitted').length
}

export function getNotSubmittedCount(items: Submission[]): number {
  return items.filter((item) => item.status === 'not-submitted').length
}
