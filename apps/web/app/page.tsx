'use client';

import Link from 'next/link';
import { Navbar } from '@/components/landing/navbar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Activity, AlertCircle, BarChart3, Bell, CheckCircle, Zap, Globe, Clock } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Monitor 99.9% Uptime with Confidence</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Website & API <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Uptime Monitoring</span> Made Simple
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Get instant notifications when your services go down. Real-time monitoring, detailed analytics, and incident management all in one place.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-base">
                Start Free Trial
              </Button>
            </Link>
            {/* <Link href="#demo">
              <Button size="lg" variant="outline" className="text-base">
                View Demo
              </Button>
            </Link> */}
          </div>

          {/* Hero Image */}
          <div className="pt-12">
            <div className="relative rounded-xl border border-border bg-card p-8 shadow-2xl">
              <div className="space-y-4">
                <div className="h-3 rounded-full bg-primary/20 w-1/3"></div>
                <div className="h-3 rounded-full bg-primary/20 w-1/2"></div>
                <div className="space-y-3 pt-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-16 rounded-lg border border-border bg-background/50 flex items-center justify-between px-4">
                      <div className="h-2 bg-muted rounded w-1/3"></div>
                      <div className="h-2 w-2 rounded-full bg-green-600"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-12 border-y border-border bg-card/50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <p className="text-3xl sm:text-4xl font-bold text-primary">10k+</p>
            <p className="text-muted-foreground">Active Monitors</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl sm:text-4xl font-bold text-primary">99.99%</p>
            <p className="text-muted-foreground">Uptime Guarantee</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl sm:text-4xl font-bold text-primary">30s</p>
            <p className="text-muted-foreground">Fastest Alert Time</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Powerful Monitoring Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to keep your services running smoothly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Globe className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Multi-Region Checks</h3>
              <p className="text-sm text-muted-foreground">
                Monitor your services from multiple geographic locations globally
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Bell className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Smart Alerts</h3>
              <p className="text-sm text-muted-foreground">
                Get notified via email, Slack, SMS, and webhooks instantly
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <BarChart3 className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Advanced Analytics</h3>
              <p className="text-sm text-muted-foreground">
                Track performance trends and identify issues before they impact users
              </p>
            </Card>

            {/* Feature 4 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Activity className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Status Pages</h3>
              <p className="text-sm text-muted-foreground">
                Keep your users informed with beautiful, branded status pages
              </p>
            </Card>

            {/* Feature 5 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Clock className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Incident Timeline</h3>
              <p className="text-sm text-muted-foreground">
                Complete incident history with detailed logs and resolution times
              </p>
            </Card>

            {/* Feature 6 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CheckCircle className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">99.9% SLA</h3>
              <p className="text-sm text-muted-foreground">
                Enterprise-grade reliability with our guaranteed uptime SLA
              </p>
            </Card>

            {/* Feature 7 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <AlertCircle className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">API Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Monitor REST APIs, GraphQL endpoints, and custom protocols
              </p>
            </Card>

            {/* Feature 8 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Zap className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">60s Response Time</h3>
              <p className="text-sm text-muted-foreground">
                Fast checks every minute to catch issues immediately
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 bg-card/50">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in minutes with our simple setup process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Add Your Services',
                description: 'Simply add the URLs or APIs you want to monitor',
              },
              {
                step: '2',
                title: 'Configure Alerts',
                description: 'Set up notifications for your team via email or Slack',
              },
              {
                step: '3',
                title: 'Monitor & Relax',
                description: 'We\'ll handle the monitoring while you focus on your business',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-primary/20 -z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-8 bg-card border border-border rounded-2xl p-12">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Ready to Monitor Your Services?</h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of companies that trust UpWatch for their uptime monitoring
            </p>
          </div>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-base">
              Start Your Free Trial Today
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground">No credit card required. Free plan includes up to 3 monitors.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 font-bold text-foreground mb-4">
                <Activity className="h-5 w-5 text-primary" />
                UpWatch
              </div>
              <p className="text-sm text-muted-foreground">
                Real-time uptime monitoring for your services
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:text-foreground transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link href="#docs" className="hover:text-foreground transition-colors">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8">
            <p className="text-center text-sm text-muted-foreground">
              © 2024 UpWatch. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
