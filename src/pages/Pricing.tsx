import { Check, X, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-display mb-4">
            Choose Your Plan
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Start free or unlock premium benefits with Gold Membership.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Free Plan */}
          <div className="border rounded-3xl p-10 shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Free Plan</h2>
            <p className="text-3xl font-bold mb-6">₹0</p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-green-600" />
                Submit to limited festivals
              </li>
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-green-600" />
                Standard profile listing
              </li>
              <li className="flex items-center gap-3">
                <X className="h-5 w-5 text-red-500" />
                No priority review
              </li>
              <li className="flex items-center gap-3">
                <X className="h-5 w-5 text-red-500" />
                No featured badge
              </li>
            </ul>

            <Button variant="outline" className="w-full">
              Current Plan
            </Button>
          </div>

          {/* Gold Plan */}
          <div className="relative border-2 border-yellow-500 rounded-3xl p-10 shadow-xl bg-gradient-to-br from-yellow-50 to-yellow-100">
            {/* Popular Badge */}
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-white text-xs font-semibold px-4 py-1 rounded-full shadow">
              Most Popular
            </span>

            <div className="flex items-center justify-center mb-4">
              <Crown className="h-8 w-8 text-yellow-600" />
            </div>

            <h2 className="text-2xl font-bold mb-4 text-center">
              Gold Membership
            </h2>

            <p className="text-3xl font-bold text-center mb-6">₹4,999 / Year</p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-yellow-600" />
                Unlimited Festival Submissions
              </li>
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-yellow-600" />
                Priority Review Placement
              </li>
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-yellow-600" />
                Featured Filmmaker Badge
              </li>
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-yellow-600" />
                Early Access to Festivals
              </li>
            </ul>

            <Button
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white"
              onClick={() => navigate("/gold-membership")}
            >
              Upgrade to Gold
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
