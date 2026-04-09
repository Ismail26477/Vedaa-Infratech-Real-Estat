import { useState, useMemo } from "react";
import HeroSection from "@/components/HeroSection";
import heroDubai from "@/assets/hero-dubai.jpg";
import { Calculator, TrendingUp, Home } from "lucide-react";

const currencies = [
  { code: "AED", symbol: "AED", rate: 1 },
  { code: "INR", symbol: "₹", rate: 22.7 },
  { code: "USD", symbol: "$", rate: 0.2723 },
  { code: "AUD", symbol: "A$", rate: 0.42 },
];

const CalculatorPage = () => {
  const [activeTab, setActiveTab] = useState<"emi" | "roi" | "rental">("emi");

  // EMI state
  const [price, setPrice] = useState(2500000);
  const [downPayment, setDownPayment] = useState(20);
  const [tenure, setTenure] = useState(20);
  const [interestRate, setInterestRate] = useState(4.5);
  const [currency, setCurrency] = useState("AED");

  // ROI state
  const [purchasePrice, setPurchasePrice] = useState(2000000);
  const [currentValue, setCurrentValue] = useState(2800000);
  const [holdingYears, setHoldingYears] = useState(5);

  // Rental yield state
  const [propertyValue, setPropertyValue] = useState(2000000);
  const [annualRent, setAnnualRent] = useState(120000);
  const [expenses, setExpenses] = useState(15000);

  const curr = currencies.find((c) => c.code === currency) || currencies[0];

  const formatCurr = (val: number) =>
    `${curr.symbol} ${(val * curr.rate).toLocaleString("en", { maximumFractionDigits: 0 })}`;

  const emi = useMemo(() => {
    const loanAmount = price * (1 - downPayment / 100);
    const monthlyRate = interestRate / 100 / 12;
    const months = tenure * 12;
    if (monthlyRate === 0) return loanAmount / months;
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return emi;
  }, [price, downPayment, tenure, interestRate]);

  const emiTotal = emi * tenure * 12;
  const emiInterest = emiTotal - price * (1 - downPayment / 100);

  const roi = useMemo(() => {
    const profit = currentValue - purchasePrice;
    const totalROI = (profit / purchasePrice) * 100;
    const annualROI = totalROI / holdingYears;
    return { profit, totalROI, annualROI };
  }, [purchasePrice, currentValue, holdingYears]);

  const rental = useMemo(() => {
    const netRent = annualRent - expenses;
    const grossYield = (annualRent / propertyValue) * 100;
    const netYield = (netRent / propertyValue) * 100;
    return { netRent, grossYield, netYield };
  }, [propertyValue, annualRent, expenses]);

  const tabs = [
    { key: "emi" as const, label: "EMI Calculator", icon: Calculator },
    { key: "roi" as const, label: "ROI Calculator", icon: TrendingUp },
    { key: "rental" as const, label: "Rental Yield", icon: Home },
  ];

  const inputClass = "w-full px-4 py-3 bg-input border border-border rounded-sm text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors";
  const labelClass = "block text-sm font-body font-medium text-muted-foreground mb-1";

  return (
    <>
      <HeroSection image={heroDubai} title="Investment Calculator" subtitle="Plan your real estate investment with precision" />

      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto">
          {/* Currency selector */}
          <div className="flex justify-end mb-6">
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="px-4 py-2 border border-border rounded-sm bg-background text-foreground font-body text-sm focus:outline-none focus:border-primary">
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
              ))}
            </select>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-border">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`flex items-center gap-2 px-6 py-3 text-sm font-body font-semibold transition-all border-b-2 -mb-px ${
                  activeTab === t.key
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </div>

          {/* EMI Tab */}
          {activeTab === "emi" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Property Price</label>
                  <input type="number" value={price} onChange={(e) => setPrice(+e.target.value)} className={inputClass} min={0} />
                  <p className="text-xs text-muted-foreground mt-1">{formatCurr(price)}</p>
                </div>
                <div>
                  <label className={labelClass}>Down Payment (%)</label>
                  <input type="range" min={5} max={80} value={downPayment} onChange={(e) => setDownPayment(+e.target.value)} className="w-full accent-primary" />
                  <p className="text-sm text-foreground font-body mt-1">{downPayment}% — {formatCurr(price * downPayment / 100)}</p>
                </div>
                <div>
                  <label className={labelClass}>Loan Tenure (Years)</label>
                  <input type="range" min={1} max={30} value={tenure} onChange={(e) => setTenure(+e.target.value)} className="w-full accent-primary" />
                  <p className="text-sm text-foreground font-body mt-1">{tenure} years</p>
                </div>
                <div>
                  <label className={labelClass}>Interest Rate (% p.a.)</label>
                  <input type="number" value={interestRate} onChange={(e) => setInterestRate(+e.target.value)} className={inputClass} step={0.1} min={0} max={30} />
                </div>
              </div>
              <div className="bg-card p-8 rounded-xl border border-border">
                <h3 className="font-heading font-bold text-foreground text-xl mb-6">Your EMI Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground font-body">Monthly EMI</span>
                    <span className="font-heading font-bold text-primary text-lg">{formatCurr(emi)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground font-body">Loan Amount</span>
                    <span className="font-body font-semibold text-foreground">{formatCurr(price * (1 - downPayment / 100))}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground font-body">Total Interest</span>
                    <span className="font-body font-semibold text-foreground">{formatCurr(emiInterest)}</span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-muted-foreground font-body">Total Payment</span>
                    <span className="font-heading font-bold text-foreground">{formatCurr(emiTotal)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ROI Tab */}
          {activeTab === "roi" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Purchase Price (AED)</label>
                  <input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(+e.target.value)} className={inputClass} min={0} />
                </div>
                <div>
                  <label className={labelClass}>Current / Expected Value (AED)</label>
                  <input type="number" value={currentValue} onChange={(e) => setCurrentValue(+e.target.value)} className={inputClass} min={0} />
                </div>
                <div>
                  <label className={labelClass}>Holding Period (Years)</label>
                  <input type="number" value={holdingYears} onChange={(e) => setHoldingYears(+e.target.value)} className={inputClass} min={1} max={50} />
                </div>
              </div>
              <div className="bg-card p-8 rounded-xl border border-border">
                <h3 className="font-heading font-bold text-foreground text-xl mb-6">ROI Analysis</h3>
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground font-body">Total Profit</span>
                    <span className={`font-heading font-bold text-lg ${roi.profit >= 0 ? "text-green-600" : "text-destructive"}`}>{formatCurr(roi.profit)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground font-body">Total ROI</span>
                    <span className="font-body font-semibold text-foreground">{roi.totalROI.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-muted-foreground font-body">Annualized ROI</span>
                    <span className="font-heading font-bold text-primary text-lg">{roi.annualROI.toFixed(1)}% p.a.</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Rental Yield Tab */}
          {activeTab === "rental" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Property Value (AED)</label>
                  <input type="number" value={propertyValue} onChange={(e) => setPropertyValue(+e.target.value)} className={inputClass} min={0} />
                </div>
                <div>
                  <label className={labelClass}>Annual Rental Income (AED)</label>
                  <input type="number" value={annualRent} onChange={(e) => setAnnualRent(+e.target.value)} className={inputClass} min={0} />
                </div>
                <div>
                  <label className={labelClass}>Annual Expenses (AED)</label>
                  <input type="number" value={expenses} onChange={(e) => setExpenses(+e.target.value)} className={inputClass} min={0} />
                </div>
              </div>
              <div className="bg-card p-8 rounded-xl border border-border">
                <h3 className="font-heading font-bold text-foreground text-xl mb-6">Rental Yield Analysis</h3>
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground font-body">Gross Yield</span>
                    <span className="font-heading font-bold text-primary text-lg">{rental.grossYield.toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground font-body">Net Yield</span>
                    <span className="font-heading font-bold text-foreground text-lg">{rental.netYield.toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-muted-foreground font-body">Net Annual Income</span>
                    <span className="font-body font-semibold text-foreground">{formatCurr(rental.netRent)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CalculatorPage;
