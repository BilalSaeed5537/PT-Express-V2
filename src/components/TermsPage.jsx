import React from 'react';
import { useTranslation } from 'react-i18next';

const TermsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-slate-100 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-gray-900 mb-4">
            Terms & Conditions
          </h1>
          <p className="text-gray-600 text-lg">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to PT-EXPRESS. These Terms and Conditions govern your use of our logistics and shipping services. 
              By accessing or using our services, you agree to be bound by these terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Service Description</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              PT-EXPRESS provides comprehensive logistics solutions including but not limited to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>International and domestic shipping services</li>
              <li>Package tracking and monitoring</li>
              <li>Warehousing and distribution</li>
              <li>Customs clearance assistance</li>
              <li>Supply chain management solutions</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Responsibilities</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              As a user of our services, you agree to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>Provide accurate and complete information for all shipments</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Ensure proper packaging of all items</li>
              <li>Declare all prohibited or restricted items</li>
              <li>Pay all applicable fees and charges in a timely manner</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Prohibited Items</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The following items are strictly prohibited from shipment:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>Hazardous materials and explosives</li>
              <li>Illegal drugs and substances</li>
              <li>Weapons and ammunition</li>
              <li>Counterfeit goods</li>
              <li>Perishable items without proper authorization</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Liability and Insurance</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              PT-EXPRESS liability is limited to the declared value of the shipment or the actual value, whichever is lower. 
              We recommend purchasing additional insurance for high-value items. We are not liable for:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>Delays caused by customs, weather, or force majeure events</li>
              <li>Damage resulting from improper packaging</li>
              <li>Loss or damage to prohibited items</li>
              <li>Indirect or consequential damages</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Payment Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              All charges must be paid in accordance with the agreed payment terms. Failure to pay may result in:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>Suspension of services</li>
              <li>Withholding of shipments</li>
              <li>Legal action to recover outstanding amounts</li>
              <li>Additional late payment fees</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Privacy and Data Protection</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We are committed to protecting your privacy. All personal information is handled in accordance with our 
              Privacy Policy and applicable data protection laws.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Dispute Resolution</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Any disputes arising from these terms shall be resolved through:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>Good faith negotiations between parties</li>
              <li>Mediation if negotiations fail</li>
              <li>Arbitration in accordance with applicable laws</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Modifications</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              PT-EXPRESS reserves the right to modify these terms at any time. Changes will be effective upon posting 
              to our website. Continued use of our services constitutes acceptance of modified terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For questions regarding these Terms & Conditions, please contact us at:
            </p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <p className="text-gray-700 mb-2"><strong>Email:</strong> legal@pt-express.com</p>
              <p className="text-gray-700 mb-2"><strong>Phone:</strong> +966 XX XXX XXXX</p>
              <p className="text-gray-700"><strong>Address:</strong> Riyadh, Saudi Arabia</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
