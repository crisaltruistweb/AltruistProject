import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import StripeCheckoutWrapper from './StripeCheckoutWrapper';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  tierName: string;
  price: string;
}

export default function PaymentModal({ isOpen, onClose, tierName, price }: PaymentModalProps) {
  const [isSuccess, setIsSuccess] = useState(false);

  // Simple parser to extract numerical amount from string like "From €499"
  const amount = parseInt(price.replace(/[^0-9]/g, ''), 10) * 100 || 49900;

  const handleSuccess = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={!isSuccess ? onClose : undefined}
           className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
        >
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 flex flex-col items-center justify-center text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
                className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6"
              >
                <CheckCircle2 className="w-12 h-12 text-emerald-500" />
              </motion.div>
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold text-white mb-2"
              >
                Payment Successful!
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-slate-400"
              >
                Thank you for your order. We'll be in touch shortly.
              </motion.p>
            </motion.div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div>
                  <h3 className="text-xl font-bold text-white">Complete Payment</h3>
                  <p className="text-sm text-slate-400">{tierName} Package - {price}</p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto custom-scrollbar">
                <StripeCheckoutWrapper 
                  amount={amount} 
                  tierName={tierName} 
                  price={price} 
                  onClose={onClose} 
                  onSuccess={handleSuccess} 
                />
              </div>
              
              <div className="p-4 bg-slate-950/50 border-t border-white/5 flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Payments are secure and encrypted via Stripe
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
