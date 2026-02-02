import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
                <p className="text-sm text-gray-600 mb-8">
                    Effective Date: January 7, 2026<br />
                    Last Updated: January 7, 2026
                </p>

                <div className="prose prose-gray max-w-none space-y-6 text-gray-700">
                    <p>
                        NeXera Bio LLC ("NeXera Bio," "Company," "we," "our," or "us") is a business-to-business supplier of peptide products and related services to licensed healthcare professionals and authorized medical entities. This Privacy Policy describes how we collect, use, disclose, retain, and safeguard information in connection with our business operations.
                    </p>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Scope and Applicability</h2>
                        <p>This Privacy Policy applies to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Visitors to NeXera Bio websites and secure portals</li>
                            <li>Licensed healthcare professionals and medical organizations applying for or maintaining an account</li>
                            <li>Authorized internal sales agents operating under independent contractor agreements</li>
                        </ul>
                        <p className="mt-4">NeXera Bio does not offer consumer retail services and does not provide products directly to the general public.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Information We Collect</h2>

                        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2.1 Business and Contact Information</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Full name</li>
                            <li>Business or practice name</li>
                            <li>Professional email address and phone number</li>
                            <li>Billing and shipping addresses</li>
                            <li>Employer Identification Number (EIN)</li>
                        </ul>

                        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2.2 Professional Credentialing Information</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>National Provider Identifier (NPI)</li>
                            <li>Medical license information</li>
                            <li>Practice or institutional affiliation</li>
                            <li>State(s) of licensure</li>
                        </ul>
                        <p className="mt-4">This information is collected solely for account eligibility verification and regulatory compliance.</p>

                        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2.3 Account and Transaction Information</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Account login credentials (stored in hashed or encrypted form)</li>
                            <li>Order history, invoices, credits, and fulfillment records</li>
                            <li>Payment transaction references (processed by third-party payment providers)</li>
                            <li>Shipping confirmations and carrier metadata</li>
                        </ul>
                        <p className="mt-4">NeXera Bio does not store full payment card numbers or banking credentials.</p>

                        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2.4 Automatically Collected Technical Information</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>IP address</li>
                            <li>Device and browser identifiers</li>
                            <li>Operating system information</li>
                            <li>Access timestamps and activity logs</li>
                            <li>Cookies and similar technologies</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Explicit Prohibition on PHI</h2>
                        <p className="font-semibold">NeXera Bio does not collect, store, or process Protected Health Information (PHI).</p>
                        <p className="mt-4">Users are strictly prohibited from submitting PHI, including but not limited to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Patient names or identifiers</li>
                            <li>Medical records</li>
                            <li>Diagnoses or treatment notes</li>
                            <li>Lab results</li>
                            <li>Patient images</li>
                        </ul>
                        <p className="mt-4">This prohibition applies to all order notes, uploads, support tickets, emails, and portal communications. Any PHI submitted in violation of this policy may be deleted without notice.</p>
                        <p className="mt-4 font-semibold">NeXera Bio is not a HIPAA Covered Entity and is not a Business Associate.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. How We Use Information</h2>
                        <p>Information is used solely for legitimate business purposes, including:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Account verification and eligibility review</li>
                            <li>Order processing, fulfillment, and logistics</li>
                            <li>Billing, credits, and payment reconciliation</li>
                            <li>Regulatory, legal, and audit compliance</li>
                            <li>Fraud prevention and system security</li>
                            <li>Operational and service-related communications</li>
                        </ul>
                        <p className="mt-4">Marketing communications are sent only where legally permitted and may be opted out of at any time.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Information Sharing</h2>
                        <p>Information may be shared with:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Payment processors</li>
                            <li>Shipping and logistics providers</li>
                            <li>Credential verification services</li>
                            <li>Secure cloud and infrastructure providers</li>
                        </ul>
                        <p className="mt-4">All third parties are contractually required to maintain confidentiality and appropriate security controls.</p>
                        <p className="mt-4">Information may also be disclosed when required by law, regulation, or lawful governmental request.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Data Security</h2>
                        <p>NeXera Bio implements administrative, technical, and physical safeguards, including:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Encryption in transit and at rest</li>
                            <li>Role-based access controls</li>
                            <li>Authentication and activity logging</li>
                            <li>Periodic internal security reviews</li>
                        </ul>
                        <p className="mt-4">No system is completely secure. Use of NeXera Bio services constitutes acknowledgment of this inherent risk.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Data Retention</h2>
                        <p>Information is retained only as long as necessary to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Fulfill operational and contractual obligations</li>
                            <li>Comply with legal and regulatory requirements</li>
                            <li>Resolve disputes and enforce agreements</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Your Rights</h2>
                        <p>Where permitted by law, users may request access, correction, or deletion of personal or business information, subject to mandatory retention requirements.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Cookies and Tracking</h2>
                        <p>Cookies are used solely for essential functionality, performance monitoring, and security purposes. Browser settings may be used to manage cookies.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. International Use</h2>
                        <p>NeXera Bio operates exclusively within the United States. Information is processed and stored in the United States.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Contact</h2>
                        <p>Privacy Officer<br />
                            NeXera Bio LLC<br />
                            <a href="mailto:privacy@nexerabio.com" className="text-cyan-600 hover:text-cyan-700">privacy@nexerabio.com</a><br />
                            <a href="mailto:info@nexerabio.com" className="text-cyan-600 hover:text-cyan-700">info@nexerabio.com</a></p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
