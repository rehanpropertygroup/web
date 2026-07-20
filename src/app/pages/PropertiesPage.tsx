import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { Filter, X } from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import PropertyCard from '../components/PropertyCard';

export default function PropertiesPage() {
  const { properties } = useProperty();
  const [searchParams] = useSearchParams();

  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: searchParams.get('location') || '',
    type: searchParams.get('type') || '',
    bhk: searchParams.get('bhk') || '',
    status: searchParams.get('status') || '',
    minPrice: '',
    maxPrice: '',
  });

  const locations = ['Gomti Nagar', 'Shaheed Path', 'Sultanpur Road', 'Kanpur Road', 'Hazratganj'];
  const propertyTypes = ['Plot', 'Flat', 'Villa', 'Commercial'];
  const bhkOptions = ['1', '2', '3', '4', '5+'];
  const statusOptions = ['Ready to Move', 'Under Construction'];

  const filteredProperties = properties.filter(property => {
    if (filters.search && !property.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        !property.location.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }

    if (filters.location && property.location !== filters.location) {
      return false;
    }

    if (filters.type && property.type !== filters.type) {
      return false;
    }

    if (filters.bhk && property.bhk) {
      const filterBhk = filters.bhk === '5+' ? 5 : parseInt(filters.bhk);
      if (filters.bhk === '5+') {
        if (property.bhk < filterBhk) return false;
      } else {
        if (property.bhk !== filterBhk) return false;
      }
    }

    if (filters.status && property.status !== filters.status) {
      return false;
    }

    if (filters.minPrice && property.price < parseInt(filters.minPrice) * 100000) {
      return false;
    }

    if (filters.maxPrice && property.price > parseInt(filters.maxPrice) * 100000) {
      return false;
    }

    return true;
  });

  const clearFilters = () => {
    setFilters({
      search: '',
      location: '',
      type: '',
      bhk: '',
      status: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  const activeFiltersCount = Object.values(filters).filter(v => v !== '').length;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl text-primary mb-2">All Properties</h1>
            <p className="text-muted-foreground">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
            </p>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-lg hover:bg-secondary transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="bg-accent text-primary w-6 h-6 rounded-full flex items-center justify-center text-sm">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-xl p-6 mb-8 shadow-sm border border-border"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-primary">Filter Properties</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="text-muted-foreground hover:text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Title or location..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Location</label>
                <select
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">All Locations</option>
                  {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Property Type</label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">All Types</option>
                  {propertyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">BHK</label>
                <select
                  value={filters.bhk}
                  onChange={(e) => setFilters({ ...filters, bhk: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Any</option>
                  {bhkOptions.map(bhk => (
                    <option key={bhk} value={bhk}>{bhk} BHK</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Any</option>
                  {statusOptions.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={clearFilters}
                  className="w-full px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Min Price (Lakhs)</label>
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Max Price (Lakhs)</label>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>
          </motion.div>
        )}

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl text-primary mb-2">No properties found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters to find what you're looking for
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-accent text-primary rounded-lg hover:bg-accent/90 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
