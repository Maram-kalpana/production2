import { formatCurrency, formatDate, displayValue } from '../../utils/helpers'

const PAYMENT_LABELS = {
  ADVANCE: 'Advance',
  RENT: 'Rent',
  PARTIAL_RENT: 'Partial Rent',
  SECURITY: 'Security',
  OTHER: 'Other',
}

const paymentLabel = (category) => PAYMENT_LABELS[category] || 'Payment'

const PaymentHistoryContent = ({ tenant }) => {
  if (!tenant) return null

  const timeline = tenant.paymentTimeline?.length
    ? tenant.paymentTimeline
    : (tenant.paymentHistory || []).flatMap((record) =>
      (record.payments || []).map((p) => ({
        ...p,
        month: record.month,
      })),
    )

  const history = timeline.filter((p) => Number(p.amount) > 0)

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {[
          ['Room', tenant.roomNumber],
          ['Monthly Rent', formatCurrency(tenant.monthlyRent)],
          ['Due Day', `${tenant.dueDay}${tenant.dueDay === 1 ? 'st' : 'th'} of month`],
          ['Last Paid', displayValue(tenant.lastPaidMonth)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg bg-slate-50 px-2.5 py-2 border border-slate-100">
            <p className="text-[10px] text-slate-500">{label}</p>
            <p className="text-sm font-semibold text-slate-900 mt-0.5">{value}</p>
          </div>
        ))}
      </div>

      {history.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-4">No payment history yet</p>
      ) : (
        history.map((payment) => (
          <div key={payment.id || `${payment.paymentDate}-${payment.amount}`} className="rounded-lg border border-slate-200 p-2.5">
            <p className="text-sm font-semibold text-slate-900">
              {paymentLabel(payment.paymentCategory)} {formatCurrency(payment.amount)}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">{payment.paymentMode || '—'}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              {payment.paymentDate ? formatDate(payment.paymentDate) : ''}
            </p>
          </div>
        ))
      )}
    </div>
  )
}

export default PaymentHistoryContent
