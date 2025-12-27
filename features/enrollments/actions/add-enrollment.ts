"use server"

import {prisma} from "@/lib/prisma";
import {EnrollmentStatus, PaymentStatus} from "@prisma/client"

interface AddEnrollmentInput {
  clientId: string;
  course: string;
  startDate: string;
  endDate: string;
  status: EnrollmentStatus;
  amount: number;
  paymentStatus: PaymentStatus;
  amountPaid: number;
}

export const addEnrollment = async (body: AddEnrollmentInput): Promise<boolean> => {
  try {
    const {amountPaid, amount, paymentStatus, status, course, endDate, startDate, clientId} = body;

    const client = await prisma.client.findUnique({
      where: {id: clientId}
    });
    if (!client) {
      return false;
    }

    const startDateFormatted = new Date(startDate);
    const endDateFormatted = new Date(endDate);
    const newEnrollment = await prisma.enrollment.create({
      data: {
        clientId: clientId,
        clientName: client.name,
        course,
        startDate: startDateFormatted,
        endDate: endDateFormatted,
        status,
        amount,
        amountPaid,
        paymentStatus,
      }
    })
    if (!newEnrollment) {
      return false;
    }
    return true;
  } catch (e) {
    console.error("[ERROR_GET_ENROLLMENTS]", e)
    return false;
  }
}
