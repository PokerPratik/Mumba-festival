const Privacy = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-display mb-4">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground">Last Updated: March 2026</p>
        </div>

        {/* Content */}
        <div className="space-y-10 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              1. Information We Collect
            </h2>
            <p>
              We collect personal information such as your name, email address,
              account details, and film submission data when you use the Mumba
              Festival platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              2. How We Use Your Information
            </h2>
            <p>
              Your information is used to provide our services, process
              submissions, manage memberships, improve our platform, and
              communicate important updates.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              3. Data Sharing
            </h2>
            <p>
              We do not sell your personal information. We may share your data
              with festival organizers only when necessary for film submissions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              4. Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information from unauthorized access,
              alteration, or disclosure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              5. Cookies
            </h2>
            <p>
              We use cookies and similar technologies to enhance user
              experience, analyze usage patterns, and improve our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              6. Your Rights
            </h2>
            <p>
              You have the right to access, update, or delete your personal
              information. You may contact us to exercise these rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              7. Third-Party Services
            </h2>
            <p>
              Our platform may include links to third-party services. We are not
              responsible for their privacy practices.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              8. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Continued use
              of our platform indicates acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              9. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy, please
              contact us at support@mumbafestival.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
