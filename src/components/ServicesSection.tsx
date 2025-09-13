import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ShoppingCart, 
  BarChart3, 
  Users, 
  Truck, 
  Shield, 
  Zap 
} from 'lucide-react';

const services = [
  {
    icon: ShoppingCart,
    title: 'Procurement Management',
    description: 'Streamline your entire procurement process from sourcing to purchasing with intelligent automation and supplier management.',
    features: ['Automated RFQ Process', 'Supplier Evaluation', 'Contract Management']
  },
  {
    icon: BarChart3,
    title: 'Supply Chain Analytics',
    description: 'Gain real-time insights into your supply chain performance with advanced analytics and predictive modeling.',
    features: ['Real-time Dashboards', 'Predictive Analytics', 'Cost Optimization']
  },
  {
    icon: Users,
    title: 'Vendor Management',
    description: 'Manage supplier relationships effectively with comprehensive vendor performance tracking and evaluation tools.',
    features: ['Vendor Scorecards', 'Performance Monitoring', 'Risk Assessment']
  },
  {
    icon: Truck,
    title: 'Logistics Optimization',
    description: 'Optimize your logistics operations with route planning, inventory management, and delivery tracking.',
    features: ['Route Optimization', 'Inventory Tracking', 'Delivery Management']
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Identify and mitigate supply chain risks with comprehensive risk assessment and monitoring tools.',
    features: ['Risk Assessment', 'Compliance Monitoring', 'Audit Trails']
  },
  {
    icon: Zap,
    title: 'Process Automation',
    description: 'Automate repetitive tasks and workflows to improve efficiency and reduce manual errors in your operations.',
    features: ['Workflow Automation', 'Document Processing', 'Approval Workflows']
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Supply Chain Solutions
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to optimize your procurement and supply chain operations in one integrated platform.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 border-0 bg-card/50 backdrop-blur">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;