import { Crown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const GoldMembership = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Crown className="h-12 w-12 text-yellow-500" />
          </div>
          <h1 className="text-4xl font-bold font-display mb-4">
            Gold Membership
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Unlock premium benefits, priority submissions, and exclusive
            festival access with Mumba Festival Gold Membership.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-md rounded-3xl border border-yellow-500/30 bg-gradient-to-br from-yellow-50 to-yellow-100 p-10 shadow-xl">
            {/* Badge */}
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-white text-xs font-semibold px-4 py-1 rounded-full shadow">
              Most Popular
            </span>

            {/* Price */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">₹4,999 / Year</h2>
              <p className="text-muted-foreground">
                Perfect for serious filmmakers
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-4 mb-10">
              {[
                "Unlimited Festival Submissions",
                "Priority Review Placement",
                "Featured Filmmaker Badge",
                "Early Access to Festivals",
                "Exclusive Networking Events",
                "Gold Profile Highlight",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-yellow-600" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-xl">
              Upgrade to Gold
            </Button>
          </div>
        </div>

        {/* Comparison Section */}
        <div className="mt-24 text-center">
          <h2 className="text-2xl font-bold mb-6">
            Why Choose Gold Membership?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Save on Fees</h3>
              <p className="text-sm text-muted-foreground">
                Submit to unlimited festivals without paying individual fees.
              </p>
            </div>

            <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Stand Out</h3>
              <p className="text-sm text-muted-foreground">
                Get a highlighted profile that attracts more festival attention.
              </p>
            </div>

            <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Exclusive Access</h3>
              <p className="text-sm text-muted-foreground">
                Access members-only networking events and early festival
                entries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldMembership;
