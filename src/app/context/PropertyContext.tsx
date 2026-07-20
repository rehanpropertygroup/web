import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  type: 'Plot' | 'Flat' | 'Villa' | 'Commercial';
  description: string;
  shortDescription: string;
  bhk?: number;
  plotSize?: string;
  status: 'Ready to Move' | 'Under Construction';
  images: string[];
  amenities: string[];
  lat?: number;
  lng?: number;
  approved: boolean;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  preferredLocation: string;
  budget: string;
  message?: string;
  propertyId?: string;
  createdAt: Date;
}

interface PropertyContextType {
  properties: Property[];
  inquiries: Inquiry[];
  addProperty: (property: Omit<Property, 'id'>) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt'>) => void;
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

const DEMO_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Luxury Villa in Gomti Nagar',
    location: 'Gomti Nagar',
    price: 15000000,
    type: 'Villa',
    description: 'Spacious 4 BHK luxury villa with modern amenities, private garden, and excellent connectivity. Perfect for families looking for premium living in the heart of Lucknow.',
    shortDescription: 'Spacious 4 BHK luxury villa with modern amenities',
    bhk: 4,
    status: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    ],
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Security', 'Power Backup', 'Gym'],
    lat: 26.8467,
    lng: 80.9462,
    approved: true,
  },
  {
    id: '2',
    title: 'Modern 3 BHK Flat',
    location: 'Shaheed Path',
    price: 6500000,
    type: 'Flat',
    description: 'Contemporary 3 BHK apartment with premium finishes, balcony with city view, and proximity to shopping centers and schools.',
    shortDescription: 'Contemporary 3 BHK with premium finishes',
    bhk: 3,
    status: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    ],
    amenities: ['Lift', 'Parking', 'Security', 'Power Backup', 'Club House'],
    lat: 26.8206,
    lng: 80.9470,
    approved: true,
  },
  {
    id: '3',
    title: 'Commercial Plot on Sultanpur Road',
    location: 'Sultanpur Road',
    price: 8000000,
    type: 'Plot',
    description: 'Prime commercial plot ideal for business development. High visibility location with excellent road connectivity.',
    shortDescription: 'Prime commercial plot with road connectivity',
    plotSize: '1500 sq ft',
    status: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    ],
    amenities: ['Road Facing', 'Clear Title', 'Near Highway'],
    lat: 26.7606,
    lng: 80.9013,
    approved: true,
  },
  {
    id: '4',
    title: 'Elegant 2 BHK Apartment',
    location: 'Gomti Nagar',
    price: 4500000,
    type: 'Flat',
    description: 'Well-designed 2 BHK flat perfect for small families or working professionals. Modern kitchen and spacious rooms.',
    shortDescription: 'Well-designed 2 BHK for small families',
    bhk: 2,
    status: 'Under Construction',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800',
    ],
    amenities: ['Lift', 'Parking', 'Security', 'Intercom'],
    lat: 26.8500,
    lng: 80.9500,
    approved: true,
  },
  {
    id: '5',
    title: 'Premium Commercial Space',
    location: 'Hazratganj',
    price: 12000000,
    type: 'Commercial',
    description: 'High-end commercial property in the heart of Lucknow\'s business district. Perfect for retail or office space.',
    shortDescription: 'High-end commercial in business district',
    status: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    ],
    amenities: ['Central Location', 'Parking', 'Power Backup', 'Lift'],
    lat: 26.8489,
    lng: 80.9318,
    approved: false,
  },
  {
    id: '6',
    title: 'Residential Plot in Amar Shaheed Path',
    location: 'Amar Shaheed Path',
    price: 3500000,
    type: 'Plot',
    description: 'Residential plot in developing area with great investment potential. Clear documentation and immediate possession.',
    shortDescription: 'Residential plot with investment potential',
    plotSize: '1200 sq ft',
    status: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
    ],
    amenities: ['Clear Title', 'Gated Community', 'Water Supply'],
    lat: 26.8305,
    lng: 80.9800,
    approved: true,
  },
];

export const PropertyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(DEMO_PROPERTIES);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const addProperty = (property: Omit<Property, 'id'>) => {
    const newProperty: Property = {
      ...property,
      id: Date.now().toString(),
    };
    setProperties(prev => [newProperty, ...prev]);
  };

  const updateProperty = (id: string, updatedData: Partial<Property>) => {
    setProperties(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  const addInquiry = (inquiry: Omit<Inquiry, 'id' | 'createdAt'>) => {
    const newInquiry: Inquiry = {
      ...inquiry,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setInquiries(prev => [newInquiry, ...prev]);
  };

  const toggleFavorite = (id: string) => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  return (
    <PropertyContext.Provider
      value={{
        properties,
        inquiries,
        addProperty,
        updateProperty,
        deleteProperty,
        addInquiry,
        favoriteIds,
        toggleFavorite,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperty = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperty must be used within PropertyProvider');
  }
  return context;
};
