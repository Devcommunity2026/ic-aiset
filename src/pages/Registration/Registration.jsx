import React from 'react'
import Nav from '../../components/layout/Navbar/Navbar'
import Footer from '../../components/layout/Footer/Footer'
import PageHeader from '../../components/common/PageHeader'
import '../../components/common/PageHeader.css'
import './Registration.css'
import ImportantDates from '../../components/common/ImportantDates'
import { registrationFees, attendeeRegistrationFees, registrationUrl } from '../../data/data'
import { CONFIG } from '../../constants/config'
import { useRegistration } from '../../context'

function Register() {
    const { setIsRegModalOpen } = useRegistration();

    const handlePaymentClick = (e) => {
        if (!CONFIG.REGISTRATION_ENABLED) {
            e.preventDefault();
            setIsRegModalOpen(true);
        }
    };

    return (
        <>
            <Nav />

            <PageHeader
                eyebrow="Attend & Present"
                title="Registration & Fees"
                desc="Review Early-Bird and Regular registration charges, verify key deadlines, and complete your payment through the official portal."
            />

            <div className="page-body">
                <div className="page-container">

                    {/* Important Dates Container */}
                    <div className="reg-dates-section">
                        <ImportantDates />
                    </div>

                    {/* Registration Charges */}
                    <div className="reg-section-card">
                        <div className="reg-section-header">
                            <span className="page-section-eyebrow">Pricing Table</span>
                            <h2 className="page-section-heading bodyFont2">Registration Charges</h2>
                            <span className="page-section-bar" />
                        </div>

                        <div className="reg-alert-box">
                            <div className="reg-alert-icon">
                                <i className="fa-solid fa-circle-info"></i>
                            </div>
                            <div className="reg-alert-content">
                                <h4 className="reg-alert-title font-heading">Registration Guidelines</h4>
                                <p className="reg-alert-desc">
                                    At least one author should complete paid registration for the paper to be included in the final presentation schedule. Co-authors who wish to attend should register separately, as applicable.
                                </p>
                            </div>
                        </div>

                        <div className="reg-table-wrapper">
                            <table className="registerTable">
                                <thead>
                                    <tr>
                                        <th className="table-col-particulars font-heading">Participant Category</th>
                                        <th className="table-col-ind text-center font-heading">Early-Bird Registration<br /><span style={{ fontSize: '0.7rem', fontWeight: 500, opacity: 0.85 }}>(Till 28 Dec 2026)</span></th>
                                        <th className="table-col-int text-center font-heading">Regular Registration<br /><span style={{ fontSize: '0.7rem', fontWeight: 500, opacity: 0.85 }}>(Till 10 Jan 2027)</span></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {registrationFees.map((fee, index) => (
                                        <tr key={index}>
                                            <td className="fee-category font-heading">{fee.category}</td>
                                            <td className="fee-charge fee-charge--indian text-center">{fee.earlyBird}</td>
                                            <td className="fee-charge fee-charge--international text-center">{fee.regular}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* CTA button */}
                        <div className="reg-cta-wrapper">
                            <a
                                href={CONFIG.REGISTRATION_ENABLED ? registrationUrl : "#"}
                                target={CONFIG.REGISTRATION_ENABLED ? "_blank" : undefined}
                                rel={CONFIG.REGISTRATION_ENABLED ? "noopener noreferrer" : undefined}
                                onClick={handlePaymentClick}
                            >
                                <button className="page-btn page-btn--primary reg-pay-btn">
                                    Register &amp; Pay Here
                                </button>
                            </a>
                        </div>
                    </div>

                    {/* Registration for Attendees (renders only if populated) */}
                    {attendeeRegistrationFees && attendeeRegistrationFees.length > 0 && (
                        <div className="reg-section-card">
                            <div className="reg-section-header">
                                <span className="page-section-eyebrow">Pricing Table</span>
                                <h2 className="page-section-heading bodyFont2">Registration for Attendees</h2>
                                <span className="page-section-bar" />
                            </div>

                            <div className="reg-table-wrapper">
                                <table className="registerTable">
                                    <thead>
                                        <tr>
                                            <th className="table-col-particulars font-heading">Particulars</th>
                                            <th className="table-col-ind text-center font-heading">Charges for Indians</th>
                                            <th className="table-col-int text-center font-heading">Charges for International</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {attendeeRegistrationFees.map((fee, index) => (
                                            <tr key={index}>
                                                <td className="fee-category font-heading">{fee.category}</td>
                                                <td className="fee-charge fee-charge--indian text-center">{fee.indian}</td>
                                                <td className="fee-charge fee-charge--international text-center">{fee.international}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Payment Details Container */}
                    <div className="reg-section-card reg-payment-card">
                        <div className="reg-section-header">
                            <span className="page-section-eyebrow">Official Portal</span>
                            <h2 className="page-section-heading bodyFont2">Online Registration &amp; Payment</h2>
                            <span className="page-section-bar" />
                        </div>

                        <div className="payment-details-panel">
                            <h3 className="payment-panel-title font-heading">Official University Payment Gateway</h3>
                            <p className="payment-panel-desc">
                                Complete your conference registration securely via the official Medicaps University online payment portal. Click the link below to proceed directly to registration and fee payment.
                            </p>

                            <div className="gateway-target-box">
                                <div className="gateway-icon-wrap">
                                    <i className="fa-solid fa-credit-card"></i>
                                </div>
                                <div className="gateway-target-details">
                                    <span className="gateway-label">Official Registration Link</span>
                                    <a
                                        href={CONFIG.REGISTRATION_ENABLED ? registrationUrl : "#"}
                                        className="gateway-link"
                                        target={CONFIG.REGISTRATION_ENABLED ? "_blank" : undefined}
                                        rel={CONFIG.REGISTRATION_ENABLED ? "noopener noreferrer" : undefined}
                                        onClick={handlePaymentClick}
                                    >
                                        Medicaps University Registration Portal
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </>
    )
}

export default Register;
