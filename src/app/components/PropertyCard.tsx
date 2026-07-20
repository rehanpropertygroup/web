import { Link } from 'react-router';
import { MapPin, IndianRupee, Home, Heart, CheckCircle } from 'lucide-react';
import { Property, useProperty } from '../context/PropertyContext';
import { motion } from 'motion/react';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { favoriteIds, toggleFavorite } = useProperty();
  const isFavorite = favoriteIds.includes(property.id);

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(2)} L`;
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-border"
    >
      <Link to={`/property/${property.id}`}>
        <div className="relative h-56 overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
          {property.approved && (
            <div className="absolute top-3 left-3 bg-accent text-primary px-3 py-1 rounded-full flex items-center gap-1 text-sm">
              <CheckCircle className="w-4 h-4" />
              Approved
            </div>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(property.id);
            }}
            className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
          >
            <Heart
              className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </button>
        </div>
      </Link>

      <div className="p-5">
        <Link to={`/property/${property.id}`}>
          <h3 className="text-lg mb-2 text-primary hover:text-accent transition-colors line-clamp-1">
            {property.title}
          </h3>

          <div className="flex items-center gap-1 text-muted-foreground mb-3">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{property.location}</span>
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1 text-accent">
              <IndianRupee className="w-5 h-5" />
              <span className="text-lg">{formatPrice(property.price)}</span>
            </div>
            <span className="text-sm bg-secondary px-3 py-1 rounded-full text-primary">
              {property.type}
            </span>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {property.shortDescription}
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-3 border-t border-border">
            {property.bhk && (
              <div className="flex items-center gap-1">
                <Home className="w-4 h-4" />
                <span>{property.bhk} BHK</span>
              </div>
            )}
            {property.plotSize && (
              <div className="flex items-center gap-1">
                <span>{property.plotSize}</span>
              </div>
            )}
            <span className="text-xs px-2 py-1 bg-secondary rounded">
              {property.status}
            </span>
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
