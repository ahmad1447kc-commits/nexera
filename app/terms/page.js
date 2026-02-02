import React from 'react';

const TermsOfService = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
                <p className="text-sm text-gray-600 mb-8">Effective Date: January 7, 2026</p>

                <div className="prose prose-gray max-w-none space-y-6 text-gray-700">
                    <p>
                        These Terms of Service ("Terms") govern access to and use of the websites, portals, products, and services provided by NeXera Bio LLC ("NeXera Bio," "Company," "we," "our," or "us"). By accessing or using our services, you agree to these Terms.
                    </p>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Company Information</h2>
                        <p>NeXera Bio LLC is a Delaware limited liability company authorized to conduct business in the State of Florida.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Eligibility and Account Requirements</h2>
                        <p>Accounts are limited to licensed healthcare professionals and medical entities with:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>A valid National Provider Identifier (NPI)</li>
                            <li>A valid Employer Identification Number (EIN)</li>
                        </ul>
                        <p className="mt-4">Distributors are internal independent sales agents operating under 1099 agreements and are not clients or purchasers.</p>
                        <p className="mt-4">International entities are not permitted.</p>
                        <p className="mt-4">NeXera Bio reserves the right to verify credentials at any time and deny or revoke access at its sole discretion.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Product Use and Regulatory Positioning</h2>
                        <p>All products are sold for professional use only.</p>
                        <p className="mt-4">Products:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Are not FDA-approved drugs unless explicitly stated</li>
                            <li>Have not been evaluated by the FDA for safety or efficacy</li>
                            <li>Are intended for use by licensed medical professionals within their professional scope</li>
                        </ul>
                        <p className="mt-4">Medical professionals may use products in connection with professional research, evaluation, or client-specific applications at their sole discretion and responsibility.</p>
                        <p className="mt-4">NeXera Bio does not provide medical advice, treatment protocols, or clinical recommendations and assumes no responsibility for clinical outcomes.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Orders, Pricing, and Payment</h2>
                        <p>All orders are subject to acceptance by NeXera Bio.</p>
                        <p className="mt-4">Payment is due at order placement unless approved credit terms are granted following a credit review.</p>
                        <p className="mt-4">Accepted payment methods:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Credit card</li>
                            <li>ACH</li>
                        </ul>
                        <p className="mt-4">Invoicing is permitted only for approved credit-term accounts.</p>
                        <p className="mt-4">Unauthorized chargebacks are prohibited. Chargebacks may only be initiated for confirmed fraudulent transactions. Improper chargebacks constitute a material breach and may result in account termination, suspension of shipments, and recovery of associated fees.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Shipping, Title, and Risk of Loss</h2>
                        <p>Shipping timelines are estimates only.</p>
                        <p className="mt-4">Title to and risk of loss transfer to the purchaser upon tender of shipment to the carrier. NeXera Bio is not responsible for carrier delays, shipping errors, or temperature excursions after shipment.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Returns, Replacements, and Credits</h2>
                        <p>Returns are accepted only for:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Shipping damage</li>
                            <li>Incorrect items</li>
                            <li>Defective product confirmed with documentation</li>
                        </ul>
                        <p className="mt-4">Claims must be submitted within 72 hours of delivery and may require:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Photographs</li>
                            <li>Batch or lot information</li>
                            <li>Reconstitution details</li>
                        </ul>
                        <p className="mt-4">Product issues caused by improper storage, incorrect diluent, incorrect reconstitution technique, or non-sterile handling are excluded.</p>
                        <p className="mt-4">No refunds are issued. Approved claims will be resolved via store credit or product replacement only. All determinations are final.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Disclaimers</h2>
                        <p>Products are provided "as is" without warranties of any kind, express or implied.</p>
                        <p className="mt-4">NeXera Bio does not guarantee outcomes and is not responsible for medical decisions, treatment results, or downstream use.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Limitation of Liability</h2>
                        <p>To the fullest extent permitted by law, NeXera Bio's total liability shall not exceed the purchase price of the product giving rise to the claim. NeXera Bio shall not be liable for indirect, incidental, consequential, special, or punitive damages.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Intellectual Property</h2>
                        <p>All intellectual property is the exclusive property of NeXera Bio LLC. Authorized distributors may use approved materials solely in accordance with company guidelines.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Account Suspension and Termination</h2>
                        <p>NeXera Bio may suspend or terminate accounts at any time, with or without cause or notice, including for compliance, regulatory, verification, or reputational concerns.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Governing Law and Venue</h2>
                        <p>These Terms are governed by the laws of the State of Delaware. All disputes shall be brought exclusively in state or federal courts located in Delaware.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">12. Contact</h2>
                        <p>NeXera Bio LLC<br />
                            <a href="mailto:info@nexerabio.com" className="text-cyan-600 hover:text-cyan-700">info@nexerabio.com</a><br />
                            <a href="mailto:privacy@nexerabio.com" className="text-cyan-600 hover:text-cyan-700">privacy@nexerabio.com</a></p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
