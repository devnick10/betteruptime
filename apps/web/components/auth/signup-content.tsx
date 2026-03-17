import { CheckCircle2 } from 'lucide-react';
import React from 'react'
const features = [
    'Real-time uptime monitoring',
    'Instant alerts & notifications',
    'Beautiful status pages',
    'Advanced analytics',
    'Multi-region checks',
    'API access included',
];
export const SignupContent: React.FC = () => {
    return (
        <>
            <div className="hidden lg:flex lg:flex-col lg:justify-between bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 p-12">
                <div>
                    <div className="flex items-center gap-3 mb-12">
                        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                            <span className="text-white font-bold">UW</span>
                        </div>
                        <span className="text-xl font-bold text-foreground">UpWatch</span>
                    </div>
                </div>

                <div className="space-y-8">
                    <div>
                        <h2 className="text-4xl font-bold text-foreground mb-4 leading-tight">
                            Monitor Everything,<br />Sleep Better
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Join thousands of teams monitoring their websites and APIs with UpWatch. Get instant alerts when something goes wrong.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                                <span className="text-foreground font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                        ⭐ Trusted by 50,000+ teams worldwide
                    </p>
                </div>
            </div>

        </>
    )
}
