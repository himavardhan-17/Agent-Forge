import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function RegistrationSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background/60 p-4 backdrop-blur-sm">
      <Card className="w-full max-w-md relative overflow-hidden">
        <div className="absolute inset-0 z-0 flex items-center justify-center">
          <Image
            src="https://firebasestorage.googleapis.com/v0/b/agentforge-af647.firebasestorage.app/o/Logos%2Flogo.png?alt=media&token=9bf80b80-ba37-457b-99e5-b524bba24922"
            alt="Vencorpia Logo Background"
            width={250}
            height={250}
            className="opacity-5 pointer-events-none"
          />
        </div>
        <div className="relative z-10">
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
        </div>
      </Card>
    </div>
  );
}
