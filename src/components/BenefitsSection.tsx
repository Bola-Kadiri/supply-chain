import { Button } from '@/components/ui/button';
import { CheckCircle, TrendingUp, Clock, DollarSign } from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Increase Efficiency',
    description: 'Boost operational efficiency by up to 40% with automated workflows and intelligent process optimization.',
    stats: '40% Efficiency Gain'
  },
  {
    icon: DollarSign,
    title: 'Reduce Costs',
    description: 'Cut procurement costs by 25% through better supplier negotiations and spending optimization.',
    stats: '25% Cost Reduction'
  },
  {
    icon: Clock,
    title: 'Save Time',
    description: 'Reduce procurement cycle time by 60% with streamlined processes and automated approvals.',
    stats: '60% Time Savings'
  }
];

const features = [
  'Real-time supply chain visibility',
  'AI-powered demand forecasting',
  'Automated supplier onboarding',
  'Advanced contract management',
  'Comprehensive compliance tracking',
  'Mobile-first design for on-the-go access'
];

const BenefitsSection = () => {
  return (
    <section id="benefits" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Leading Companies Choose{' '}
                <span className="text-primary">ProCureChain</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Transform your supply chain operations with measurable results and proven ROI.
              </p>
            </div>

            <div className="grid gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground mb-2">{benefit.description}</p>
                    <div className="inline-flex items-center px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium">
                      {benefit.stats}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity">
              Schedule a Demo
            </Button>
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-8 shadow-elegant">
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Platform Features
              </h3>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-primary rounded-xl p-6 text-white text-center">
                <div className="text-3xl font-bold mb-2">500+</div>
                <div className="text-sm opacity-90">Enterprise Clients</div>
              </div>
              <div className="bg-gradient-secondary rounded-xl p-6 text-white text-center">
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-sm opacity-90">Expert Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;