"use client"

import {useState} from "react"
import Link from "next/link"
import {Enrollment} from "@prisma/client";

interface PaymentScreenProps {
  enrollments: Enrollment[]
}

export function PaymentsScreen({enrollments}: PaymentScreenProps) {
  const [selectedEnrollment, setSelectedEnrollment] = useState<string | null>(null)
  const [paymentAmount, setPaymentAmount] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const loading = false;

  const handlePaymentSubmit = (enrollmentId: string) => {
    setError("")
    setSuccess("")

    if (!paymentAmount || Number.parseFloat(paymentAmount) <= 0) {
      setError("Please enter a valid payment amount")
      return
    }

    // try {
    //   const updated = recordPayment(enrollmentId, Number.parseFloat(paymentAmount))
    //   if (updated) {
    //     setEnrollments(getPendingPayments())
    //     setPaymentAmount("")
    //     setSelectedEnrollment(null)
    //     setSuccess("Payment recorded successfully")
    //   }
    // } catch (err) {
    //   setError(err instanceof Error ? err.message : "Failed to record payment")
    // }
  }

  const getPaymentStatus = (enrollment: Enrollment) => {
    if (enrollment.paymentStatus === "PAID") {
      return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Paid</span>
    } else if (enrollment.paymentStatus === "PARTIAL") {
      return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Partial</span>
    }
    return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">Pending</span>
  }

  const getRemainingBalance = (enrollment: Enrollment) => {
    return Math.max(0, enrollment.amount - enrollment.amountPaid)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Payment Management</h1>
          <p className="text-muted-foreground mt-2">Track and record enrollment payments</p>
        </div>

        {success && <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg">{success}</div>}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        ) : enrollments.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <p className="text-muted-foreground mb-4">All enrollments are paid up</p>
            <Link href="/(admin)/dashboard/enrollments/new" className="text-primary font-medium hover:underline">
              Create a new enrollment
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {enrollments.map((enrollment) => (
              <div key={enrollment.id} className="bg-card border border-border rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{enrollment.clientName}</h3>
                    <p className="text-muted-foreground text-sm">{enrollment.course}</p>
                  </div>
                  {getPaymentStatus(enrollment)}
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="text-xl font-semibold text-foreground">${enrollment.amount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Amount Paid</p>
                    <p className="text-xl font-semibold text-green-600">${enrollment.amountPaid.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Balance</p>
                    <p className="text-xl font-semibold text-red-600">
                      ${getRemainingBalance(enrollment).toFixed(2)}
                    </p>
                  </div>
                </div>

                {enrollment.paymentStatus !== "PAID" && (
                  <div className="border-t border-border pt-4">
                    {selectedEnrollment === enrollment.id ? (
                      <div className="space-y-3">
                        <input
                          type="number"
                          value={paymentAmount}
                          onChange={(e) => setPaymentAmount(e.target.value)}
                          placeholder={`Enter amount (Max: $${getRemainingBalance(enrollment).toFixed(2)})`}
                          step="0.01"
                          min="0"
                          max={getRemainingBalance(enrollment)}
                          className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        {error && <p className="text-sm text-destructive">{error}</p>}
                        <div className="flex gap-2">
                          <button
                            onClick={() => handlePaymentSubmit(enrollment.id)}
                            className="flex-1 py-2 px-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
                          >
                            Record Payment
                          </button>
                          <button
                            onClick={() => {
                              setSelectedEnrollment(null)
                              setPaymentAmount("")
                              setError("")
                            }}
                            className="flex-1 py-2 px-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:opacity-80 transition-opacity"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setSelectedEnrollment(enrollment.id)}
                        className="w-full py-2 px-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
                      >
                        Record Payment
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
