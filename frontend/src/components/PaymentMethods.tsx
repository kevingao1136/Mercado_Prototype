import type { PaymentMethods as PaymentMethodsType } from '../types/item'

interface Props {
  methods: PaymentMethodsType
}

export default function PaymentMethods({ methods }: Props) {
  return (
    <div>
      <h3 className="font-medium text-gray-900 mb-4">Payment methods</h3>

      {/* Installment promo banner */}
      <div className="bg-blue-100 rounded-md p-3 mb-4 text-center">
        <p className="text-sm text-blue-700 font-medium">
          <span className="mr-1">💳</span>
          Pay in up to 12 interest-free installments!
        </p>
      </div>

      {/* Credit cards */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-900 mb-1">Credit cards</p>
        <p className="text-xs text-gray-500 mb-2">Interest-free installments with select banks!</p>
        <div className="flex gap-3 items-center">
          {methods.credit_cards.map((card) => (
            <CardLogo key={card} name={card} />
          ))}
        </div>
      </div>

      {/* Debit cards */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-900 mb-2">Debit cards</p>
        <div className="flex gap-3 items-center">
          {methods.debit_cards.map((card) => (
            <CardLogo key={card} name={card} />
          ))}
        </div>
      </div>

      {/* Cash */}
      <div className="mb-3">
        <p className="text-sm font-medium text-gray-900 mb-2">Cash</p>
        <div className="flex gap-3 items-center">
          {methods.cash.map((method) => (
            <CardLogo key={method} name={method} />
          ))}
        </div>
      </div>

      <p className="text-sm text-blue-500 cursor-pointer hover:text-blue-600">
        See other payment methods
      </p>
    </div>
  )
}

function CardLogo({ name }: { name: string }) {
  const logos: Record<string, React.ReactNode> = {
    visa: (
      <div className="w-11 h-7 bg-white border border-gray-200 rounded flex items-center justify-center" title="Visa">
        <span className="text-[11px] font-bold italic text-blue-800 tracking-tight">VISA</span>
      </div>
    ),
    mastercard: (
      <div className="w-11 h-7 bg-white border border-gray-200 rounded flex items-center justify-center" title="Mastercard">
        <div className="flex -space-x-1.5">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 opacity-80" />
          <div className="w-3.5 h-3.5 rounded-full bg-yellow-400 opacity-80" />
        </div>
      </div>
    ),
    amex: (
      <div className="w-11 h-7 bg-blue-600 rounded flex items-center justify-center" title="American Express">
        <span className="text-[8px] font-bold text-white tracking-tight leading-none">AMEX</span>
      </div>
    ),
    oca: (
      <div className="w-11 h-7 bg-blue-900 rounded flex items-center justify-center" title="OCA">
        <span className="text-[9px] font-bold text-white">OCA</span>
      </div>
    ),
    visa_debit: (
      <div className="w-11 h-7 bg-white border border-gray-200 rounded flex items-center justify-center" title="Visa Debit">
        <span className="text-[11px] font-bold italic text-blue-800 tracking-tight">VISA</span>
      </div>
    ),
    mastercard_debit: (
      <div className="w-11 h-7 bg-white border border-gray-200 rounded flex items-center justify-center" title="Mastercard Debit">
        <div className="flex -space-x-1.5">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 opacity-80" />
          <div className="w-3.5 h-3.5 rounded-full bg-yellow-400 opacity-80" />
        </div>
      </div>
    ),
    abitab: (
      <div className="w-11 h-7 bg-yellow-400 rounded flex items-center justify-center" title="Abitab">
        <span className="text-[7px] font-bold text-gray-900 leading-none">Abitab</span>
      </div>
    ),
    redpagos: (
      <div className="w-11 h-7 bg-green-700 rounded flex items-center justify-center" title="RedPagos">
        <span className="text-[6px] font-bold text-white leading-none">RedPagos</span>
      </div>
    ),
  }
  return (logos[name] ?? (
    <div className="w-11 h-7 bg-gray-100 border border-gray-200 rounded flex items-center justify-center">
      <span className="text-[7px] text-gray-600">{name}</span>
    </div>
  )) as JSX.Element
}
