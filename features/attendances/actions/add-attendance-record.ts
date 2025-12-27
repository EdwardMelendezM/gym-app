"use server";

import {prisma} from "@/lib/prisma";
import {AttendanceStatus} from "@prisma/client"

interface AddAttendanceRecordInput {
  clientId: string
  clientName: string
  enrollmentId: string
  course: string
  date: string,
  status: AttendanceStatus,
  notes: string
}

export const addAttendanceRecord = async (body: AddAttendanceRecordInput): Promise<boolean> => {
  try {
    const {clientId,clientName,date,notes,status,course,enrollmentId} = body;

    const client = await prisma.client.findFirst({
      where: {
        id: clientId,
      }
    })
    if (!client) {
      return false;
    }

    const enrollment = await prisma.enrollment.findFirst({
      where: {
        id: enrollmentId,
      }
    })
    if (!enrollment) {
      return false;
    }

    const dateFormatted = new Date(date);

    const response = await prisma.attendanceRecord.create({
      data: {
        clientName,
        course,
        date: dateFormatted,
        status,
        notes,
        clientId,
        enrollmentId,
      }
    })
    if (!response) {
      return false;
    }
    return true;
  } catch (e) {
    console.error("[ERROR_GET_ATTENDANCES]", e)
    return false;
  }
}
