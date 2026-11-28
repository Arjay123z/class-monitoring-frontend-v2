export type DeliveryStatus = 'Delivered' | 'Failed' | 'Pending'

export type DeliveryRecord = {
  workstation: string
  student: string
  status: DeliveryStatus
  time: string
}

export const deliveryRecords: DeliveryRecord[] = [
  { workstation: 'PC-01', student: 'Student A', status: 'Delivered', time: '10:42' },
  { workstation: 'PC-02', student: 'Student B', status: 'Delivered', time: '10:42' },
  { workstation: 'PC-03', student: 'Student C', status: 'Failed', time: '10:43' },
  { workstation: 'PC-04', student: 'Student D', status: 'Pending', time: '10:43' },
  { workstation: 'PC-05', student: 'Student E', status: 'Delivered', time: '10:44' },
]
