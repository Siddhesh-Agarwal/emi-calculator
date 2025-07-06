import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator, IndianRupee, TrendingUp, Clock, Trash2 } from "lucide-react";

interface EMIResult {
  emi: number;
  totalAmount: number;
  totalInterest: number;
}

export default function App() {
  const [principal, setPrincipal] = useState<string>("");
  const [rate, setRate] = useState<string>("");
  const [timePeriod, setTimePeriod] = useState<string>("");
  const [result, setResult] = useState<EMIResult | null>(null);

  // Format number with commas
  const formatWithCommas = (value: string) => {
    const numericValue = value.replace(/,/g, '');
    if (numericValue === '') return '';
    return parseInt(numericValue).toLocaleString('en-IN');
  };

  // Handle principal amount input with comma formatting
  const handlePrincipalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value.replace(/,/g, '');
    if (inputValue === '' || /^\d+$/.test(inputValue)) {
      setPrincipal(inputValue);
    }
  };

  const calculateEMI = () => {
    const P = parseFloat(principal);
    const R = parseFloat(rate) / 12 / 100; // Monthly interest rate
    const N = parseFloat(timePeriod) * 12; // Total months

    if (P <= 0 || R <= 0 || N <= 0) {
      alert("Please enter valid positive values for all fields");
      return;
    }

    // EMI Formula: [P × R × (1+R)^N] / [(1+R)^N - 1]
    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalAmount = emi * N;
    const totalInterest = totalAmount - P;

    setResult({
      emi: Math.round(emi),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest),
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const clearAll = () => {
    setPrincipal("");
    setRate("");
    setTimePeriod("");
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Calculator className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-primary">
            EMI Calculator
          </h1>
        </div>
        <p className="text-muted-foreground">
          Calculate your Equated Monthly Installment for loans and mortgages
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card className="shadow-[var(--shadow-card)] bg-gradient-to-br from-card to-muted">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5 text-primary" />
              Loan Details
            </CardTitle>
            <CardDescription>
              Enter your loan information to calculate EMI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="principal">Principal Amount (₹)</Label>
              <Input
                id="principal"
                type="text"
                placeholder="e.g., 5,00,000"
                value={formatWithCommas(principal)}
                onChange={handlePrincipalChange}
                className="shadow-[var(--shadow-input)]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rate">Annual Interest Rate (%)</Label>
              <Input
                id="rate"
                type="number"
                step="0.01"
                placeholder="e.g., 8.5"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="shadow-[var(--shadow-input)]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timePeriod">Loan Tenure (Years)</Label>
              <Input
                id="timePeriod"
                type="number"
                placeholder="e.g., 20"
                value={timePeriod}
                onChange={(e) => setTimePeriod(e.target.value)}
                className="shadow-[var(--shadow-input)]"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={calculateEMI}
                className="flex-1 shadow-[var(--shadow-button)] hover:shadow-lg transition-all duration-200"
              >
                <Calculator className="h-4 w-4 mr-2" />
                Calculate EMI
              </Button>
              <Button variant="destructive" onClick={clearAll}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <Card className="shadow-[var(--shadow-card)] bg-gradient-to-br from-card to-muted">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              EMI Breakdown
            </CardTitle>
            <CardDescription>
              Your loan payment summary
            </CardDescription>
          </CardHeader>
          <CardContent>
            {result ? (
              <div className="space-y-6">
                <div className="p-4 bg-accent/10 rounded-lg border border-primary/20">
                  <div className="text-sm text-muted-foreground mb-1">Monthly EMI</div>
                  <div className="text-3xl font-bold text-primary">
                    {formatCurrency(result.emi)}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                    <div className="text-base text-muted-foreground mb-2 font-medium">Principal Amount</div>
                    <div className="text-xl font-bold text-success">
                      {formatCurrency(parseFloat(principal || "0"))}
                    </div>
                  </div>

                  <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                    <div className="text-base text-muted-foreground mb-2 font-medium">Total Interest</div>
                    <div className="text-xl font-bold text-warning">
                      {formatCurrency(result.totalInterest)}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        Total Amount Payable
                      </span>
                    </div>
                    <span className="text-lg font-semibold">
                      {formatCurrency(result.totalAmount)}
                    </span>
                  </div>
                </div>

                <ul className="text-xs text-muted-foreground pt-2 border-t list-item list-inside">
                  <li>EMI calculation is based on reducing balance method</li>
                  <li>This is an estimate and actual EMI may vary based on lender terms</li>
                </ul>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Calculator className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Enter loan details and click "Calculate EMI" to see results</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
