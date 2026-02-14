const Cookies = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-display mb-4">
            Cookie Policy
          </h1>
          <p className="text-muted-foreground">Last Updated: March 2026</p>
        </div>

        {/* Content */}
        <div className="space-y-10 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              1. What Are Cookies?
            </h2>
            <p>
              Cookies are small text files stored on your device when you visit
              a website. They help improve user experience and enable certain
              website functionalities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              2. How We Use Cookies
            </h2>
            <p>Mumba Festival uses cookies to:</p>
            <ul className="list-disc ml-6 mt-4 space-y-2">
              <li>Remember your login session</li>
              <li>Improve website performance</li>
              <li>Analyze user behavior and traffic</li>
              <li>Enhance security</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              3. Types of Cookies We Use
            </h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>
                <strong>Essential Cookies:</strong> Required for core
                functionality.
              </li>
              <li>
                <strong>Performance Cookies:</strong> Help us understand usage
                patterns.
              </li>
              <li>
                <strong>Functional Cookies:</strong> Remember your preferences.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              4. Managing Cookies
            </h2>
            <p>
              You can control or disable cookies through your browser settings.
              However, disabling essential cookies may affect website
              functionality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              5. Third-Party Cookies
            </h2>
            <p>
              Some third-party services, such as analytics tools, may use
              cookies to collect information about your usage behavior.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              6. Updates to This Policy
            </h2>
            <p>
              We may update this Cookie Policy periodically. Continued use of
              our platform indicates acceptance of any changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              7. Contact Us
            </h2>
            <p>
              If you have any questions about our Cookie Policy, please contact
              us at support@mumbafestival.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Cookies;
