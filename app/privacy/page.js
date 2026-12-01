import LegalPage from '@/components/LegalPage';

export const metadata = { title: 'Privacy Policy' };

const HTML = `
<h2>1. Information we collect</h2>
<p>Shop name, contact person, mobile and WhatsApp numbers, email and shop address provided at registration.</p>
<h2>2. How we use it</h2>
<p>To review registrations, process orders and contact you about your account.</p>
<h2>3. Emails &amp; notifications</h2>
<p>We send emails for registration, approval and each order status change.</p>
<h2>4. Data sharing</h2>
<p>We don’t sell your information. It is shared only where needed to deliver your orders.</p>
<h2>5. Contact</h2>
<p>Questions about this policy? Email orders@elegancefoods.in.</p>
`;

export default function Privacy() {
  return <LegalPage title="Privacy Policy" updated="25 November 2026" html={HTML} />;
}
