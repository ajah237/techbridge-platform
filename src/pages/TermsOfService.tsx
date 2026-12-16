import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

const TermsOfService = () => {
  const seasonYear = Math.max(2027, new Date().getFullYear());
  const effectiveLabel =
    new Date().getFullYear() >= 2027
      ? `Effective January 1, ${new Date().getFullYear()} · ${seasonYear} Program Season`
      : `Updated December 16, 2026 · Effective for the ${seasonYear} Event Season`;

  return (
    <main className="pt-20">
      <SEO
        title="Terms of Service — TechBridge Events & Hackathons"
        description="TechBridge Terms of Service, Hackathon & Bootcamp Participation Rules, Code of Conduct, Intellectual Property, Prizes, and Certificate Policy."
      />
      <section className="py-12 sm:py-20 bg-gradient-hero dark">
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary mb-3">
            Participation &amp; Platform Rules
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground">
            Terms of Service
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            {effectiveLabel}
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-base sm:prose-lg text-foreground prose-headings:font-heading prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By creating an account, browsing this platform, or registering for any TechBridge hackathon, bootcamp,
            workshop, competition, or mentorship program ("<strong>TechBridge Events</strong>"), you agree to these
            Terms of Service and our <Link to="/privacy">Privacy Policy</Link>. If you are registering on behalf of a
            team or school, you confirm that all team members (and parents/guardians where applicable for students
            under 18) agree to these terms.
          </p>

          <h2>2. Eligibility &amp; Event Registration</h2>
          <ul>
            <li>
              <strong>Accurate Registration:</strong> Participants must provide truthful identity, contact, and school
              or university details. Duplicate accounts or false identities may result in immediate disqualification.
            </li>
            <li>
              <strong>Team Composition:</strong> Hackathon and competition teams must comply with the minimum and
              maximum team sizes published on the event page (e.g. 1 to 5 participants per team). Category eligibility
              (Secondary/High School vs. University/Open Builders) must be respected.
            </li>
            <li>
              <strong>Deadlines &amp; Capacity:</strong> Registrations close on the deadline stated on each event page
              (or earlier if venue capacity is reached). Waitlisted participants are notified if spots open.
            </li>
            <li>
              <strong>Fees &amp; Refunds:</strong> Free/sponsored events require no payment. Where an event specifies a
              registration fee (via MTN Mobile Money, Orange Money, or approved channels), registration is confirmed
              once payment proof is verified by organizers. Unless TechBridge cancels an event, verified registration
              fees are non-refundable after the registration deadline.
            </li>
          </ul>

          <h2>3. Hackathon, Bootcamp &amp; Workshop Rules</h2>
          <ul>
            <li>
              <strong>Original Work:</strong> All code, hardware prototypes, designs, and pitch decks submitted during a
              hackathon must be original work created by the registered team during the official competition period.
              Open-source libraries, public APIs, and frameworks are permitted provided they are properly disclosed.
            </li>
            <li>
              <strong>Plagiarism &amp; AI Integrity:</strong> Submitting someone else's completed project, reusing an
              undisclosed prior competition winner, or misrepresenting work as your own results in immediate
              disqualification.
            </li>
            <li>
              <strong>Demo &amp; Judging:</strong> Teams must present a working prototype or live demo during the final
              demo session to qualify for prizes. Judging decisions are based on published rubric criteria (such as
              Innovation &amp; Technical Depth and Impact for Cameroon) and are final.
            </li>
          </ul>

          <h2>4. Event Code of Conduct &amp; Safety</h2>
          <p>
            TechBridge is dedicated to providing a respectful, harassment-free, and inclusive environment across all
            onsite venues in Yaoundé, Cameroon and all online channels (Forum, Direct Messages, Q&amp;A Chat, and live
            sessions). Participants must not:
          </p>
          <ul>
            <li>Harass, intimidate, or discriminate against any participant, mentor, judge, or organizer.</li>
            <li>Disrupt workshops, tamper with other teams' equipment, or attempt unauthorized access to platform systems or admin routes.</li>
            <li>Damage venue property or violate safety instructions at onsite conference centres and tech hubs.</li>
          </ul>
          <p>
            Organizers reserve the right to remove any participant or team violating this Code of Conduct without refund
            or certificate eligibility.
          </p>

          <h2>5. Prizes, Awards &amp; Incubation</h2>
          <ul>
            <li>
              Prizes (such as cash awards in FCFA, mentorship packages, or incubation opportunities) are awarded only to
              eligible teams that meet all event rules, submission deadlines, and identity verification checks.
            </li>
            <li>
              Team cash prizes are distributed equally or to the designated team captain as agreed in writing by the
              team. Winners are responsible for any personal taxes or banking/mobile-money fees applicable under local
              law.
            </li>
          </ul>

          <h2>6. Intellectual Property Rights</h2>
          <ul>
            <li>
              <strong>Your Creations Stay Yours:</strong> Teams and participants retain full ownership of the
              intellectual property in the software, hardware, and projects they build during TechBridge hackathons and
              bootcamps, unless a specific sponsored track explicitly states otherwise in writing before kickoff.
            </li>
            <li>
              <strong>Showcase License:</strong> By submitting a project to the TechBridge Project Showcase or demo day,
              you grant TechBridge a non-exclusive, royalty-free license to display your project name, screenshots, demo
              video, and team credits for promotional and educational purposes.
            </li>
            <li>
              <strong>Platform Materials:</strong> TechBridge branding, curriculum materials, and platform source code
              remain the property of TechBridge and its licensors.
            </li>
          </ul>

          <h2>7. Certificates &amp; Verification Policy</h2>
          <p>
            TechBridge Certificates are issued only to registered participants who actively attend and complete the
            required event milestones. Each certificate carries a unique verification code checkable at{" "}
            <Link to="/verify">/verify</Link>. TechBridge reserves the right to revoke any certificate issued in error
            or obtained through fraudulent attendance or plagiarism.
          </p>

          <h2>8. Schedule Changes, Hybrid Access &amp; Force Majeure</h2>
          <p>
            TechBridge may adjust event dates, venues, schedules, or switch an onsite event to virtual/hybrid format if
            required for safety, public holidays, venue availability, or events beyond our control (force majeure). All
            registered participants will be notified via email and platform announcements.
          </p>

          <h2>9. Health, Equipment &amp; Limitation of Liability</h2>
          <p>
            Participants attending onsite events are responsible for the safety and security of their own laptops,
            hardware kits, and personal belongings. To the fullest extent permitted by law, TechBridge, its volunteers,
            mentors, judges, and sponsors are not liable for personal property loss, indirect damages, or service
            interruptions.
          </p>

          <h2>10. Governing Law &amp; Contact</h2>
          <p>
            These Terms are governed by the laws of the <strong>Republic of Cameroon</strong>, and any disputes fall
            under the competent courts of Yaoundé, Cameroon. For questions regarding these Terms or any TechBridge
            event, contact us:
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

export default TermsOfService;
