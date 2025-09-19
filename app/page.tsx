import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              Disaster Preparedness Quiz
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Test your knowledge and learn how to stay safe during emergencies. Earn badges and track your progress!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quiz">
                <Button size="lg" className="text-lg px-8 py-6">
                  Start Quiz 🚀
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                  View Dashboard 📊
                </Button>
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-2">🎯</div>
                <CardTitle>Interactive Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Engaging questions with instant feedback to help you learn disaster preparedness effectively.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-2">🏆</div>
                <CardTitle>Earn Badges</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Unlock achievement badges as you improve your disaster preparedness knowledge and skills.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-2">📈</div>
                <CardTitle>Track Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Monitor your learning journey with detailed progress tracking and performance analytics.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-2xl">Ready to Become a Safety Expert?</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Join thousands of students learning essential disaster preparedness skills
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/quiz">
                <Button variant="secondary" size="lg" className="text-lg px-8 py-6">
                  Take the Quiz Now
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
