const Terms = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-display mb-4">
            Terms of Service
          </h1>
          <p className="text-muted-foreground">Last Updated: March 2026</p>
        </div>

        {/* Content */}
        <div className="space-y-10 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using Mumba Festival, you agree to comply with and
              be bound by these Terms of Service. If you do not agree with these
              terms, please do not use our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              2. User Accounts
            </h2>
            <p>
              You are responsible for maintaining the confidentiality of your
              account information and for all activities that occur under your
              account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              3. Film Submissions
            </h2>
            <p>
              By submitting films through Mumba Festival, you confirm that you
              own the rights or have proper authorization to submit the content.
              We are not responsible for copyright violations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              4. Payments and Membership
            </h2>
            <p>
              Gold Membership payments are non-refundable unless otherwise
              stated. We reserve the right to modify pricing or membership
              benefits at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              5. Prohibited Activities
            </h2>
            <p>
              Users may not upload harmful, illegal, or inappropriate content.
              Any violation may result in account suspension or termination.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              6. Limitation of Liability
            </h2>
            <p>
              Mumba Festival is not liable for any direct, indirect, or
              incidental damages resulting from the use of our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              7. Changes to Terms
            </h2>
            <p>
              We reserve the right to update these Terms at any time. Continued
              use of the platform constitutes acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              8. Contact Information
            </h2>
            <p>
              For any questions regarding these Terms, please contact us at
              support@mumbafestival.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
