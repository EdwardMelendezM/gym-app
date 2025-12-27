import {prisma} from "@/lib/prisma";
import {AttendanceRecord} from "@prisma/client"

export const getAttendances = async (): Promise<AttendanceRecord[]> => {
  try {
    const attendances = await prisma.attendanceRecord.findMany({
      orderBy: {
        createdAt: "desc",
      },
    })
    if (attendances === undefined) {
      return []
    }
    return attendances;
  } catch (e) {
    console.error("[ERROR_GET_ATTENDANCES]", e)
    return []
  }
}
