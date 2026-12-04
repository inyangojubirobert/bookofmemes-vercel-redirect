import Link from 'next/link';
import LegalPage, { CONTACT_EMAIL, OPERATOR } from '../components/LegalPage';

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" description="What Book of Memes collects, why, who it is shared with, and how to delete it.">
      <p>
        This policy explains what personal data {OPERATOR} (&quot;we&quot;) collects when you use the Book of Memes app and website,
        why, who we share it with, how long we keep it, and your choices. Contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>1. What we collect</h2>
      <table className="legal-table">
        <thead><tr><th>Data</th><th>What it is</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td>Account</td><td>Name, username, email, phone number, password (stored hashed by our login provider), profile photo, bio</td><td>To create and run your account and show your profile</td></tr>
          <tr><td>Your content</td><td>Stories, memes, puzzles, kids collections, music, podcasts, videos, comments, likes, bookmarks</td><td>To publish what you post and run the feeds</td></tr>
          <tr><td>Messages and calls</td><td>Chat messages, photos, videos and voice notes you send; call records (who, when, how long)</td><td>To deliver messages and connect calls. We don&apos;t record calls.</td></tr>
          <tr><td>Contacts (only if you allow it)</td><td>Phone numbers and emails from your phone&apos;s contacts</td><td>To show which of your contacts already use Book of Memes, and to record invites you choose to send. Numbers are checked one at a time against our users; we store only the contacts you invite.</td></tr>
          <tr><td>Camera, microphone, photos (only when you use them)</td><td>Pictures, video and audio you choose to capture or upload</td><td>Profile photos, posts, voice notes and calls</td></tr>
          <tr><td>Purchases</td><td>Google Play order details for credits (we never see your card)</td><td>To add credits and handle refunds</td></tr>
          <tr><td>Marketplace payments</td><td>Paystack payment reference, amount, card brand and last 4 digits (never the full card); USDT sending address, network and transaction hash</td><td>To confirm payments, hold bids, refund unsuccessful bids to their source, and prevent fraud</td></tr>
          <tr><td>Payout details</td><td>Bank name, account number and the account name your bank returns; or your USDT address</td><td>To pay your earnings, and to check payouts go only to accounts in your own name</td></tr>
          <tr><td>Marketplace and wallet activity</td><td>Listings, bids, sales, royalties, earnings, withdrawals, credit transactions</td><td>To run the marketplace, keep accurate records and meet legal duties</td></tr>
          <tr><td>AI features</td><td>Prompts and images you send to Bascardo AI and the content it generates</td><td>To generate the result you asked for</td></tr>
          <tr><td>Ads and promotions</td><td>Promotions you buy; when someone views or taps a promotion (counted once per person per day); when an ad is shown inside someone&apos;s post, between quiz questions or before a chapter you chose to unlock (counted with a random code made on your phone, not your name)</td><td>To run promotions, show advertisers their results in totals only, and pay creators their share of the ad money their posts earn</td></tr>
          <tr><td>Device and usage</td><td>App version, device type, operating system, crash information, install referral code, a notification token for push notifications, and your phone&apos;s advertising ID when Google ads are shown</td><td>To keep the app working, fix bugs, send the notifications you allow, credit referrals and show ads</td></tr>
          <tr><td>Clip &amp; Earn (only if you join)</td><td>A one-way scrambled code made from your phone&apos;s ID (we never store the ID itself, and the code can&apos;t be turned back into it); the Clipper Terms version you accepted; whether you said you are 18 or older; the AI credits you receive</td><td>To give starting AI credits only once per phone, to stop duplicate accounts and referral fraud, and to keep a record of credits. It isn&apos;t used for advertising or shared with anyone.</td></tr>
        </tbody>
      </table>
      <p>We don&apos;t sell your personal data.</p>

      <h2>2. Who we share it with</h2>
      <p>We share data only with the services that run Book of Memes, and only what each one needs:</p>
      <ul>
        <li><strong>Supabase</strong>: database, login and file storage.</li>
        <li><strong>Cloudinary</strong>: storing and delivering images, audio and video.</li>
        <li><strong>Render</strong> and <strong>Vercel</strong>: hosting our server and website.</li>
        <li><strong>Google Play</strong>: in-app purchases and app delivery.</li>
        <li><strong>Paystack</strong>: card and bank payments, refunds, bank account checks and payouts.</li>
        <li><strong>TRON and BNB Smart Chain networks</strong>: USDT payments. Blockchain transactions are public by design and can&apos;t be deleted by anyone.</li>
        <li><strong>Agora</strong>: voice and video calls.</li>
        <li><strong>Runware</strong> and <strong>Anthropic</strong>: generating AI images, video, voice and chat replies from your prompts.</li>
        <li><strong>Google AdMob</strong>: shows ads inside posts, between quiz questions, and when you choose to watch an ad to unlock a chapter. Google receives your phone&apos;s advertising ID, approximate location (from your internet address), and basic device and ad-interaction data to show ads, measure them and prevent fraud. We ask Google for non-personalised ads only, and for child-safe ads in the kids section. You can reset or delete your advertising ID in your phone&apos;s settings.</li>
        <li><strong>Google Firebase Cloud Messaging</strong>: delivering push notifications (it receives your phone&apos;s notification token, not your messages).</li>
        <li><strong>Microlink</strong>: building previews of links you share in chat (it receives the link, not who sent it).</li>
      </ul>
      <p>
        Other users see what you make public: your profile, posts, listings and, on items you sell, your username in the ownership history.
        We may also share data when the law requires it, to protect users from fraud or harm, or if the business is transferred.
      </p>

      <h2>3. How long we keep it</h2>
      <ul>
        <li>Account, content and messages: until you delete them or your account.</li>
        <li>Payment, marketplace and payout records: kept after account deletion, without your name, for as long as tax, accounting and anti-fraud laws require (usually up to 6 years).</li>
        <li>Content you sold stays with the buyer after you leave, credited to &quot;deleted user&quot;.</li>
        <li>The Clip &amp; Earn phone code: kept even after you delete your account, so starting credits can&apos;t be claimed again on the same phone. It can&apos;t identify you or your phone on its own.</li>
        <li>Ad view counts: kept with the month&apos;s earnings records, as accounting records.</li>
        <li>Backups are overwritten on a rolling basis.</li>
      </ul>

      <h2>4. Deleting your account and data</h2>
      <p>
        You can delete your account in the app (Profile → Account &amp; Privacy → Delete my account) or on our{' '}
        <Link href="/delete-account">delete account page</Link>. We first finish anything that involves other people&apos;s money
        (refunds, bids, payouts), then delete your account, profile, posts that haven&apos;t been sold, messages, contacts you invited and
        payout details. What we keep is listed in section 3.
      </p>
      <p>
        To delete only some of your data (posts, comments, messages, AI creations or profile details) and keep your account, follow the
        steps on our <Link href="/delete-data">delete data page</Link>.
      </p>

      <h2>5. Your rights</h2>
      <p>
        Depending on where you live (for example under Nigeria&apos;s Data Protection Act or the GDPR), you can ask for a copy of your data,
        correct it, delete it, object to or restrict how we use it, and complain to your data protection authority. Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>; we reply within 30 days.
      </p>

      <h2>6. Children</h2>
      <p>
        Book of Memes is for adults aged 18 and over. The kids collections are made for parents to use with their children; children
        and teenagers under 18 shouldn&apos;t create accounts. If you believe someone under 18 has given us personal data, email us and we
        will delete it.
      </p>

      <h2>7. Security</h2>
      <p>
        Data is sent over encrypted connections, access to our database is restricted by user, and payments are handled by Paystack and
        Google Play so we never store full card details. No system is perfectly secure; if a breach affects you, we will tell you as the
        law requires.
      </p>

      <h2>8. Changes</h2>
      <p>We&apos;ll post changes here and tell you in the app if they matter.</p>
    </LegalPage>
  );
}
