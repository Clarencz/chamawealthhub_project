import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useLocation, useRoute } from "wouter";
import { ArrowLeft, Plus, Users, Wallet, TrendingUp, Loader2 } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function ChamaDetail() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [match, params] = useRoute("/chama/:id");
  const chamaId = params?.id ? parseInt(params.id) : null;

  const { data: chama, isLoading: chamaLoading } = trpc.chama.getById.useQuery(
    { id: chamaId! },
    { enabled: isAuthenticated && !!chamaId }
  );

  const { data: wallet } = trpc.chama.getWallet.useQuery(
    { chamaId: chamaId! },
    { enabled: isAuthenticated && !!chamaId }
  );

  const { data: members } = trpc.chama.getMembers.useQuery(
    { chamaId: chamaId! },
    { enabled: isAuthenticated && !!chamaId }
  );

  const { data: contributions } = trpc.chama.getContributions.useQuery(
    { chamaId: chamaId! },
    { enabled: isAuthenticated && !!chamaId }
  );

  const { data: investments } = trpc.chama.getInvestments.useQuery(
    { chamaId: chamaId! },
    { enabled: isAuthenticated && !!chamaId }
  );

  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  if (chamaLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-teal-600 animate-spin" />
      </div>
    );
  }

  if (!chama) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="outline" onClick={() => navigate("/dashboard")} className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-slate-600">Chama not found</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button variant="outline" onClick={() => navigate("/dashboard")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{chama.name}</h1>
              <p className="text-slate-600 mt-1">{chama.description}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Edit</Button>
              <Button className="bg-teal-600 hover:bg-teal-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Member
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {formatCurrency(wallet?.balance)}
              </div>
              <p className="text-xs text-slate-500 mt-1">Total funds</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Invested</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-teal-600">
                {formatCurrency(wallet?.investedAmount)}
              </div>
              <p className="text-xs text-slate-500 mt-1">In active investments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Idle</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">
                {formatCurrency(wallet?.idleAmount)}
              </div>
              <p className="text-xs text-slate-500 mt-1">Available to invest</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{members?.length || 0}</div>
              <p className="text-xs text-slate-500 mt-1">Active members</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Members */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                {members && members.length > 0 ? (
                  <div className="space-y-3">
                    {members.map((member) => (
                      <div key={member.id} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                        <div>
                          <p className="font-medium text-slate-900">{member.user.name}</p>
                          <p className="text-xs text-slate-500">{member.user.email}</p>
                        </div>
                        <span className="px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-700">
                          {member.role}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-600 text-center py-6">No members yet</p>
                )}
              </CardContent>
            </Card>

            {/* Recent Contributions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Contributions</CardTitle>
              </CardHeader>
              <CardContent>
                {contributions && contributions.length > 0 ? (
                  <div className="space-y-3">
                    {contributions.slice(0, 5).map((contrib) => (
                      <div key={contrib.id} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                        <div>
                          <p className="font-medium text-slate-900">{formatCurrency(contrib.amount)}</p>
                          <p className="text-xs text-slate-500">{formatDate(contrib.createdAt)}</p>
                        </div>
                        <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-100 text-emerald-700">
                          {contrib.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-600 text-center py-6">No contributions yet</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Chama Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Chama Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-slate-600 uppercase">Status</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{chama.status}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-600 uppercase">Risk Profile</p>
                  <p className="text-sm font-medium text-slate-900 mt-1 capitalize">{chama.riskProfile}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-600 uppercase">Contribution Frequency</p>
                  <p className="text-sm font-medium text-slate-900 mt-1 capitalize">{chama.contributionFrequency}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-600 uppercase">Contribution Amount</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{formatCurrency(chama.contributionAmount)}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-600 uppercase">Savings Goal</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{formatCurrency(chama.savingsGoal)}</p>
                </div>
              </CardContent>
            </Card>

            {/* Active Investments */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Active Investments
                </CardTitle>
              </CardHeader>
              <CardContent>
                {investments && investments.length > 0 ? (
                  <div className="space-y-2">
                    {investments.slice(0, 3).map((inv) => (
                      <div key={inv.id} className="text-sm">
                        <p className="font-medium text-slate-900">{inv.instrument.name}</p>
                        <p className="text-xs text-slate-600">{formatCurrency(inv.amount)}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-600 text-center py-6 text-sm">No active investments</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

