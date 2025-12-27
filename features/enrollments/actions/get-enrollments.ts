import {prisma} from "@/lib/prisma";
import {Enrollment} from "@prisma/client"

export const getEnrollments = async (): Promise<Enrollment[]> => {
  try {
    const enrollments = await prisma.enrollment.findMany({
      orderBy: {
        createdAt: "desc",
      },
    })
    if (enrollments === undefined) {
      return []
    }
    return enrollments;
  } catch (e) {
    console.error("[ERROR_GET_ENROLLMENTS]", e)
    return []
  }
}
