import { Link } from "react-router-dom";
import { useAuthStore } from "@/store/UseAuthStore";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Activity, Dumbbell, ArrowRight, Search, Database } from "lucide-react";

function Home() {
  // 1. Updated to match your exact store variables
  const { user, authStatus } = useAuthStore();

  // ============================================================================
  // STATE 1: LOGGED IN VIEW (Assessment & Exploration)
  // ============================================================================
  if (authStatus) {
    return (
      <main className="container h-150 rounded-2xl mx-auto px-4 py-12 max-w-7xl animate-in fade-in duration-500  bg-[#f7efd2] overflow-auto scrollbar-thin scrollbar-thumb-[#c1b09f] ">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            Welcome back, {user?.fullName || "Athlete"}.
          </h1>
          <p className="text-lg text-slate-500">
            Your calculation engine is ready. Calibrate your baseline or explore
            the databases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Assessment Target */}
          <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-black">
            <CardHeader>
              <Activity className="w-8 h-8 text-black mb-2" />
              <CardTitle>Biometric Assessment</CardTitle>
              <CardDescription>
                Calibrate your baseline capacity and calculate TDEE.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/intialAssessment">
                <Button className="w-full btn-brand justify-between">
                  Start Assessment <ArrowRight className="w-4 h-4 text-white" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Food Database Target */}
          <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-[#d42cac]">
            <CardHeader>
              <Database className="w-8 h-8 text-[#d42cac] mb-2" />
              <CardTitle>Food Intelligence</CardTitle>
              <CardDescription>
                Search our global database for macros and micro-nutrients.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/global-food-search">
                <Button
                  variant="outline"
                  className="w-full justify-between hover:bg-slate-50"
                >
                  Search Foods <Search className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Exercise Database Target */}
          <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-[#61490b]">
            <CardHeader>
              <Dumbbell className="w-8 h-8 text-[#61490b] mb-2" />
              <CardTitle>Training Arsenal</CardTitle>
              <CardDescription>
                Filter mechanics, targeted muscles, and caloric burn rates.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/global-exercise-search">
                <Button
                  variant="outline"
                  className="w-full justify-between hover:bg-slate-50"
                >
                  Search Exercises <Search className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  // ============================================================================
  // STATE 2: LOGGED OUT VIEW (The Landing Page)
  // ============================================================================
  return (
    <main className="container h-150 rounded-2xl mx-auto px-4 py-20 max-w-7xl animate-in fade-in duration-500 bg-[#f7efd2] overflow-auto scrollbar-thin scrollbar-thumb-[#c1b09f]">
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-8">
        <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors bg-slate-100 text-slate-900 border-transparent">
          Data-Driven Physiology
        </div>

        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
          Stop Guessing. Start{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d42cac] to-[#61490b]">
            Tracking.
          </span>
        </h1>

        <p className="text-xl text-slate-500 leading-relaxed">
          Traincker combines a mathematically rigorous calculation engine with
          an open-access intelligence database. Build custom macro profiles, or
          instantly search our verified food, supplement, and exercise
          directories.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
          <Link to="/signup" className="w-full sm:w-auto">
            <Button size="lg" className="w-full btn-brand text-lg px-8 h-14">
              Get Started
            </Button>
          </Link>
          <Link to="/login" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="w-full text-lg px-8 h-14 border-2"
            >
              Log In
            </Button>
          </Link>
        </div>

        {/* Feature Teasers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-16 border-t text-left">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-black" />
              <h3 className="font-bold text-lg">Biometric Engine</h3>
            </div>
            <p className="text-slate-500 text-sm">
              Input your metrics and let the Mifflin-St Jeor engine calculate
              your precise TDEE and baseline physical capacity.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Search className="w-5 h-5 text-[#d42cac]" />
              <h3 className="font-bold text-lg">Open Intelligence</h3>
            </div>
            <p className="text-slate-500 text-sm">
              No account required to explore. Instantly query our vast datasets
              for food macro breakdowns and optimal supplement timings.
            </p>
            <div className="mt-3 flex gap-2">
              <Link
                to="/global-food-search"
                className="text-xs font-semibold text-[#d42cac] hover:underline"
              >
                Foods →
              </Link>
              <Link
                to="/global-exercise-search"
                className="text-xs font-semibold text-[#d42cac] hover:underline"
              >
                Exercises →
              </Link>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-5 h-5 text-[#61490b]" />
              <h3 className="font-bold text-lg">Custom Architectures</h3>
            </div>
            <p className="text-slate-500 text-sm">
              Translates your goals into highly structured, meal-by-meal macro
              distributions and targeted 4+2 hybrid training splits.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
