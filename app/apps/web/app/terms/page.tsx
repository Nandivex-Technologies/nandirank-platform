import { LegalPage } from '../../components/legal';

export const metadata = { title: 'Terms of use' };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="last updated 29 November 2026">
      <p>
        These terms apply when you use NandiRank at app.nandirank.nandivex.com. By accepting them,
        you agree to follow them when using the platform.
      </p>

      <h2>1. Who we are</h2>
      <p>
        NandiVex Technologies operates NandiRank, an online platform for examinations, assessments
        and digital certificate verification.
      </p>

      <h2>2. User accounts</h2>
      <ul>
        <li>Use your real name and a valid email address you can access.</li>
        <li>
          Keep your password and verification codes private. Contact us promptly if you suspect
          unauthorised access to your account.
        </li>
        <li>
          Trainers and students have different accounts. A person who needs both roles must use two
          separate email addresses.
        </li>
      </ul>

      <h2>3. Trainers and exam management</h2>
      <ul>
        <li>
          Trainers are responsible for the accuracy of their exam content and answer keys, fair
          marking, and the exam requirements and outcomes they communicate to candidates.
        </li>
        <li>Trainers may only upload content they have the legal right or licence to use.</li>
        <li>
          We may suspend or end any exam or account that breaks these terms or any applicable law.
        </li>
      </ul>

      <h2>4. Students and exam conduct</h2>
      <ul>
        <li>Take exams on a desktop or laptop computer.</li>
        <li>
          Complete the exam independently and follow the organiser’s instructions. Use only
          authorised materials and do not share questions or answers during the exam.
        </li>
        <li>
          NandiRank records activity such as leaving the exam screen. The{' '}
          <a href="/privacy/">privacy policy</a> explains what is collected and who can access it.
        </li>
        <li>
          Reaching the warning limit can submit your exam automatically if the organiser has enabled
          automatic submission. The timer continues if you leave or refresh the page, and the exam
          is submitted when time runs out.
        </li>
        <li>Copying, pasting and right-click actions are blocked during an active test.</li>
      </ul>

      <h2>5. Payments and invoices</h2>
      <ul>
        <li>Prices are shown in Indian rupees (INR) before you pay.</li>
        <li>
          Our payment provider processes your payment. NandiRank retains the transaction information
          needed for receipts, payment support and refunds.
        </li>
        <li>
          Refunds are governed by our <a href="/refund-policy/">refund policy</a>.
        </li>
      </ul>

      <h2>6. Digital certificates</h2>
      <ul>
        <li>
          Certificate eligibility depends on the exam’s rules. An issued certificate identifies its
          holder and the exam.
        </li>
        <li>
          Anyone with the certificate number or verification link can check the certificate’s status
          using the public verification page.
        </li>
        <li>
          We may revoke a certificate that was issued because of a technical fault or obtained by
          dishonest means.
        </li>
      </ul>

      <h2>7. Acceptable use</h2>
      <p>
        You agree not to disrupt, overload, reverse-engineer, exploit or tamper with the platform,
        try to reach another user&apos;s data without permission, or use the service for anything
        unlawful.
      </p>

      <h2>8. Availability and limitation of liability</h2>
      <ul>
        <li>
          We work to keep the service available but cannot promise it will never be interrupted. If
          an unplanned outage on our side affects an active exam, we will offer a free re-test or a
          refund as described in the <a href="/refund-policy/">refund policy</a>.
        </li>
        <li>
          To the fullest extent the law allows, NandiVex Technologies is not liable for any
          indirect, special or consequential damage that results from using the platform.
        </li>
      </ul>

      <h2>9. Governing law and consumer rights</h2>
      <p>
        The laws of India govern these terms. Your rights and remedies under applicable consumer
        protection law continue to apply.
      </p>

      <h2>10. Changes and contact</h2>
      <p>
        We may update these terms as our services change. For questions or notices, visit our{' '}
        <a href="/contact/">contact page</a> or email{' '}
        <a href="mailto:support@nandivex.com">support@nandivex.com</a>.
      </p>
    </LegalPage>
  );
}
