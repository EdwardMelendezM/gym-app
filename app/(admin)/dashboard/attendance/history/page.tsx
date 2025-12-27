import {AttendanceHistoryScreen} from "@/features/attendances/components/attendances-history-screen";
import {getClients} from "@/features/clients/actions/get-clients";
import {getAttendances} from "@/features/attendances/actions/get-attendances";

export default async function AttendanceHistoryPage() {
  const [clients, attendances] = await Promise.all([
    getClients(),
    getAttendances()
  ])
  return (
    <AttendanceHistoryScreen clients={clients} attendancesRecord={attendances} />
  )
}
