import { SalesforceLogo, VardhamanLogo, VencorpiaLogo } from './logos';

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <VardhamanLogo className="h-16 w-auto" />
            <p className="mt-2 text-sm font-semibold text-brand-dark-heading">
              Vardhaman College of Engineering
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <div className="flex items-center gap-4">
              <SalesforceLogo className="h-12 w-auto" />
              <VencorpiaLogo className="h-8 w-auto" />
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground">
              Powered by Salesforce Agentforce Club • Registration Platform by
              Vencorporpia
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
