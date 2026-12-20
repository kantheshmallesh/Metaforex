import React from 'react';
import { Shield } from 'lucide-react';
import LegalDocLayout from './Layout/LegalDocLayout';

const Privacy = () => {
    return (
        <LegalDocLayout
            title="Data Privacy Policy"
            icon={Shield}
            lastUpdated="January 14, 2026"
        >
            <h2>1. Our Commitment to Privacy</h2>
            <p>At Meta Forex Private Limited, protecting the financial and personal data of our users is our paramount concern. As a fully regulated FFMC platform, we operate under rigorous security protocols mandated by the Reserve Bank of India, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023.</p>

            <h2>2. Information Collection</h2>
            <p>We actively collect the following critical data points required for regulatory compliance under the Prevention of Money Laundering Act (PMLA):</p>
            <ul>
                <li><strong>Personal Identity verification:</strong> Passports, PAN Cards, Aadhaar Cards, and valid Visas.</li>
                <li><strong>Financial telemetry:</strong> Wire transfer accounts, LRS declaration forms, Source of Funds documentation.</li>
                <li><strong>Digital footprint:</strong> Geo-IP data on the application, browser sessions, and secure cookies ensuring active threat mitigation.</li>
            </ul>

            <h2>3. Information Utilization</h2>
            <p>Your sensitive data is strictly compartmentalized. We do not engage in the reselling or unauthorized redistribution of Personal Information to third-party marketing or profiling agencies. Information is utilized strictly to:</p>
            <h3>3.1 Execute Financial Settlements</h3>
            <p>Routing complex global SWIFT transactions and instantaneous Forex Exchange operations requires immediate background verification mapping.</p>
            <h3>3.2 Fraud Detection & Mitigation</h3>
            <p>To detect synthetic identity fraud, transaction laundering, and velocity anomalies across our ecosystem.</p>
            <h3>3.3 Mandatory State Reporting</h3>
            <p>Fulfilling non-negotiable statutory obligations by reporting localized CTRs (Cash Transaction Reports) and STRs (Suspicious Transaction Reports) directly to the Financial Intelligence Unit - India (FIU-IND).</p>

            <h2>4. Data Custody and Security Framework</h2>
            <p>Meta Forex deploys advanced cryptographic standards to secure your information. All cloud reservoirs and operational databases are encrypted at rest using AES-256 block ciphers. Data transmission occurs exclusively over TLS 1.3 encrypted tunnels.</p>
            <p>We restrict physical and logical access to customer PII to authorized compliance personnel strictly on a need-to-know, least-privilege architecture.</p>

            <h2>5. Your Rights as a Data Principal</h2>
            <p>You inhabit the right to formally request the extraction of your personal data profile maintained with Meta Forex. If you detect inaccuracies regarding your declared records, you possess the operational right to mandate an immediate rectification.</p>
            <p>Please note that the overarching "Right to be Forgotten" is significantly restricted under financial guidelines; KYC and transaction telemetry must be preserved for a continuous timeframe of up to ten (10) years following the closure of a business relationship.</p>

        </LegalDocLayout>
    );
};

export default Privacy;
