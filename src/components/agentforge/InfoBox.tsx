export function InfoBox() {
  return (
    <section
      className="rounded-r-lg border-l-4 border-primary bg-accent p-6"
      role="alert"
    >
      <h3 className="mb-2 text-lg font-semibold text-brand-dark-heading">
        Important Information
      </h3>
      <div className="space-y-2 text-sm text-foreground/80">
        <p>
          <strong>Payment Policy:</strong> All payments are processed through our
          secure platform partner, Vencorpia. For team events (Hackathon/Combo),
          it is mandatory for the Team Leader to complete the full payment for
          all members in a single transaction.
        </p>
        <p>
          <strong>Refund Policy:</strong> Registration fees are strictly
          non-refundable under any circumstances. Please ensure your
          availability before completing the registration.
        </p>
      </div>
    </section>
  );
}
