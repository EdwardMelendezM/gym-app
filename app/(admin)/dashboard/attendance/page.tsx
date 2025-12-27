import {getEnrollments} from "@/features/enrollments/actions/get-enrollments";
import {getClients} from "@/features/clients/actions/get-clients";
import AttendanceScreen from "@/features/attendances/components/attendances-screen";

export default async function AttendancePage() {
  const [enrollments, clients] = await Promise.all([
    getEnrollments(),
    getClients()
  ]);

  return (
    <AttendanceScreen
      enrollments={enrollments}
      clients={clients} />
  )
}
