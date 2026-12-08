import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_HOURS,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_E164,
  CORE_SERVICES,
} from '../data/solarData';
import { useQuote } from '../context/QuoteContext';
import './Contact.css';

export const Contact: React.FC = () => {
  const { selectedService, setSelectedService, estimatedBill } = useQuote();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('Residential Home');
  const [cityBill, setCityBill] = useState(`₹${estimatedBill.toLocaleString('en-IN')}/mo`);
  const [message, setMessage] = useState('');
  const [whatsappHref, setWhatsappHref] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (fullName.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your full name.' });
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      setFeedback({ type: 'error', text: 'Please enter a valid 10-digit phone number.' });
      return;
    }

    const record = {
      id: `NE-${Date.now()}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      serviceType: selectedService,
      propertyType,
      cityBill: cityBill.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const prev = JSON.parse(localStorage.getItem('narayan_solar_inquiries') || '[]');
      localStorage.setItem('narayan_solar_inquiries', JSON.stringify([record, ...prev].slice(0, 20)));
    } catch {
      // Ignore storage quota errors in private mode
    }

    const waText = `Hi Narayan Enterprises! Quote Request:\nName: ${record.fullName}\nPhone: ${record.phone}\nService: ${record.serviceType}\nCategory: ${record.propertyType}\nCity/Bill: ${record.cityBill}${record.message ? `\nNotes: ${record.message}` : ''}`;
    setWhatsappHref(`https://wa.me/${COMPANY_PHONE_E164}?text=${encodeURIComponent(waText)}`);

    setFeedback({
      type: 'success',
      text: `Thank you, ${record.fullName}! Your request for "${selectedService}" has been saved. Our team will reach out to ${record.phone} shortly.`,
    });
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="contact-page">
      <section className="page-hero-banner">
        <div className="container">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span>Contact Us</span>
            <span className="eyebrow-line" />
          </div>
          <h1 className="section-title">
            Get Your <span className="text-orange">Free Solar Quote</span> Today
          </h1>
          <p className="section-subtitle">
            Share your electricity usage or project details and our solar engineers will prepare a customized site assessment and savings proposal.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container contact-grid">
          <div className="contact-info-card">
            <h3>Talk to Narayan Enterprises</h3>
            <p className="contact-intro">
              Whether you need a residential rooftop system, commercial solar plant, street lighting, or maintenance support, we are ready to help.
            </p>

            <div className="contact-details-list">
              <a href={`tel:+${COMPANY_PHONE_E164}`} className="contact-detail-item">
                <div className="detail-icon detail-icon-orange" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="detail-label">Call Us Directly</span>
                  <strong className="detail-value">{COMPANY_PHONE_DISPLAY}</strong>
                </div>
              </a>

              <a href={`mailto:${COMPANY_EMAIL}`} className="contact-detail-item">
                <div className="detail-icon detail-icon-green" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="detail-label">Email Support</span>
                  <strong className="detail-value">{COMPANY_EMAIL}</strong>
                </div>
              </a>

              <div className="contact-detail-item">
                <div className="detail-icon detail-icon-orange" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="detail-label">Service Region</span>
                  <strong className="detail-value">{COMPANY_ADDRESS}</strong>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon detail-icon-green" aria-hidden="true">
                  <Clock size={20} />
                </div>
                <div>
                  <span className="detail-label">Business Hours</span>
                  <strong className="detail-value">{COMPANY_HOURS}</strong>
                </div>
              </div>
            </div>

            <div className="trust-callout">
              <strong>Zero-Obligation Site Visit</strong>
              <span>Our technical team conducts shadow analysis &amp; structural checks before quoting.</span>
            </div>
          </div>

          <form className="quote-form-card" onSubmit={handleSubmit} noValidate>
            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="contactName">
                  Full Name <span className="req">*</span>
                </label>
                <input
                  id="contactName"
                  type="text"
                  placeholder="e.g. Rajesh Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contactPhone">
                  Phone Number <span className="req">*</span>
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  placeholder="+91-9938488895"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="contactEmail">Email Address</label>
                <input
                  id="contactEmail"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="contactService">
                  Service Required <span className="req">*</span>
                </label>
                <select
                  id="contactService"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                >
                  {CORE_SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="contactProp">Property Category</label>
                <select
                  id="contactProp"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                >
                  <option value="Residential Home">Residential Home</option>
                  <option value="Commercial Building">Commercial Building</option>
                  <option value="Industrial Facility">Industrial Facility</option>
                  <option value="Housing Society / Institution">Housing Society / Institution</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="contactBill">City / Monthly Bill (₹)</label>
                <input
                  id="contactBill"
                  type="text"
                  placeholder="e.g. Soro, Balasore — ₹5,000/mo"
                  value={cityBill}
                  onChange={(e) => setCityBill(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contactMsg">Project Details (Optional)</label>
              <textarea
                id="contactMsg"
                rows={3}
                placeholder="Tell us about your roof area, required kW capacity, or lighting requirements..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-full">
              <span>Request Free Consultation</span>
              <ArrowRight size={18} />
            </button>

            {feedback && (
              <div className={`form-feedback ${feedback.type}`} role="status" aria-live="polite">
                {feedback.type === 'success' && <CheckCircle2 size={18} />}
                <span>{feedback.text}</span>
              </div>
            )}

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-green btn-full btn-sm"
                style={{ marginTop: 10 }}
              >
                <Send size={15} />
                <span>Send Details Directly on WhatsApp</span>
              </a>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};
