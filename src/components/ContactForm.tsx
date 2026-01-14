import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

interface ContactFormProps {
  formRef: React.RefObject<HTMLDivElement>;
}

const ContactForm = ({ formRef }: ContactFormProps) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        opacity: 0.6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await fetch('/api/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(formData)});

    // In production, this would send to partners@afifluxuryestates.com
    
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <div ref={formRef} className="glass-panel-glow rounded-sm p-8 md:p-16 max-w-2xl mx-auto relative">
        <div
          ref={glowRef}
          className="absolute -inset-1 rounded-sm opacity-0"
          style={{
            background: 'linear-gradient(135deg, hsla(43, 56%, 58%, 0.3), transparent)',
            filter: 'blur(20px)',
          }}
        />
        <div className="relative z-10 text-center py-12">
          <div className="w-20 h-20 mx-auto mb-8 rounded-full flex items-center justify-center border border-gold/30">
            <svg
              className="w-10 h-10 text-gold"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="font-display text-3xl md:text-4xl text-gold mb-6 tracking-wide">
            Thank You
          </h3>
          <p className="font-body text-foreground/80 text-lg tracking-wide leading-relaxed max-w-md mx-auto">
            A luxury property advisor will contact you shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={formRef} className="glass-panel-glow rounded-sm p-8 md:p-16 max-w-2xl mx-auto relative">
      {/* Animated glow effect */}
      <div
        ref={glowRef}
        className="absolute -inset-1 rounded-sm opacity-0"
        style={{
          background: 'linear-gradient(135deg, hsla(43, 56%, 58%, 0.3), transparent)',
          filter: 'blur(20px)',
        }}
      />

      <div className="relative z-10">
        {/* Form header */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.4em] text-gold/60 mb-4 font-body">
            Private Inquiry
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground tracking-wide mb-4">
            Contact Us
          </h2>
          <div className="w-16 h-px bg-gold/40 mx-auto" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="luxury-input text-base md:text-lg"
            />
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="luxury-input text-base md:text-lg"
            />
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="luxury-input text-base md:text-lg resize-none"
            />
          </div>

          <div className="pt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="luxury-button w-full rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="flex items-center justify-center gap-3">
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Processing
                  </>
                ) : (
                  'Send Inquiry'
                )}
              </span>
            </button>
          </div>
        </form>

        {/* Privacy note */}
        <p className="text-center text-xs text-muted-foreground mt-8 tracking-wide">
          Your information is handled with the utmost discretion.
        </p>
      </div>
    </div>
  );
};

export default ContactForm;
