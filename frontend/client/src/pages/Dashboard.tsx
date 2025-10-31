import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { Plus, TrendingUp, Users, Wallet, AlertCircle, Loader2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const utils = trpc.useUtils();

  const { data: chamas, isLoading: chamasLoading } = trpc.chama.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
              <p className="text-slate-600 mt-1">Welcome back, {user?.name}</p>
            </div>
            <Button
              onClick={() => navigate("/create-chama")}
              className="bg-teal-600 hover:bg-teal-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Chama
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Chamas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{chamas?.length || 0}</div>
              <p className="text-xs text-slate-500 mt-1">Active groups</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">KES 0</div>
              <p className="text-xs text-slate-500 mt-1">Across all chamas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Invested</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-teal-600">KES 0</div>
              <p className="text-xs text-slate-500 mt-1">In active investments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Expected Returns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">KES 0</div>
              <p className="text-xs text-slate-500 mt-1">This quarter</p>
            </CardContent>
          </Card>
        </div>

        {/* Chamas List */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Your Chamas</h2>
          {chamasLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 text-teal-600 animate-spin" />
            </div>
          ) : chamas && chamas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {chamas.map((chama) => (
                <Card
                  key={chama.id}
                  className="cursor-pointer hover:shadow-lg transition"
                  onClick={() => navigate(`/chama/${chama.id}`)}
                >
                  <CardHeader>
                    <CardTitle className="text-lg">{chama.name}</CardTitle>
                    <CardDescription className="line-clamp-2">{chama.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Members
                      </span>
                      <span className="font-semibold text-slate-900">-</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 flex items-center gap-2">
                        <Wallet className="h-4 w-4" />
                        Balance
                      </span>
                      <span className="font-semibold text-slate-900">KES 0</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Invested
                      </span>
                      <span className="font-semibold text-teal-600">KES 0</span>
                    </div>
                    <div className="pt-4 border-t border-slate-200">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                        {chama.status}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <AlertCircle className="h-12 w-12 text-slate-400 mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No Chamas Yet</h3>
                <p className="text-slate-600 text-center mb-6">
                  Create your first chama to start managing group savings and investments
                </p>
                <Button
                  onClick={() => navigate("/create-chama")}
                  className="bg-teal-600 hover:bg-teal-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Chama
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-dashed cursor-pointer hover:shadow-lg transition" onClick={() => navigate("/advisor")}>
            <CardHeader>
              <CardTitle className="text-base">AI Financial Advisor</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Get personalized investment recommendations from MaliBot</p>
            </CardContent>
          </Card>

          <Card className="border-dashed cursor-pointer hover:shadow-lg transition" onClick={() => navigate("/investments")}>
            <CardHeader>
              <CardTitle className="text-base">Explore Investments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Browse T-bills, bonds, unit trusts, and other opportunities</p>
            </CardContent>
          </Card>

          <Card className="border-dashed cursor-pointer hover:shadow-lg transition">
            <CardHeader>
              <CardTitle className="text-base">Learning Hub</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Take personalized financial literacy courses</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

