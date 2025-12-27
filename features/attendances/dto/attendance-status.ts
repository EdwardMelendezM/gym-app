import {AttendanceStatus} from "@prisma/client"

export function formatAttendanceStatus(status: AttendanceStatus): string {
  switch (status) {
    case AttendanceStatus.PRESENT:
      return "Presente"
    case AttendanceStatus.ABSENT:
      return "Ausente"
    case AttendanceStatus.LATE:
      return "Tardanza"
    default:
      return status
  }
}
