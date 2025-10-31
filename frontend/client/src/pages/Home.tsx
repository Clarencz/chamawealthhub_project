import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { BarChart3, Users, TrendingUp, Zap, Shield, Smartphone } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8" />}
            <span className="text-xl font-bold text-slate-900">{APP_TITLE}</span>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-slate-600">Welcome, {user?.name || "User"}</span>
                <Button onClick={() => navigate("/dashboard")} variant="default">
                  Go to Dashboard
                </Button>
              </>
            ) : (
              <Button onClick={() => (window.location.href = getLoginUrl())} variant="default">
                Sign In
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Your AI Financial Co-Pilot for Group Wealth
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              ChamaWealthHub combines secure group saving, smart investment discovery, and AI-driven financial education to help communities make data-backed investment decisions.
            </p>
            <div className="flex gap-4">
              {isAuthenticated ? (
                <Button
                  onClick={() => navigate("/dashboard")}
                  size="lg"
                  className="bg-teal-600 hover:bg-teal-700"
                >
                  Access Dashboard
                </Button>
              ) : (
                <Button
                  onClick={() => (window.location.href = getLoginUrl())}
                  size="lg"
                  className="bg-teal-600 hover:bg-teal-700"
                >
                  Get Started
                </Button>
              )}
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
              <Users className="h-8 w-8 text-teal-600 mb-3" />
              <h3 className="font-semibold text-slate-900">Group Management</h3>
              <p className="text-sm text-slate-600 mt-2">Create and manage digital chamas with transparent ledgers</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
              <TrendingUp className="h-8 w-8 text-coral-500 mb-3" />
              <h3 className="font-semibold text-slate-900">Smart Investing</h3>
              <p className="text-sm text-slate-600 mt-2">Discover T-bills, bonds, and unit trusts with AI guidance</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
              <Zap className="h-8 w-8 text-amber-500 mb-3" />
              <h3 className="font-semibold text-slate-900">AI Advisor</h3>
              <p className="text-sm text-slate-600 mt-2">Get personalized financial advice from MaliBot</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
              <Shield className="h-8 w-8 text-emerald-600 mb-3" />
              <h3 className="font-semibold text-slate-900">Secure & Transparent</h3>
              <p className="text-sm text-slate-600 mt-2">Bank-grade security with immutable audit trails</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white border-t border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Powerful Features for Modern Chamas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-slate-200 rounded-lg hover:shadow-lg transition">
              <BarChart3 className="h-10 w-10 text-teal-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Real-Time Dashboard</h3>
              <p className="text-slate-600">
                Monitor contributions, investments, and returns with beautiful, data-rich visualizations. Track your chama's health with AI-powered insights.
              </p>
            </div>
            <div className="p-8 border border-slate-200 rounded-lg hover:shadow-lg transition">
              <Users className="h-10 w-10 text-coral-500 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Collaboration Tools</h3>
              <p className="text-slate-600">
                Host live meetings, vote on investments, and make group decisions with AI-powered transcription and sentiment analysis.
              </p>
            </div>
            <div className="p-8 border border-slate-200 rounded-lg hover:shadow-lg transition">
              <Smartphone className="h-10 w-10 text-amber-500 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Mobile & USSD</h3>
              <p className="text-slate-600">
                Full mobile support and USSD access for feature-phone users. Check balances, contribute, and vote anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Chama?
          </h2>
          <p className="text-teal-100 mb-8 text-lg">
            Join thousands of groups using ChamaWealthHub to build wealth together
          </p>
          {isAuthenticated ? (
            <Button
              onClick={() => navigate("/dashboard")}
              size="lg"
              className="bg-white text-teal-600 hover:bg-slate-100"
            >
              Go to Dashboard
            </Button>
          ) : (
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              size="lg"
              className="bg-white text-teal-600 hover:bg-slate-100"
            >
              Sign In Now
            </Button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-white mb-4">About</h3>
              <p className="text-sm">ChamaWealthHub: AI-powered wealth platform for emerging economies</p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Product</h3>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Legal</h3>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2025 ChamaWealthHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

