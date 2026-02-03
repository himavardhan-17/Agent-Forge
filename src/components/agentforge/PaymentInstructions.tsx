'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';

export function PaymentInstructions() {
  return (
    <Card className="border-primary border-dashed">
      <CardHeader>
        <CardTitle className="text-brand-dark-heading">
          Registration Process
        </CardTitle>
        <CardDescription>
          Please follow these steps to complete your registration.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className='space-y-2'>
          <h3 className="font-semibold text-lg">Step 1: Make Payment</h3>
          <p className="text-muted-foreground text-sm">
            Click the button below to go to our secure Razorpay payment page.
            Complete the payment for the event you wish to attend. For team events, the team lead must make a single combined payment for all members.
          </p>
          <a
            href="https://pages.razorpay.com/pl_S9g5oXDQNPdTKq/view"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block"
          >
            <Button>
              Go to Payment Page <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
        <div className='space-y-2'>
          <h3 className="font-semibold text-lg">Step 2: Complete Registration</h3>
          <p className="text-muted-foreground text-sm">
            After successful payment, you will receive a <strong>Transaction ID</strong>. Come back to this page, fill in all your details below, and provide the Transaction ID and a screenshot of your payment to finalize your registration.
          </p>
        </div>
        <div className="rounded-lg bg-accent/50 p-4 text-sm">
            <p className="font-bold text-primary">
                Important: Your registration is only complete after you submit this form with a valid Transaction ID. Filling details without payment will not be considered.
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
