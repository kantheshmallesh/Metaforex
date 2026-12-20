import React from 'react';
import { FileText } from 'lucide-react';
import LegalDocLayout from './Layout/LegalDocLayout';

const Terms = () => {
    return (
        <LegalDocLayout
            title="Terms of Service"
            icon={FileText}
            lastUpdated="March 6, 2026"
        >
            <h2>1. Introduction</h2>
            <p>Welcome to Meta Forex Private Limited. These Terms of Service ("Terms") govern your access to and use of our website, mobile application, and all associated financial and travel services (collectively, the "Services"). By accessing our platform or utilizing our branches, you agree to be bound by these Terms.</p>

            <h2>2. Foreign Exchange Regulations</h2>
            <p>As an Authorized Full Fledged Money Changer (FFMC) regulated by the Reserve Bank of India (RBI), Meta Forex strictly adheres to the Foreign Exchange Management Act (FEMA), 1999.</p>
            <ul>
                <li><strong>Identification:</strong> We reserve the right to demand original KYC documents (Passport, PAN, Visa) before processing any transaction. Failure to provide satisfactory documentation will result in immediate termination of the exchange request.</li>
                <li><strong>Limits:</strong> All transactions are subject to the Liberalized Remittance Scheme (LRS) limits. By using our services, you declare that your aggregate remittances in a financial year have not exceeded the RBI stipulated ceiling (currently USD 250,000).</li>
                <li><strong>Rate Fluctuations:</strong> Global exchange rates are highly volatile. Live rates displayed on the app/website are indicative. The final rate applicable is the one locked in at our physical counter or upon successful digital RTGS clearance.</li>
            </ul>

            <h2>3. Travel & Ticketing Services</h2>
            <p>Our travel concierge, encompassing air ticketing, global tours, and visa assistance, operates as an intermediary between you and primary service providers (Airlines, Embassies, Insurance Agencies).</p>
            <h3>3.1 Liability Constraints</h3>
            <p>Meta Forex is not liable for flight delays, route cancellations, or sudden policy changes enacted by airlines. Visa issuance is the sole prerogative of the respective sovereign consulate; we do not guarantee visa approvals and application fees are strictly non-refundable.</p>

            <h2>4. Financial Privacy & Data Security</h2>
            <p>We mandate the collection of highly sensitive Personally Identifiable Information (PII) to comply with international Anti-Money Laundering (AML) standards.</p>
            <p>Your data is processed utilizing AES-256 encryption. We do not sell your transactional histories to third parties. Kindly refer to our <strong>Privacy Policy</strong> for exhaustive details regarding data handling.</p>

            <h2>5. Limitation of Liability</h2>
            <p>Under no circumstances shall Meta Forex, its directors, or affiliates be liable for any indirect, punitive, or consequential damages arising from the use of our services. This includes loss of profits, data corruption, or business interruption, irrespective of whether we were advised of the possibility of such damages.</p>

            <h2>6. Governing Law</h2>
            <p>These terms shall be governed comprehensively by the laws of India. Any disputes arising in connection with these Terms or operational services shall be subject to the exclusive jurisdiction of the competent courts in Bengaluru, Karnataka.</p>

        </LegalDocLayout>
    );
};

export default Terms;
