import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function CreateChama() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    contributionFrequency: "monthly" as const,
    contributionAmount: "",
    savingsGoal: "",
    riskProfile: "moderate" as const,
  });

  const createMutation = trpc.chama.create.useMutation({
    onSuccess: (data) => {
      toast.success("Chama created successfully!");
      navigate(`/chama/${data.id}`);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create chama");
      setIsSubmitting(false);
    },
  });

  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.name.trim()) {
      toast.error("Chama name is required");
      setIsSubmitting(false);
      return;
    }

    if (!formData.contributionAmount) {
      toast.error("Contribution amount is required");
      setIsSubmitting(false);
      return;
    }

    try {
      await createMutation.mutateAsync({
        name: formData.name,
        description: formData.description || undefined,
        contributionFrequency: formData.contributionFrequency,
        contributionAmount: Math.round(parseFloat(formData.contributionAmount) * 100),
        savingsGoal: formData.savingsGoal ? Math.round(parseFloat(formData.savingsGoal) * 100) : undefined,
        riskProfile: formData.riskProfile,
      });
    } catch (error) {
      console.error("Error creating chama:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button variant="outline" onClick={() => navigate("/dashboard")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-slate-900">Create a New Chama</h1>
          <p className="text-slate-600 mt-1">Set up your group savings and investment platform</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Chama Details</CardTitle>
            <CardDescription>
              Provide information about your chama group
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-base font-semibold">
                    Chama Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g., Nairobi Traders Group"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-base font-semibold">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your chama's purpose and goals..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="mt-2"
                    rows={4}
                  />
                </div>
              </div>

              {/* Contribution Settings */}
              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Contribution Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="frequency" className="text-base font-semibold">
                      Contribution Frequency *
                    </Label>
                    <Select
                      value={formData.contributionFrequency}
                      onValueChange={(value: any) =>
                        setFormData({ ...formData, contributionFrequency: value })
                      }
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="biweekly">Bi-weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="annual">Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="amount" className="text-base font-semibold">
                      Contribution Amount (KES) *
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="e.g., 1000"
                      value={formData.contributionAmount}
                      onChange={(e) =>
                        setFormData({ ...formData, contributionAmount: e.target.value })
                      }
                      className="mt-2"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>
              </div>

              {/* Goals & Risk */}
              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Goals & Risk Profile</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="goal" className="text-base font-semibold">
                      Savings Goal (KES)
                    </Label>
                    <Input
                      id="goal"
                      type="number"
                      placeholder="e.g., 100000"
                      value={formData.savingsGoal}
                      onChange={(e) =>
                        setFormData({ ...formData, savingsGoal: e.target.value })
                      }
                      className="mt-2"
                      step="0.01"
                      min="0"
                    />
                  </div>

                  <div>
                    <Label htmlFor="risk" className="text-base font-semibold">
                      Risk Profile *
                    </Label>
                    <Select
                      value={formData.riskProfile}
                      onValueChange={(value: any) =>
                        setFormData({ ...formData, riskProfile: value })
                      }
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conservative">
                          Conservative (Low risk, stable returns)
                        </SelectItem>
                        <SelectItem value="moderate">
                          Moderate (Balanced approach)
                        </SelectItem>
                        <SelectItem value="aggressive">
                          Aggressive (High growth potential)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Info Box */}
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                <p className="text-sm text-teal-900">
                  <strong>Note:</strong> You will be set as the admin of this chama. You can invite other members and manage the group settings after creation.
                </p>
              </div>

              {/* Submit */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Chama"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

