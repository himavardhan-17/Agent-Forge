'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function RulesSection() {
  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-brand-dark-heading md:text-3xl">
            Rules & Regulations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="font-semibold">
                Bootcamp Rules
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-2 pl-6 text-foreground/80">
                  <li>Bootcamp registration is individual.</li>
                  <li>
                    Each participant must complete their own registration and
                    payment.
                  </li>
                  <li>Bootcamp fee: ₹399 + applicable taxes.</li>
                  <li>Bootcamp registrations are non-transferable.</li>
                  <li>
                    Payment confirmation is mandatory to attend the Bootcamp.
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="font-semibold">
                Hackathon Rules
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-2 pl-6 text-foreground/80">
                  <li>Hackathon is a team-based event.</li>
                  <li>Team size must be 3 or 4 members only.</li>
                  <li>One member must be designated as the Team Leader.</li>
                  <li>
                    Only the Team Leader should make the payment on behalf of
                    the team.
                  </li>
                  <li>Hackathon fee: ₹615 per person.</li>
                  <li>
                    The full team amount must be paid in a single transaction.
                  </li>
                  <li>
                    Food (Lunch, Dinner, Breakfast) will be provided to
                    registered participants.
                  </li>
                  <li>
                    Teams with incomplete or incorrect payment details may be
                    disqualified.
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="font-semibold">
                Combo (Bootcamp + Hackathon) Rules
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-2 pl-6 text-foreground/80">
                  <li>Combo registration applies to teams only.</li>
                  <li>Team size rules (3–4 members) apply.</li>
                  <li>
                    Payment must be made once by the Team Leader for the entire
                    team.
                  </li>
                  <li>
                    Combo benefits apply only after successful payment
                    confirmation.
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="font-semibold text-destructive">
                Payment Rules (IMPORTANT)
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-2 pl-6 text-foreground/80">
                  <li>
                    Payments must be made only through the official Razorpay
                    link provided.
                  </li>
                  <li>
                    Multiple or duplicate payments will not be refunded.
                  </li>
                  <li>
                    Incorrect payment amount or split payments may lead to
                    registration cancellation.
                  </li>
                  <li>
                    Uploading the correct payment proof (if required) is the
                    participant’s responsibility.
                  </li>
                  <li>
                    The organizers are not responsible for failed payments due
                    to bank or network issues.
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="font-semibold">
                T-Shirt Rules
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-2 pl-6 text-foreground/80">
                  <li>
                    T-shirts will be provided based on the size selected during
                    registration.
                  </li>
                  <li>
                    Size changes after submission are not guaranteed.
                  </li>
                  <li>Availability of sizes is subject to stock.</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger className="font-semibold">
                Final Authority
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-2 pl-6 text-foreground/80">
                  <li>
                    All decisions taken by the event organizers are final.
                  </li>
                  <li>
                    The organizers reserve the right to modify rules, schedule,
                    or participation criteria if required.
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
}
