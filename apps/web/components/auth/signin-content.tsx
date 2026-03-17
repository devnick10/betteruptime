import { Activity } from 'lucide-react';
import React from 'react'
const stats = [
  { label: '50,000+', description: 'Teams Monitoring' },
  { label: '99.99%', description: 'Uptime SLA' },
  { label: '<30s', description: 'Alert Response' },
];

export const SigninContent: React.FC = () => {
  return (<>
    <div className="hidden lg:flex lg:flex-col lg:justify-between bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 p-12">
      <div>
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Activity className="text-white h-5 w-5" />
          </div>
          <span className="text-xl font-bold text-foreground">UpWatch</span>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-4xl font-bold text-foreground mb-4 leading-tight">
            Your Website's Best Friend
          </h2>
          <p className="text-lg text-muted-foreground">
            Get instant notifications when your website goes down. Monitor uptime 24/7 with our powerful platform.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-2xl font-bold text-primary mb-1">{stat.label}</div>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Everything you need to stay ahead of downtime
        </p>
      </div>
    </div>
  </>)
}
