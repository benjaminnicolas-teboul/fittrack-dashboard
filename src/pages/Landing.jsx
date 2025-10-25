import { Link } from 'react-router-dom';
import { Activity, TrendingUp, Target, Users } from 'lucide-react';
import Button from '../components/ui/Button';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            FitTrack Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Track your CrossFit progress, monitor your PRs, and achieve your fitness goals with powerful analytics and insights.
          </p>
          
          <div className="flex gap-4 justify-center">
            <Link to="/signup">
              <Button variant="primary" className="text-lg px-8 py-3">
                Get Started Free
              </Button>
            </Link>
            <Link to="/signin">
              <Button variant="outline" className="text-lg px-8 py-3">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-8 mt-20">
          <FeatureCard 
            icon={<Activity className="w-8 h-8 text-primary" />}
            title="Track Workouts"
            description="Log every WOD, benchmark, and training session"
          />
          <FeatureCard 
            icon={<TrendingUp className="w-8 h-8 text-primary" />}
            title="Monitor Progress"
            description="Visualize your strength gains over time"
          />
          <FeatureCard 
            icon={<Target className="w-8 h-8 text-primary" />}
            title="Set Goals"
            description="Define and achieve your fitness milestones"
          />
          <FeatureCard 
            icon={<Users className="w-8 h-8 text-primary" />}
            title="Personal Dashboard"
            description="Your data, your progress, all in one place"
          />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
      <div className="flex justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
    </div>
  );
}