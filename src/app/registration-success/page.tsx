import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function RegistrationSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background/60 p-4 backdrop-blur-sm">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center text-center">
          <CheckCircle className="h-16 w-16 text-green-500" />
          <CardTitle className="text-3xl font-bold text-brand-dark-heading">
            Registration Submitted!
          </CardTitle>
          <CardDescription className="text-base">
            Your registration has been received.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-muted-foreground">
            We will verify your payment and send a confirmation email shortly. Please keep an eye on your inbox (and spam folder, just in case).
          </p>
          <p className="text-sm font-semibold">
            Thank you for registering for Agentforge 2026!
          </p>
          <div className="pt-4">
            <Button asChild size="lg" className="w-full">
              <Link href="/">Register Another Team/Participant</Link>
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-xs text-muted-foreground">
            Registration platform by <span className="font-bold text-primary">Vencorpia</span>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
