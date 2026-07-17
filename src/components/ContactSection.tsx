import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { Mail, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';

// Replace with your Formspree Form ID (e.g. 'xknlqylg')
const FORMSPREE_FORM_ID = 'xknlqylg'; 

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    setStatus('submitting');

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-20 border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-24 text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Get In Touch
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Left Column: CTA & Info */}
          <div className="md:col-span-5 text-left space-y-6 sm:space-y-8">
            <FadeIn delay={0.1} y={30} className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide">
                Let&apos;s build something exceptional
              </h3>
              <p className="font-light leading-relaxed text-[#D7E2EA]/70 text-sm sm:text-base md:text-lg">
                I am always open to discussing new projects, creative ideas, or opportunities to collaborate on production-ready systems.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} y={30}>
              <a
                href="mailto:Rajivthakkar6165@gmail.com"
                className="inline-flex items-center gap-3 group text-[#D7E2EA] hover:text-indigo-400 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-full border border-[#D7E2EA]/15 flex items-center justify-center bg-neutral-900/40 group-hover:border-indigo-400/50 group-hover:bg-indigo-950/20 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-semibold">Email Me</div>
                  <div className="text-sm sm:text-base font-medium font-mono">Rajivthakkar6165@gmail.com</div>
                </div>
              </a>
            </FadeIn>
          </div>

          {/* Right Column: Form */}
          <div className="md:col-span-7 w-full">
            <FadeIn delay={0.15} y={30}>
              {status === 'success' ? (
                <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-3xl p-8 text-center space-y-4 flex flex-col items-center">
                  <CheckCircle className="w-16 h-16 text-emerald-400 animate-[bounce_1.5s_infinite]" />
                  <h4 className="text-xl font-bold uppercase tracking-wider text-emerald-300">Message Sent!</h4>
                  <p className="text-sm sm:text-base font-light text-[#D7E2EA]/70 max-w-sm">
                    Thank you for reaching out. I have received your message and will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-6 py-2 border border-emerald-500/30 hover:bg-emerald-500/10 text-emerald-300 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status === 'error' && (
                    <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-4 flex items-center gap-3 text-rose-300">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <p className="text-sm font-light">
                        Oops! Something went wrong. Please try again or email directly.
                      </p>
                    </div>
                  )}

                  <div className="space-y-2 text-left">
                    <label htmlFor="form-name" className="text-xs uppercase tracking-widest font-semibold text-[#D7E2EA]/60 pl-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={status === 'submitting'}
                      className="w-full bg-neutral-900/40 border border-neutral-800/80 rounded-2xl px-5 py-4 text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all duration-300 text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2 text-left">
                    <label htmlFor="form-email" className="text-xs uppercase tracking-widest font-semibold text-[#D7E2EA]/60 pl-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="form-email"
                      required
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === 'submitting'}
                      className="w-full bg-neutral-900/40 border border-neutral-800/80 rounded-2xl px-5 py-4 text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all duration-300 text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2 text-left">
                    <label htmlFor="form-message" className="text-xs uppercase tracking-widest font-semibold text-[#D7E2EA]/60 pl-1">
                      Message
                    </label>
                    <textarea
                      id="form-message"
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={status === 'submitting'}
                      className="w-full bg-neutral-900/40 border border-neutral-800/80 rounded-2xl px-5 py-4 text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all duration-300 text-sm sm:text-base resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full rounded-full text-white font-medium uppercase tracking-widest text-center transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 group cursor-pointer"
                    style={{
                      background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
                      outline: '2px solid white',
                      outlineOffset: '-3px',
                    }}
                  >
                    <span className="block px-8 py-4 text-xs sm:text-sm md:text-base font-bold">
                      {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                    {status !== 'submitting' && (
                      <ArrowRight className="w-4 h-4 text-white -ml-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                    )}
                  </button>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};
