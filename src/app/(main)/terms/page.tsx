import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage(): React.JSX.Element {
  return (
    <LegalPage title="Terms of Service" updated="December 23, 2026">
      <p>
        KrishiHaat is a course project that demonstrates a farm-to-home
        pre-order platform. By using the site you agree to these terms.
      </p>

      <section>
        <h2>Accounts</h2>
        <p>
          Give accurate information and keep your password private. Operator
          accounts must be verified by an administrator before they can post
          harvest batches.
        </p>
      </section>

      <section>
        <h2>Pre-orders and payments</h2>
        <ul>
          <li>
            A pre-order is confirmed only after the payment has been verified.
            The total is always calculated on the server.
          </li>
          <li>
            If a batch sells out while your payment is being completed, your
            order is marked Refund Pending. If an operator cancels a batch, paid
            orders are also marked Refund Pending.
          </li>
          <li>
            Payments run in test mode for this project, so no real money is
            charged. Please use test card numbers only.
          </li>
        </ul>
      </section>

      <section>
        <h2>Operators</h2>
        <p>
          Operators are responsible for the accuracy of their batches, for
          harvesting as planned and for delivering confirmed orders.
        </p>
      </section>

      <section>
        <h2>Acceptable use</h2>
        <p>
          Do not misuse the platform, post false or harmful content, or try to
          access other users&apos; data.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          These terms may change as the project develops. Continued use means
          you accept them.
        </p>
      </section>
    </LegalPage>
  );
}
