import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';

export default function RegistrationSuccessPage({
  searchParams,
}: {
  searchParams: {
    name?: string;
    teamName?: string;
    event?: string;
    member?: string | string[];
  };
}) {
  const { name, teamName, event, member } = searchParams;
  const memberList = member ? (Array.isArray(member) ? member : [member]) : [];

  if (!name && !teamName) {
    redirect('/');
  }

  const eventName =
    event === 'bootcamp'
      ? 'Bootcamp'
      : event === 'hackathon'
      ? 'Hackathon'
      : event === 'combo'
      ? 'Combo (Bootcamp + Hackathon)'
      : 'Agentforge 2026';

  return (
    <>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="video-background-success"
      >
        <source
          src="https://firebasestorage.googleapis.com/v0/b/agentforge-af647.firebasestorage.app/o/Logos%2F5311420-hd_1920_1080_25fps.mp4?alt=media&token=3be9a539-e17e-4772-b3e2-15597709c7ed"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div className="flex min-h-screen flex-col items-center justify-center bg-background/15 p-4 backdrop-blur-sm">
        <Card className="w-full max-w-md relative overflow-hidden">
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            <Image
              src="https://firebasestorage.googleapis.com/v0/b/agentforge-af647.firebasestorage.app/o/Logos%2Flogo.png?alt=media&token=9bf80b80-ba37-457b-99e5-b524bba24922"
              alt="Vencorpia Logo Background"
              width={250}
              height={250}
              className="opacity-15 pointer-events-none"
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
              <CardContent className="space-y-6 text-center">
              
              <div className="space-y-4">
                {name && (
                  <p className="text-lg">
                    Welcome, <span className="font-bold text-primary">{name}</span>!
                  </p>
                )}
                {teamName && (
                  <p className="text-lg">
                    Team <span className="font-bold text-primary">{teamName}</span> is registered!
                  </p>
                )}

                {memberList.length > 0 && (
                  <div className="text-left space-y-2 rounded-lg border border-primary/20 bg-accent/50 p-4">
                    <p className="font-semibold text-brand-dark-heading">Congratulations to the team:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {memberList.map((m, index) => (
                        <li key={index}>
                          {m}
                          {index === 0 && (
                            <span className="ml-1 text-xs font-bold text-primary">
                              (Lead)
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="pt-2 text-muted-foreground">
                  You have successfully registered for the <span className="font-semibold">{eventName}</span>.
                </p>
              </div>
              
              <p className="text-muted-foreground">
                  We will verify your payment and send a confirmation email shortly. Please keep an eye on your inbox (and spam folder, just in case).
              </p>
              
              <div className="pt-2">
                  <Button asChild size="lg" className="w-full">
                  <Link href="/">Register Another Team/Participant</Link>
                  </Button>
              </div>
              </CardContent>
              <CardFooter className="flex-col items-center justify-center gap-2 pt-4">
              <Image
                  src="https://firebasestorage.googleapis.com/v0/b/agentforge-af647.firebasestorage.app/o/Logos%2Flogo.png?alt=media&token=9bf80b80-ba37-457b-99e5-b524bba24922"
                  alt="Vencorpia Logo"
                  width={100}
                  height={100}
                  className="w-auto"
                  priority
              />

              <p className="text-xs text-muted-foreground">
                  Registration platform by <span className="font-bold text-primary">Vencorpia</span>
              </p>
              </CardFooter>
          </div>
        </Card>
      </div>
    </>
  );
}
