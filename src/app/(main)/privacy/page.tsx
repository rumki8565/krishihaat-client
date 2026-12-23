import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

const CONTACT_EMAIL = "krishihaat.project@gmail.com";

export default function PrivacyPage(): React.JSX.Element {
  return (
    <LegalPage title="Privacy Policy" updated="December 23, 2026">
      <p>
        KrishiHaat is a farm-to-home harvest pre-order platform built as a
        course project. This page explains what information the site collects
        and how it is used.
      </p>

      <section>
        <h2>Information we collect</h2>
        <ul>
          <li>
            Account details: your name, email address, a password (stored only
            in hashed form), and your role (buyer, operator or admin).
          </li>
          <li>
            Profile details you choose to add: phone number, district, address,
            a profile photo and, for operators, a farm or group name.
          </li>
          <li>
            If you sign in with Google: your name, email address and profile
            picture. We receive nothing else from your Google account.
          </li>
          <li>
            Your activity on the site: pre-orders, payment records, reviews and
            batches you post.
          </li>
        </ul>
      </section>

      <section>
        <h2>How we use it</h2>
        <ul>
          <li>To create your account and keep you signed in.</li>
          <li>
            To process pre-orders, show order status and deliver your produce.
          </li>
          <li>To let farmers see the buyers of their own batches.</li>
          <li>To show reviews and basic platform statistics.</li>
        </ul>
      </section>

      <section>
        <h2>Services that handle your data</h2>
        <ul>
          <li>
            Payments are processed by Stripe. Your card details go directly to
            Stripe, and KrishiHaat never sees or stores them.
          </li>
          <li>Account and order data is stored in a MongoDB Atlas database.</li>
          <li>
            The AI assistant sends your question, together with public
            information about open batches, to Google Gemini to write an answer.
            Please do not enter personal details in the chat.
          </li>
          <li>Images you upload may be stored by the image host ImgBB.</li>
          <li>The site and the server are hosted on Vercel.</li>
        </ul>
      </section>

      <section>
        <h2>Cookies and local storage</h2>
        <p>
          We use a sign-in session cookie, and small preferences (your language
          and your light or dark theme). We do not use advertising or tracking
          cookies.
        </p>
      </section>

      <section>
        <h2>Sharing</h2>
        <p>
          We do not sell your information. A buyer&apos;s name, phone number and
          delivery address are visible to the operator of the batch they ordered
          from, so the order can be delivered. Administrators can see account
          and order records to run the platform.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can update your name, photo, phone, district and address on your
          profile page. To have your account and data deleted, email us at the
          address below.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about this policy:{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-primary hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
    </LegalPage>
  );
}
