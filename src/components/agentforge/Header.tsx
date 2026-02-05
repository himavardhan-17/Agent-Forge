import { AgentforgeLogo, VardhamanLogo, VencorpiaLogo } from './logos';

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-4">
            <VardhamanLogo className="h-20 w-auto" />
            <AgentforgeLogo className="h-16 w-auto" />
          </div>
          <div className="flex flex-col items-center md:items-end">
            <VencorpiaLogo className="h-20 w-auto" />
            <p className="mt-1 text-[10px] text-muted-foreground">
              Registration Platform by Vencorpia
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
