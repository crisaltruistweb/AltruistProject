import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

// Get public key from environment
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

function CheckoutForm({ amount, tierName, price, onClose, onSuccess }: any) {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      setErrorMessage(error.message || 'An unexpected error occurred.');
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      try {
        // Log to Firebase
        const requestId = crypto.randomUUID();
        const { serverTimestamp } = await import('firebase/firestore');
        await setDoc(doc(db, 'paymentRequests', requestId), {
          tierName,
          price,
          method: 'stripe',
          status: 'completed',
          createdAt: serverTimestamp(),
          paymentIntentId: paymentIntent.id
        });
      } catch (err) {
        console.error('Firebase error:', err);
      }
      onSuccess();
    } else {
      setErrorMessage('Payment requires further action or did not succeed.');
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement options={{ 
        layout: 'tabs',
        // Optional styling to match the site's dark mode
      }} />
      
      {errorMessage && (
        <div className="text-red-400 text-sm mt-2">{errorMessage}</div>
      )}
      
      <button 
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full py-4 mt-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-600/50 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
      >
        {isProcessing ? 'Processing Payment...' : `Pay ${price}`}
      </button>
    </form>
  );
}

export default function StripeCheckoutWrapper({ amount, tierName, price, onClose, onSuccess }: any) {
  const [clientSecret, setClientSecret] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Create PaymentIntent as soon as the modal opens
    fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Please configure Stripe keys in your environment variables.');
        }
        return res.json();
      })
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setClientSecret(data.clientSecret);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, [amount]);

  if (error) {
    return (
      <div className="text-center p-6 text-slate-300">
        <p className="mb-4 text-red-400">{error}</p>
        <p className="text-sm">
          Please add <code>STRIPE_SECRET_KEY</code> and <code>VITE_STRIPE_PUBLISHABLE_KEY</code> to your environment variables to enable payments.
        </p>
      </div>
    );
  }

  if (!clientSecret) {
    return <div className="text-center p-6 text-slate-400">Loading payment methods...</div>;
  }

  return (
    <Elements stripe={stripePromise} options={{ 
      clientSecret, 
      appearance: { 
        theme: 'night',
        variables: {
          colorPrimary: '#4f46e5', // indigo-600
          fontFamily: 'Inter, system-ui, sans-serif',
        }
      } 
    }}>
      <CheckoutForm amount={amount} tierName={tierName} price={price} onClose={onClose} onSuccess={onSuccess} />
    </Elements>
  );
}
