
export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <article className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">
            Last updated: December 20, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Introduction</h2>
          <p>
            This Privacy Policy explains how Braincell Infotech handles
            personal information collected through our Meta Leads Dashboard
            proof-of-concept application.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Information We Collect</h2>
          <p>We may collect lead information submitted through Meta Lead Ads:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. How We Use Information</h2>
          <p>
            Information is used to demonstrate lead retrieval, synchronization,
            and display through our dashboard. We do not sell personal
            information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. Data Storage</h2>
          <p>
            Lead information is processed through Meta Webhooks and Firebase
            Cloud Functions and stored in a Supabase PostgreSQL database for
            this proof of concept. Access is restricted to authorized
            application operators.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Data Retention</h2>
          <p>
            Information is retained only for as long as necessary for the
            demonstration and testing purposes, or until a valid deletion
            request is received.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">6. Data Deletion</h2>
          <p>
            You may request access to or deletion of your personal information
            by contacting us at the email address below. We will review and
            process valid requests.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Third-Party Services</h2>
          <p>
            This application uses Meta, Firebase, and Supabase services.
            Their respective privacy policies may also apply to information
            processed through their platforms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">8. Contact Us</h2>
          <p>
            For privacy questions or data deletion requests, contact:
          </p>
          <p className="font-medium">
            info@braincellinfotech.ai
          </p>
        </section>
      </article>
    </main>
  )
}
