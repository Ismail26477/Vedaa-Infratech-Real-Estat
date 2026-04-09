import { useState, useMemo } from "react";
import { ArrowRightLeft } from "lucide-react";

const RATES: Record<string, { symbol: string; rate: number; label: string }> = {
  INR: { symbol: "₹", rate: 22.7, label: "Indian Rupee" },
  USD: { symbol: "$", rate: 0.272, label: "US Dollar" },
  GBP: { symbol: "£", rate: 0.215, label: "British Pound" },
  AUD: { symbol: "A$", rate: 0.42, label: "Australian Dollar" },
};

interface CurrencyConverterProps {
  defaultAed?: number;
}

const CurrencyConverter = ({ defaultAed = 1000000 }: CurrencyConverterProps) => {
  const [aedAmount, setAedAmount] = useState(defaultAed);
  const [selectedCurrency, setSelectedCurrency] = useState("INR");

  const converted = useMemo(() => {
    const r = RATES[selectedCurrency];
    return (aedAmount * r.rate).toLocaleString("en-US", {
      maximumFractionDigits: 0,
    });
  }, [aedAmount, selectedCurrency]);

  const r = RATES[selectedCurrency];

  return (
    <div className="p-5 bg-background rounded-xl border border-border">
      <div className="flex items-center gap-2 mb-4">
        <ArrowRightLeft className="w-5 h-5 text-primary" />
        <h4 className="font-heading font-semibold text-foreground text-sm">
          Currency Converter
        </h4>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1 block">
            Amount (AED)
          </label>
          <input
            type="number"
            value={aedAmount}
            onChange={(e) => setAedAmount(Number(e.target.value))}
            className="w-full h-10 rounded-md border border-input bg-card px-3 text-sm font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1 block">
            Convert To
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {Object.keys(RATES).map((code) => (
              <button
                key={code}
                onClick={() => setSelectedCurrency(code)}
                className={`py-2 text-xs font-body font-semibold rounded-md transition-all ${
                  selectedCurrency === code
                    ? "gold-gradient text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <p className="text-xs text-muted-foreground font-body mb-1">
            Estimated Value ({r.label})
          </p>
          <p className="text-xl font-heading font-bold text-primary">
            {r.symbol} {converted}
          </p>
          <p className="text-[10px] text-muted-foreground/60 font-body mt-1">
            *Indicative rates. Actual rates may vary.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
