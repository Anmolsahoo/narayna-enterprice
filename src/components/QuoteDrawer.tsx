import React, { useEffect, useState } from 'react';
import { X, ArrowRight, CheckCircle2, Phone, Send } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';
import { COMPANY_PHONE_DISPLAY, COMPANY_PHONE_E164, CORE_SERVICES } from '../data/solarData';
import './QuoteDrawer.css';

export const QuoteDrawer: React.FC = () => {
  const { isQuoteDrawerOpen, closeQuoteDrawer, selectedService, setSelectedService, estimatedBill } = useQuote();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [whatsappHref, setWhatsappHref] = useState('');

  useEffect(() => {
    if (!isQuoteDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuoteDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isQuoteDrawerOpen, closeQuoteDrawer]);

  if (!isQuoteDrawerOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedMsg('');

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    const billCity = city.trim() || `Est. ₹${estimatedBill.toLocaleString('en-IN')}/mo`;
    const record = {
      id: `NE-${Date.now()}`,
      fullName: name.trim(),
      phone: phone.trim(),
      serviceType: selectedService,
      cityBill: billCity,
      message: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const prev = JSON.parse(localStorage.getItem('narayan_solar_inquiries') || '[]');
      localStorage.setItem('narayan_solar_inquiries', JSON.stringify([record, ...prev].slice(0, 20)));
    } catch {
      // Ignore storage quota errors in private mode
    }

    const waText = `Hi Narayan Enterprises! Quote Request:\nName: ${record.fullName}\nPhone: ${record.phone}\nService: ${record.serviceType}\nCity/Bill: ${record.cityBill}${record.message ? `\nNotes: ${record.message}` : ''}`;
    setWhatsappHref(`https://wa.me/${COMPANY_PHONE_E164}?text=${encodeURIComponent(waText)}`);

    setSubmittedMsg(
      `Thank you, ${record.fullName}! Your quote request for "${selectedService}" is saved. You can also send it directly on WhatsApp below.`
    );
    setName('');
    setPhone('');
    setCity('');
    setNotes('');
  };

  return (
    <div className="quote-drawer-backdrop" onClick={closeQuoteDrawer}>
      <aside
        className="quote-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Request a Free Solar Quote"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="qd-header">
          <div>
            <span className="qd-eyebrow">Free Site Assessment</span>
            <h2>Get Your Solar Quote</h2>
          </div>
          <button type="button" className="qd-close-btn" onClick={closeQuoteDrawer} aria-label="Close quote drawer">
            <X size={20} />
          </button>
        </div>

        <form className="qd-form" onSubmit={handleSubmit} noValidate>
          <div className="qd-field">
            <label htmlFor="qd-service">Service Needed</label>
            <select
              id="qd-service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              {CORE_SERVICES.map((svc) => (
                <option key={svc.id} value={svc.title}>
                  {svc.title}
                </option>
              ))}
              <option value="Commercial / Industrial Solar">Commercial / Industrial Solar</option>
            </select>
          </div>

          <div className="qd-field">
            <label htmlFor="qd-name">Full Name *</label>
            <input
              id="qd-name"
              type="text"
              placeholder="e.g. Rajesh Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="qd-field">
            <label htmlFor="qd-phone">Phone / WhatsApp Number *</label>
            <input
              id="qd-phone"
              type="tel"
              placeholder="+91-9938488895"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="qd-field">
            <label htmlFor="qd-city">City &amp; Monthly Electricity Bill</label>
            <input
              id="qd-city"
              type="text"
              placeholder={`e.g. Soro, Balasore — ₹${estimatedBill.toLocaleString('en-IN')}/mo`}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div className="qd-field">
            <label htmlFor="qd-notes">Notes (Optional)</label>
            <textarea
              id="qd-notes"
              rows={2}
              placeholder="Roof area, kW requirement, or preferred visit time..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {errorMsg && <p className="qd-feedback error">{errorMsg}</p>}
          {submittedMsg && (
            <div className="qd-feedback success">
              <CheckCircle2 size={18} />
              <span>{submittedMsg}</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg btn-full">
            <span>Request Free Quote</span>
            <ArrowRight size={17} />
          </button>

          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline-green btn-full btn-sm">
              <Send size={15} />
              <span>Send Details on WhatsApp</span>
            </a>
          )}

          <a href={`tel:+${COMPANY_PHONE_E164}`} className="qd-call-link">
            <Phone size={15} />
            <span>Or call directly: {COMPANY_PHONE_DISPLAY}</span>
          </a>
        </form>
      </aside>
    </div>
  );
};
