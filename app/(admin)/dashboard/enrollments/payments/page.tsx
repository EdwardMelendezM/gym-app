
import {PaymentsScreen} from "@/features/payments/components/payment-screen";
import {getEnrollments} from "@/features/enrollments/actions/get-enrollments";

export default async function PaymentsPage() {
  const enrollments = await getEnrollments();
  return (
    <PaymentsScreen enrollments={enrollments} />
  )
}
