import { LegalPage } from '../../components/legal';

export const metadata = { title: 'Privacy policy' };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="last updated 29 November 2026">
      <p>
        NandiVex Technologies operates NandiRank. This policy explains how we handle personal data
        when you use NandiRank to create or take an exam, make a payment, or verify a certificate.
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Account and contact information.</strong> We collect your name, email address and
          role, along with any phone number or organisation you provide. For accounts that use a
          password, we store a password hash.
        </li>
        <li>
          <strong>Exam records.</strong> We collect enrolment information, submitted answers,
          scores, results and certificate details. Trainers may provide the email addresses of
          candidates invited to sponsored exams.
        </li>
        <li>
          <strong>Exam integrity and security records.</strong> We collect sign-in activity, browser
          and device information, IP addresses and exam events such as leaving the exam screen. A
          browser identifier helps us recognise the device used for an attempt.
        </li>
        <li>
          <strong>Payments and payouts.</strong> We retain transaction references, amounts and
          payment status. Our payment provider collects payment credentials during checkout.
          Trainers who request payouts provide bank or UPI details, which we store in encrypted
          form.
        </li>
        <li>
          <strong>Support requests.</strong> We receive the information you share when you contact
          us about an account, exam, payment or other issue.
        </li>
      </ul>

      <h2>2. How we use information</h2>
      <p>
        We use this information to manage accounts and exam access, administer and mark exams,
        review exam integrity, issue and verify certificates, process payments and payouts, and
        respond to support requests. We also use it to secure the platform and send service messages
        such as verification codes, receipts and results.
      </p>
      <p>We prohibit the sale of personal data. Marketing emails require your opt-in.</p>
      <p>
        We use cookies to keep you signed in. Your browser can also temporarily store answers
        awaiting a save and exam events awaiting delivery so that a connection interruption is less
        likely to cause data loss.
      </p>

      <h2>3. Who can access information</h2>
      <ul>
        <li>
          <strong>Exam organisers.</strong> The trainer responsible for an exam can access its
          candidates’ enrolment details, answers, results and exam integrity records.
        </li>
        <li>
          <strong>Certificate verification.</strong> Anyone with a certificate number or
          verification link can check its status and see the details used to verify an issued
          certificate, including the holder’s name, exam title and issue date.
        </li>
        <li>
          <strong>Service providers.</strong> We use Amazon Web Services for infrastructure and
          email delivery, and Razorpay for payment processing. Their services receive the
          information needed to perform those functions.
        </li>
        <li>
          <strong>Legal disclosures.</strong> We may disclose information when required by law.
        </li>
      </ul>

      <h2>4. Retention and account closure</h2>
      <p>
        We retain information for as long as needed for the purposes described above, including exam
        administration, dispute resolution, fraud prevention, financial recordkeeping and
        certificate verification.
      </p>
      <p>
        When you close your account, we disable sign-in, replace the name and email on the account
        record, and remove your phone number and device and network identifiers from exam records.
        Assessment records, payment and ledger records, and issued certificates can be retained. An
        issued certificate may continue to identify its holder so it can be verified.
      </p>

      <h2>5. Access, correction and privacy requests</h2>
      <p>
        Sign in and open <strong>Profile → Your data</strong> to download a copy of your account
        data or request account closure. Candidates must finish any active attempt first. Trainers
        must close or cancel open and upcoming exams and settle outstanding payouts.
      </p>
      <p>
        To request access, correction, erasure or withdrawal of consent where applicable, or to
        raise a privacy concern, contact our grievance officer, Sonia Dahiya, through the{' '}
        <a href="/contact/">contact page</a>.
      </p>

      <h2>6. Candidates under 18</h2>
      <p>
        A parent or legal guardian can contact us about a candidate’s data or to discuss
        participation before the candidate joins an exam. Exam organisers must obtain any
        permissions required by law before sharing a candidate’s information with NandiRank.
      </p>
    </LegalPage>
  );
}
