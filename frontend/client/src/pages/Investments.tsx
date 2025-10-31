import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { ArrowLeft, TrendingUp, Loader2, Filter } from "lucide-react";
import { formatCurrency, formatPercentage, formatDate } from "@/lib/utils";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Investments() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [selectedType, setSelectedType] = useState<string>("");

  const { data: instruments, isLoading } = trpc.investment.getInstruments.useQuery(
    { type: selectedType || undefined },
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  const instrumentTypes = [
    { value: "tbill", label: "T-Bills" },
    { value: "bond", label: "Bonds" },
    { value: "unitTrust", label: "Unit Trusts" },
    { value: "stock", label: "Stocks" },
    { value: "sacco", label: "SACCO Funds" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button variant="outline" onClick={() => navigate("/dashboard")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-slate-900">Investment Opportunities</h1>
          <p className="text-slate-600 mt-1">Explore available investment instruments for your chama</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter */}
        <div className="mb-6 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-600" />
            <span className="text-sm font-medium text-slate-600">Filter by type:</span>
          </div>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Types</SelectItem>
              {instrumentTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Instruments Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 text-teal-600 animate-spin" />
          </div>
        ) : instruments && instruments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {instruments.map((instrument) => (
              <Card key={instrument.id} className="hover:shadow-lg transition">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{instrument.name}</CardTitle>
                      <CardDescription>{instrument.issuer}</CardDescription>
                    </div>
                    <span className="px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-700 capitalize">
                      {instrument.type}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Yield */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Current Yield
                    </span>
                    <span className="font-semibold text-teal-600">
                      {formatPercentage((instrument.currentYield || 0) / 100)}
                    </span>
                  </div>

                  {/* Liquidity */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Liquidity</span>
                    <span className="text-sm font-medium text-slate-900 capitalize">
                      {instrument.liquidity}
                    </span>
                  </div>

                  {/* Risk Level */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Risk Level</span>
                    <span className={`text-sm font-medium capitalize ${
                      instrument.riskLevel === 'low' ? 'text-emerald-600' :
                      instrument.riskLevel === 'medium' ? 'text-amber-600' :
                      'text-red-600'
                    }`}>
                      {instrument.riskLevel}
                    </span>
                  </div>

                  {/* Min Investment */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Min Investment</span>
                    <span className="text-sm font-medium text-slate-900">
                      {formatCurrency(instrument.minInvestment)}
                    </span>
                  </div>

                  {/* Maturity */}
                  {instrument.maturityDate && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Maturity</span>
                      <span className="text-sm font-medium text-slate-900">
                        {formatDate(instrument.maturityDate)}
                      </span>
                    </div>
                  )}

                  {/* Description */}
                  {instrument.description && (
                    <p className="text-xs text-slate-600 pt-2 border-t border-slate-200">
                      {instrument.description}
                    </p>
                  )}

                  {/* Action */}
                  <Button className="w-full bg-teal-600 hover:bg-teal-700 mt-4">
                    Invest Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <TrendingUp className="h-12 w-12 text-slate-400 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No Instruments Available</h3>
              <p className="text-slate-600 text-center">
                No investment instruments match your filter. Try selecting a different type.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Info Section */}
        <Card className="mt-8 bg-teal-50 border-teal-200">
          <CardHeader>
            <CardTitle className="text-base">Investment Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-teal-900">
            <p>• <strong>Diversify:</strong> Spread investments across different instruments to reduce risk</p>
            <p>• <strong>Consider Liquidity:</strong> Balance between high-yield long-term investments and liquid short-term options</p>
            <p>• <strong>Review Regularly:</strong> Monitor your investments and adjust based on market conditions</p>
            <p>• <strong>Ask MaliBot:</strong> Get personalized recommendations from our AI advisor</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

