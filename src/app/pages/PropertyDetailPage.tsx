import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { motion } from 'motion/react';
import {
  MapPin,
  IndianRupee,
  Home,
  Phone,
  MessageCircle,
  ArrowLeft,
  CheckCircle,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { toast } from 'sonner';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { properties, addInquiry } = useProperty();
  const property = properties.find(p => p.id === id);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    preferredLocation: '',
    budget: '',
    message: '',
  });

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-primary mb-4">Property not found</h2>
          <Link to="/properties" className="text-accent hover:underline">
            Browse all properties
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Crore`;
    }
    return `₹${(price / 100000).toFixed(2)} Lakh`;
  };

  const handleWhatsApp = () => {
    const message = `Hi! I'm interested in ${property.title} located in ${property.location}. Can you provide more details?`;
    const phone = '919876543210';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+919876543210';
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    addInquiry({
      ...formData,
      propertyId: property.id,
    });
    toast.success('Inquiry submitted successfully! We will contact you soon.');
    setShowInquiryForm(false);
    setFormData({
      name: '',
      phone: '',
      preferredLocation: '',
      budget: '',
      message: '',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="relative bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-96 md:h-[500px]">
                <img
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />

                {property.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {property.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex
                          ? 'bg-white w-6'
                          : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                {property.approved && (
                  <div className="absolute top-4 left-4 bg-accent text-primary px-4 py-2 rounded-full flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Approved Project
                  </div>
                )}
              </div>

              {property.images.length > 1 && (
                <div className="p-4 flex gap-2 overflow-x-auto">
                  {property.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex
                          ? 'border-accent'
                          : 'border-transparent'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${property.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h1 className="text-3xl text-primary mb-4">{property.title}</h1>

              <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-5 h-5" />
                  <span>{property.location}, Lucknow</span>
                </div>

                <div className="flex items-center gap-1 text-accent">
                  <IndianRupee className="w-6 h-6" />
                  <span className="text-2xl">{formatPrice(property.price)}</span>
                </div>

                <span className="px-4 py-1 bg-secondary text-primary rounded-full">
                  {property.type}
                </span>

                <span className="px-4 py-1 bg-accent/10 text-accent rounded-full">
                  {property.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-6 mb-6 pb-6 border-b border-border">
                {property.bhk && (
                  <div className="flex items-center gap-2">
                    <Home className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <div className="text-sm text-muted-foreground">Bedrooms</div>
                      <div className="text-primary">{property.bhk} BHK</div>
                    </div>
                  </div>
                )}
                {property.plotSize && (
                  <div>
                    <div className="text-sm text-muted-foreground">Plot Size</div>
                    <div className="text-primary">{property.plotSize}</div>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h3 className="text-xl text-primary mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {property.description}
                </p>
              </div>

              {property.amenities.length > 0 && (
                <div>
                  <h3 className="text-xl text-primary mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.amenities.map((amenity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg"
                      >
                        <CheckCircle className="w-4 h-4 text-accent" />
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {property.lat && property.lng && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl text-primary mb-4">Location</h3>
                <div className="w-full h-80 bg-secondary rounded-lg overflow-hidden">
                  <iframe
                    src={`https://www.google.com/maps?q=${property.lat},${property.lng}&hl=es;z=14&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg text-primary mb-4">Contact Us</h3>

                <div className="space-y-3">
                  <button
                    onClick={handleWhatsApp}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </button>

                  <button
                    onClick={handleCall}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </button>

                  <button
                    onClick={() => setShowInquiryForm(true)}
                    className="w-full px-6 py-3 bg-accent hover:bg-accent/90 text-primary rounded-lg transition-colors"
                  >
                    Send Inquiry
                  </button>
                </div>
              </div>

              <div className="bg-accent/10 rounded-xl p-6">
                <h4 className="text-primary mb-2">Need Help?</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Our team is ready to assist you in finding your perfect property.
                </p>
                <p className="text-sm">
                  <strong>Call:</strong> +91 98765 43210
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showInquiryForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl text-primary">Send Inquiry</h3>
              <button
                onClick={() => setShowInquiryForm(false)}
                className="text-muted-foreground hover:text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitInquiry} className="space-y-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-1">
                  Preferred Location
                </label>
                <input
                  type="text"
                  value={formData.preferredLocation}
                  onChange={(e) =>
                    setFormData({ ...formData, preferredLocation: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="e.g., Gomti Nagar"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-1">
                  Budget (in Lakhs)
                </label>
                <input
                  type="text"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="e.g., 50-60 Lakhs"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-1">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  placeholder="Additional details..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowInquiryForm(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-accent hover:bg-accent/90 text-primary rounded-lg transition-colors"
                >
                  Submit
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
