import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone } from 'lucide-react';

const contacts = [
  { name: 'Pratham Lahoti', phone: '8688289059' },
  { name: 'Niccunj Bajaj', phone: '7075172864' },
];

export function SupportSection() {
  return (
    <section>
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-center text-xl text-brand-dark-heading">
            Need Help?
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-muted-foreground">
            For any payment or registration related queries, please feel free to
            reach out to us:
          </p>
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            {contacts.map((contact) => (
              <div key={contact.name} className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-3">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{contact.name}</p>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
