import { cn } from '@/utils/cn';

interface PaymentStepsProps {
  currentStep: 1 | 2 | 3;
}

const steps = [
  { number: 1, label: 'Detajet' },
  { number: 2, label: 'Pagesa' },
  { number: 3, label: 'Konfirmimi' },
];

export const PaymentSteps = ({ currentStep }: PaymentStepsProps) => {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300',
                currentStep >= step.number
                  ? 'bg-[var(--color-gold)] text-white'
                  : 'bg-gray-200 text-gray-500'
              )}
            >
              {currentStep > step.number ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                step.number
              )}
            </div>
            <span
              className={cn(
                'text-xs mt-2 font-medium',
                currentStep >= step.number ? 'text-[var(--color-navy)]' : 'text-gray-500'
              )}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                'w-16 h-0.5 mx-2 transition-all duration-300',
                currentStep > step.number ? 'bg-[var(--color-gold)]' : 'bg-gray-200'
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
};
