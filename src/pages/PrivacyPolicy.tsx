import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

const PrivacyPolicy = () => {
  const seasonYear = Math.max(2027, new Date().getFullYear());
  const effectiveLabel =
    new Date().getFullYear() >= 2027
      ? `Effective January 1, ${new Date().getFullYear()} · ${seasonYear} Program Season`
      : `Updated December 16, 2026 · Effective for the ${seasonYear} Event Season`;

  return (
    <main className="pt-20">
      <SEO
        title="Privacy Policy — TechBridge Events & Platform"
        description="TechBridge Privacy Policy covering hackathons, bootcamps, workshops, team registrations, certificates, media consent, and participant data protection in Cameroon."
      />
      <section className="py-12 sm:py-20 bg-gradient-hero dark">
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary mb-3">
            Legal &amp; Data Protection
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            {effectiveLabel}
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-base sm:prose-lg text-foreground prose-headings:font-heading prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground">
          <p>
            TechBridge Cameroon ("<strong>TechBridge</strong>", "<strong>we</strong>", "<strong>our</strong>") is
            committed to protecting the personal data of participants, students, mentors, judges, sponsors, and
            visitors who use our platform and attend our hackathons, bootcamps, workshops, and mentorship programs in
            Yaoundé, across Cameroon, and online.
          </p>

          <h2>1. Information We Collect for Events &amp; Programs</h2>
          <p>When you create an account or register for a TechBridge event, we collect only the information needed to run the program safely and fairly:</p>
          <ul>
            <li>
              <strong>Account &amp; Profile Details:</strong> Full name, email address, phone/WhatsApp number, school or
              university affiliation, class/level (when required for secondary or university competition categories),
              skills, bio, and optional portfolio/GitHub/LinkedIn links.
            </li>
            <li>
              <strong>Individual &amp; Team Registrations:</strong> Team name, team captain and teammate details,
              selected program track or competition category, teacher/mentor supervisor contact (for high school teams),
              check-in QR attendance records, and dietary or accessibility notes if voluntarily provided.
            </li>
            <li>
              <strong>Payment Verification Records:</strong> When an event has a registration fee, we collect payment
              references, transaction IDs, payer phone numbers (MTN Mobile Money / Orange Money), and uploaded proof-of-payment
              receipts solely to verify your team's registration status. We do <strong>not</strong> store mobile money
              PINs or banking credentials.
            </li>
            <li>
              <strong>Project Submissions &amp; Judging Records:</strong> Project titles, descriptions, demo links,
              repositories, team members, judge scores, and awards.
            </li>
            <li>
              <strong>Certificates &amp; Public Verification:</strong> Recipient full name, event title, issue date, and
              unique certificate number so employers, schools, and partners can verify authenticity on{" "}
              <Link to="/verify">/verify</Link>.
            </li>
            <li>
              <strong>Platform Q&amp;A Chat, Direct Messages &amp; Inquiries:</strong> Questions asked in our site Q&amp;A
              chat, direct support messages, forum posts, and contact form submissions so our organizers can assist
              participants and answer event inquiries.
            </li>
          </ul>

          <h2>2. How We Use Participant Information</h2>
          <ul>
            <li>Process individual and team registrations, check-in attendance, and waitlist notifications.</li>
            <li>Release challenge statements, schedules, venue logistics, and urgent event announcements.</li>
            <li>Coordinate judging, mentorship bookings, prize disbursement (e.g. cash awards or incubation), and public project showcases.</li>
            <li>Generate, sign, and publicly verify TechBridge Certificates of Participation and Excellence.</li>
            <li>Maintain platform security, prevent duplicate or fraudulent entries, and audit administrative actions.</li>
          </ul>

          <h2>3. Photography, Video &amp; Event Media Consent</h2>
          <p>
            TechBridge hackathons, bootcamps, demo days, and workshops (both onsite in Yaoundé and hybrid/online) may
            be photographed, filmed, or livestreamed for educational documentation, impact reports, and community
            highlights.
          </p>
          <ul>
            <li>
              By attending an event, you grant TechBridge permission to capture and publish event photography and demo
              recordings featuring participants and winning teams on our website and official social channels.
            </li>
            <li>
              If you (or a parent/guardian for a minor participant) prefer not to appear in promotional media, notify
              organizers at check-in or email <strong>bfozoh@gmail.com</strong> before the event and we will honor
              your opt-out.
            </li>
          </ul>

          <h2>4. Secondary School &amp; Minor Participants (Under 18)</h2>
          <p>
            Our youth STEM workshops and secondary/high school hackathon categories welcome students aged 13 to 17 with
            parental, guardian, or school/teacher-mentor authorization. We do not knowingly collect data from children
            under 13 without verified parental consent. Parents, guardians, or school supervisors may request access to
            or deletion of a minor participant's data at any time.
          </p>

          <h2>5. Sharing Data with Event Judges, Mentors &amp; Sponsors</h2>
          <p>We never sell your personal data. We share limited event information only when necessary:</p>
          <ul>
            <li>
              <strong>Judges &amp; Mentors:</strong> Receive team names, project submissions, and track details to
              evaluate projects and deliver mentorship.
            </li>
            <li>
              <strong>Event Sponsors &amp; Partners:</strong> Receive aggregated/anonymized impact statistics (such as
              total participants and winning projects). Personal contact details are shared with sponsors for
              recruitment, internships, or incubation <strong>only with your explicit opt-in</strong>.
            </li>
            <li>
              <strong>Infrastructure &amp; Legal Compliance:</strong> Trusted hosting/email providers operating under
              confidentiality obligations, or disclosures required by applicable law.
            </li>
          </ul>

          <h2>6. Security, Access Control &amp; Audit Logging</h2>
          <p>
            We protect platform data using HTTPS/TLS encryption, strict role-based access control separating regular
            participants from authorized System Administrators, Multi-Factor Authentication (MFA) with brute-force
            lockout and inactivity timeouts for admin access, and audit logging of authentication and administrative
            actions.
          </p>

          <h2>7. Data Retention &amp; Your Rights</h2>
          <p>
            Account profiles and event records are kept while your account remains active and as needed to maintain
            public certificate verification integrity. You have the right to:
          </p>
          <ul>
            <li>View, update, or correct your profile information in your account settings.</li>
            <li>Request an export of your personal data or deletion of your account and non-mandatory records.</li>
            <li>Opt out of event newsletters or optional promotional photography.</li>
          </ul>

          <h2>8. Contact the Data Controller</h2>
          <p>
            For any privacy request, minor consent inquiry, or data deletion request, contact TechBridge Cameroon:
          </p>
          <ul>
            <li><strong>Email:</strong> bfozoh@gmail.com</li>
            <li><strong>Phone / WhatsApp:</strong> +237 6 92 16 96 74</li>
            <li><strong>Location:</strong> Yaoundé, Cameroon</li>
          </ul>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
