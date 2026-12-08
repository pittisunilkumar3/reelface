/**
 * Razorpay Checkout for the REELFACE content creation course book (₹149).
 *
 * Only the public Key ID may live in the browser. Orders are created and payments
 * verified on the backend; the two endpoints below do not exist yet.
 */
export const RAZORPAY_BOOK_CONFIG = {
  keyId: '', // public Razorpay Key ID, e.g. 'rzp_live_xxxxxxxxxxxx'
  createOrderEndpoint: '/api/razorpay/create-order',
  verifyPaymentEndpoint: '/api/razorpay/verify-payment',
  productName: 'REELFACE — Learn Content Creation (Course Book)',
  amountInPaise: 14900, // ₹149.00
  currency: 'INR',
};

interface RazorpayPaymentResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string | undefined;
  theme: { color: string };
  handler: (response: RazorpayPaymentResponse) => void;
}

interface RazorpayCheckout {
  open: () => void;
  on: (
    event: 'payment.failed',
    handler: (response: { error?: { description?: string } }) => void,
  ) => void;
}

declare global {
  interface Window {
    // Provided by https://checkout.razorpay.com/v1/checkout.js
    Razorpay?: new (options: RazorpayOptions) => RazorpayCheckout;
  }
}

/** Runs the book checkout, reporting progress through `onStatus` (null hides it). */
export async function initiateRazorpayBookCheckout(
  productId: string,
  onStatus: (message: string | null) => void,
  onBusy: (busy: boolean) => void,
): Promise<void> {
  const Razorpay = window.Razorpay;

  if (!Razorpay || !RAZORPAY_BOOK_CONFIG.keyId) {
    onStatus(
      'Razorpay checkout is ready to be connected. Configure your backend order/verification API endpoints and public Razorpay Key ID to enable live ₹149 payments.',
    );
    return;
  }

  onBusy(true);
  onStatus(null);
  try {
    const orderResponse = await fetch(RAZORPAY_BOOK_CONFIG.createOrderEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId,
        amount: RAZORPAY_BOOK_CONFIG.amountInPaise,
        currency: RAZORPAY_BOOK_CONFIG.currency,
      }),
    });
    if (!orderResponse.ok) {
      throw new Error('Unable to initialize payment order.');
    }
    const orderData: { order_id?: string; amount?: number; currency?: string } =
      await orderResponse.json();

    const rzp = new Razorpay({
      key: RAZORPAY_BOOK_CONFIG.keyId,
      amount: orderData.amount || RAZORPAY_BOOK_CONFIG.amountInPaise,
      currency: orderData.currency || RAZORPAY_BOOK_CONFIG.currency,
      name: 'REELFACE',
      description: RAZORPAY_BOOK_CONFIG.productName,
      order_id: orderData.order_id,
      theme: { color: '#e32636' },
      handler: async (response) => {
        const verifyResponse = await fetch(RAZORPAY_BOOK_CONFIG.verifyPaymentEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }),
        });
        const verification: { verified?: boolean } = await verifyResponse.json();
        onStatus(
          verification.verified
            ? 'Payment verified! Check your email or download link for your course book.'
            : 'Payment verification failed. Please contact support with your payment ID.',
        );
      },
    });

    rzp.on('payment.failed', (failureResponse) => {
      onStatus('Payment was not completed: ' + (failureResponse.error?.description || 'Please try again.'));
    });
    rzp.open();
  } catch {
    onStatus('Could not connect to payment server. Please try again later.');
  } finally {
    onBusy(false);
  }
}
