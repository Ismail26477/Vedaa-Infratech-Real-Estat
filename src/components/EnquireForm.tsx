import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";


const EnquireForm = () => {
  const { ref, isVisible } = useScrollAnimation<HTMLFormElement>();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your enquiry! We will get back to you soon.");
    setForm({ firstName: "", lastName: "", mobile: "", email: "", message: "" });
  };

  return (
    <form
      ref={ref}
      onSubmit={handleSubmit}
      className={`space-y-6 ${isVisible ? "animate-fade-up" : "opacity-0"}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="First Name"
          required
          maxLength={100}
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          className="w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        <input
          type="text"
          placeholder="Last Name"
          required
          maxLength={100}
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          className="w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
      </div>
      <input
        type="tel"
        placeholder="Mobile Number (with country code)"
        required
        maxLength={20}
        value={form.mobile}
        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
        className="w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
      />
      <input
        type="email"
        placeholder="Email Address"
        required
        maxLength={255}
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
      />
      <textarea
        placeholder="Your Message"
        rows={4}
        maxLength={1000}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
      />
      <button
        type="submit"
        className="w-full px-8 py-3.5 font-body font-semibold text-sm gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-[1.02]"
      >
        Submit Enquiry
      </button>
    </form>
  );
};

export default EnquireForm;
