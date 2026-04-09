import { useState } from "react";
import { X, Download } from "lucide-react";

interface BrochureModalProps {
  projectTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

const BrochureModal = ({ projectTitle, isOpen, onClose }: BrochureModalProps) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend API
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "" });
    }, 2000);
  };

  const inputClass = "w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-background border border-border rounded-xl p-8 max-w-md w-full shadow-2xl animate-fade-up">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <Download className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-heading font-bold text-foreground mb-2">Thank You!</h3>
            <p className="text-muted-foreground font-body text-sm">
              The brochure for {projectTitle} will be sent to your email shortly.
            </p>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-heading font-bold text-foreground mb-2">
              Download Brochure
            </h3>
            <p className="text-sm text-muted-foreground font-body mb-6">
              Fill in your details to receive the {projectTitle} brochure.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                maxLength={20}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
              />
              <button
                type="submit"
                className="w-full px-6 py-3.5 font-body font-semibold text-sm gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Brochure
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BrochureModal;
