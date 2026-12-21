import React from 'react';
import { Scale } from 'lucide-react';
import LegalDocLayout from './Layout/LegalDocLayout';

const RBIGuidelines = () => {
    return (
        <LegalDocLayout
            title="RBI Regulatory Guidelines"
            icon={Scale}
            path="/rbi-guidelines"
            lastUpdated="October 28, 2025"
        >
            <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '8px', padding: '1.25rem 1.5rem', marginBottom: '2rem' }}>
                <p style={{ margin: 0, lineHeight: '1.8' }}>
                    <strong>Meta Forex</strong> provides currency exchange and travel services subject to applicable <strong>Reserve Bank of India (RBI)</strong> and FEMA requirements. Current licence details are available on request before transacting. All transactions on this platform are governed by the <strong>Foreign Exchange Management Act (FEMA), 1999</strong>. Resident Indian individuals may remit up to <strong>USD 250,000 per Financial Year</strong> under the Liberalised Remittance Scheme (LRS). Physical foreign currency notes exported abroad are capped at <strong>USD 3,000 per trip</strong>. Tax Collected at Source (TCS) treatment depends on the remittance category and current rules. Confirm the current treatment before processing.
                </p>
            </div>

            <h2>1. FEMA & Compliance Architecture</h2>
            <p>Meta Forex provides currency exchange and travel services subject to applicable Reserve Bank of India and FEMA requirements. Ask for current licence details before transacting.</p>

            <h2>2. Liberalised Remittance Scheme (LRS)</h2>
            <p>The LRS establishes a firm regulatory ceiling on outward capital flow for Resident Individuals.</p>
            <ul>
                <li><strong>Maximum Limit:</strong> Authorized individuals are legally restricted to remit up to USD 250,000 (or its equivalent in other foreign currencies) per Financial Year (April-March).</li>
                <li><strong>Permitted Uses:</strong> LRS encompasses capital/current account transactions including Private Visits (Tourism), Medical Treatment, Employment, Studying Abroad, Maintenance of Close Relatives, and Gift/Donations.</li>
                <li><strong>Prohibited Uses:</strong> Remittances for trading in foreign exchange margins, purchase of lottery tickets, sweepstakes, or capital account remissions to FATF non-cooperative countries are strictly banned.</li>
            </ul>

            <h2>3. Tax Collected at Source (TCS) Mandates</h2>
            <p>As per the Finance Act dictates introduced by the Central Board of Direct Taxes (CBDT), TCS treatment depends on the transaction category and current rules and is confirmed before processing.</p>
            <h3>3.1 Overseas Tour Packages</h3>
            <p>Acquisitions of foreign tour packages, flights and ground arrangements purchased combined, will attract a 5% TCS calculation up to INR 7 Lakhs, and 20% beyond the threshold.</p>
            <h3>3.2 Educational Financing</h3>
            <p>Remittances explicitly for foreign education sourced via a registered financial loan from an authorized institution carry a reduced TCS load of 0.5% (above INR 7 Lakhs).</p>
            <h3>3.3 Other Remittances</h3>
            <p>General outward remittances (Gifts, Investments, Leisure outside packages) above INR 7 Lakhs incur a mandatory 20% TCS extraction.</p>

            <h2>4. Essential Documentation (KYC) Rules</h2>
            <p>The RBI categorizes foreign exchange as high-risk telemetry. Therefore, comprehensive Know Your Customer (KYC) documentation is unconditionally enforced.</p>
            <p>We are required by law to view the <strong>original</strong> physical copies of Passports and Pan Cards during all outward remittance operations. We mandate that the routing bank account perfectly match the Primary Remitter's name; third-party payments may not be permitted and can delay or stop processing.</p>

            <h2>5. Physical Note Constraints</h2>
            <p>For individuals travelling abroad, the maximum allowance of foreign currency notes they can carry per visit is limited to USD 3,000 (equivalent). The remaining permitted foreign exchange balance must be taken in the form of Prepaid Forex Cards, Travelers Cheques, or Banker's Drafts.</p>

        </LegalDocLayout>
    );
};

export default RBIGuidelines;
