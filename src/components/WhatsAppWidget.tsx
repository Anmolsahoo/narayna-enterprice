import React, { useEffect, useRef, useState } from 'react';
import { MessageSquareText, Send, Sparkles, X } from 'lucide-react';
import { COMPANY_PHONE_DISPLAY, COMPANY_PHONE_E164 } from '../data/solarData';
import './WhatsAppWidget.css';

interface WhatsAppTemplate {
  id: string;
  label: string;
  text: string;
}

const WHATSAPP_TEMPLATES: WhatsAppTemplate[] = [
  {
    id: 'rooftop-quote',
    label: 'Rooftop Solar Quote',
    text: 'Hi Narayan Enterprises! I would like a free quote and site visit for a Rooftop Solar Installation.',
  },
  {
    id: 'subsidy-info',
    label: 'PM Surya Ghar Subsidy',
    text: 'Hi Narayan Enterprises! Please share details on residential solar system pricing and PM Surya Ghar subsidy eligibility.',
  },
  {
    id: 'street-water',
    label: 'Street Light / Water Heater',
    text: 'Hi Narayan Enterprises! I am interested in Solar Street Lighting / Solar Water Heating solutions. Please share specs.',
  },
  {
    id: 'amc-service',
    label: 'Maintenance / AMC',
    text: 'Hi Narayan Enterprises! I would like to schedule solar panel maintenance / AMC support for an existing plant.',
  },
];

const WhatsAppBrandIcon: React.FC<{ size?: number }> = ({ size = 25 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29.05l6.82-1.79a12.76 12.76 0 0 0 6.09 1.54h.01c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.81-12.8zm7.44 18.18c-.31.88-1.82 1.68-2.51 1.79-.64.1-1.45.14-2.34-.15-.54-.17-1.23-.4-2.12-.78-3.73-1.61-6.17-5.37-6.36-5.62-.19-.25-1.52-2.02-1.52-3.85 0-1.83.96-2.73 1.3-3.1.34-.37.74-.46.99-.46.25 0 .49 0 .71.01.23.01.53-.09.83.63.31.74 1.05 2.57 1.14 2.75.09.19.15.4.03.65-.12.25-.18.4-.37.62-.19.22-.39.49-.56.66-.19.19-.38.39-.16.76.22.37.96 1.59 2.07 2.57 1.42 1.27 2.62 1.66 2.99 1.85.37.19.59.15.81-.09.22-.25.93-1.08 1.18-1.45.25-.37.49-.31.83-.19.34.12 2.16 1.02 2.53 1.2.37.19.62.28.71.43.09.16.09.9-.22 1.78z" />
  </svg>
);

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(WHATSAPP_TEMPLATES[0].id);
  const [messageText, setMessageText] = useState(WHATSAPP_TEMPLATES[0].text);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const trimmed = messageText.trim() || WHATSAPP_TEMPLATES[0].text;
  const whatsappUrl = `https://wa.me/${COMPANY_PHONE_E164}?text=${encodeURIComponent(trimmed)}`;

  return (
    <div className="wp-widget-root" ref={rootRef}>
      {isOpen && (
        <section className="wp-chat-panel" role="dialog" aria-label="WhatsApp Solar Helpdesk">
          <header className="wp-panel-header">
            <div className="wp-panel-brand">
              <div className="wp-panel-avatar">
                <span>NE</span>
                <span className="wp-online-dot" aria-hidden="true" />
              </div>
              <div>
                <strong>Narayan Solar Desk</strong>
                <span>{COMPANY_PHONE_DISPLAY} &bull; Quick Reply</span>
              </div>
            </div>
            <button
              type="button"
              className="wp-panel-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp panel"
            >
              <X size={18} />
            </button>
          </header>

          <div className="wp-panel-body">
            <div className="wp-incoming-bubble">
              <span className="wp-bubble-tag">
                <Sparkles size={12} />
                <span>Solar Consultation</span>
              </span>
              <p>
                Namaste! Choose a quick topic below or write your own message to connect directly with our solar team on WhatsApp.
              </p>
            </div>

            <div className="wp-templates-wrap">
              <div className="wp-templates-label">
                <MessageSquareText size={13} />
                <span>Quick Templates</span>
              </div>
              <div className="wp-template-chips">
                {WHATSAPP_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    className={`wp-template-chip ${selectedId === tpl.id ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedId(tpl.id);
                      setMessageText(tpl.text);
                    }}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="wp-panel-composer">
            <label htmlFor="wp-message-input" className="wp-composer-label">
              Your WhatsApp Message
            </label>
            <textarea
              id="wp-message-input"
              rows={3}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
            />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wp-send-btn"
            >
              <Send size={15} />
              <span>Send Message on WhatsApp</span>
            </a>
          </div>
        </section>
      )}

      <button
        type="button"
        className={`wp-float-btn ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? <X size={24} /> : <WhatsAppBrandIcon size={25} />}
      </button>
    </div>
  );
};
