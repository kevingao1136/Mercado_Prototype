import type { Specs as SpecsType } from '../types/item'

interface Props {
  specs: SpecsType
}

export default function ProductSpecs({ specs }: Props) {
  // Discrete screen size categories based on modern phone ranges
  const screenNum = parseFloat(specs.screen_size)
  const screenLevel = screenNum < 6.0 ? 0 : screenNum < 6.3 ? 1 : screenNum < 6.5 ? 2 : screenNum < 6.7 ? 3 : 4

  return (
    <div>
      <h3 className="text-xl font-normal text-gray-900 mb-6">Product specifications</h3>

      {/* Screen size with visual bar */}
      <div className="mb-6">
        <div className="flex items-start gap-3 mb-2">
          <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <div>
            <p className="text-sm text-gray-900">Screen size: <span className="font-medium">{specs.screen_size}</span></p>
            <p className="text-xs text-gray-400">(161 cm x 77.4 cm x 8.2 mm)</p>
          </div>
        </div>
        <div className="ml-8">
          <div className="flex gap-1 w-48">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-sm ${i === screenLevel ? 'bg-blue-500' : 'bg-gray-200'}`}
              />
            ))}
          </div>
          <div className="flex justify-between w-48 mt-1">
            <span className="text-xs text-gray-400">SMALL</span>
            <span className="text-xs text-gray-400">LARGE</span>
          </div>
        </div>
      </div>

      {/* Spec rows */}
      <div className="space-y-4">
        <SpecRow
          icon={
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          }
          label="Internal storage"
          value={specs.storage}
        />
        <div className="grid grid-cols-2 gap-4">
          <SpecRow
            icon={
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
            label="Main rear camera"
            value={specs.main_camera}
          />
          <SpecRow
            icon={
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
            label="Main front camera"
            value={specs.front_camera}
          />
        </div>
        <SpecRow
          icon={
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
            </svg>
          }
          label="Unlock"
          value={specs.unlock}
        />
        <SpecRow
          icon={
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0" />
            </svg>
          }
          label="Con NFC"
          value={specs.nfc ? 'Yes' : 'No'}
        />
      </div>

      <p className="text-sm text-blue-500 cursor-pointer hover:text-blue-600 mt-4">
        View all specifications ↓
      </p>
    </div>
  )
}

function SpecRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      {icon}
      <p className="text-sm text-gray-700">
        {label}: <span className="font-medium text-gray-900">{value}</span>
      </p>
    </div>
  )
}
