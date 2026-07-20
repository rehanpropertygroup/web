import { Building2, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-8 h-8 text-accent" />
              <span className="text-xl tracking-tight">Rehan Property Group</span>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Your trusted partner in finding the perfect property in Lucknow. We specialize in premium residential and commercial real estate.
            </p>
          </div>

          <div>
            <h4 className="mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/properties" className="block text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                All Properties
              </Link>
              <Link to="/admin" className="block text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Admin Dashboard
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>+91 9555700240</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>info@rehanpropertygroup.com</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Mohan Road, Lucknow, Uttar Pradesh</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Rehan Property Group. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
