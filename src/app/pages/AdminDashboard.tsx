import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Check,
  Building2,
  MessageSquare,
  Upload,
} from 'lucide-react';
import { useProperty, Property } from '../context/PropertyContext';
import { toast } from 'sonner';

type Tab = 'properties' | 'inquiries';

export default function AdminDashboard() {
  const { properties, inquiries, addProperty, updateProperty, deleteProperty } = useProperty();
  const [activeTab, setActiveTab] = useState<Tab>('properties');
  const [showPropertyForm, setShowPropertyForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);

  const [propertyForm, setPropertyForm] = useState({
    title: '',
    location: '',
    price: '',
    type: 'Flat' as Property['type'],
    description: '',
    shortDescription: '',
    bhk: '',
    plotSize: '',
    status: 'Ready to Move' as Property['status'],
    images: [] as string[],
    imageInput: '',
    amenities: [] as string[],
    amenityInput: '',
    lat: '',
    lng: '',
    approved: true,
  });

  const locations = ['Gomti Nagar', 'Shaheed Path', 'Sultanpur Road', 'Amar Shaheed Path', 'Hazratganj'];

  const resetForm = () => {
    setPropertyForm({
      title: '',
      location: '',
      price: '',
      type: 'Flat',
      description: '',
      shortDescription: '',
      bhk: '',
      plotSize: '',
      status: 'Ready to Move',
      images: [],
      imageInput: '',
      amenities: [],
      amenityInput: '',
      lat: '',
      lng: '',
      approved: true,
    });
    setEditingProperty(null);
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setPropertyForm({
      title: property.title,
      location: property.location,
      price: property.price.toString(),
      type: property.type,
      description: property.description,
      shortDescription: property.shortDescription,
      bhk: property.bhk?.toString() || '',
      plotSize: property.plotSize || '',
      status: property.status,
      images: property.images,
      imageInput: '',
      amenities: property.amenities,
      amenityInput: '',
      lat: property.lat?.toString() || '',
      lng: property.lng?.toString() || '',
      approved: property.approved,
    });
    setShowPropertyForm(true);
  };

  const handleDeleteProperty = (id: string) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      deleteProperty(id);
      toast.success('Property deleted successfully');
    }
  };

  const handleAddImage = () => {
    if (propertyForm.imageInput.trim()) {
      setPropertyForm({
        ...propertyForm,
        images: [...propertyForm.images, propertyForm.imageInput.trim()],
        imageInput: '',
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    setPropertyForm({
      ...propertyForm,
      images: propertyForm.images.filter((_, i) => i !== index),
    });
  };

  const handleAddAmenity = () => {
    if (propertyForm.amenityInput.trim()) {
      setPropertyForm({
        ...propertyForm,
        amenities: [...propertyForm.amenities, propertyForm.amenityInput.trim()],
        amenityInput: '',
      });
    }
  };

  const handleRemoveAmenity = (index: number) => {
    setPropertyForm({
      ...propertyForm,
      amenities: propertyForm.amenities.filter((_, i) => i !== index),
    });
  };

  const handleSubmitProperty = (e: React.FormEvent) => {
    e.preventDefault();

    if (propertyForm.images.length === 0) {
      toast.error('Please add at least one image');
      return;
    }

    const propertyData: Omit<Property, 'id'> = {
      title: propertyForm.title,
      location: propertyForm.location,
      price: parseInt(propertyForm.price),
      type: propertyForm.type,
      description: propertyForm.description,
      shortDescription: propertyForm.shortDescription,
      bhk: propertyForm.bhk ? parseInt(propertyForm.bhk) : undefined,
      plotSize: propertyForm.plotSize || undefined,
      status: propertyForm.status,
      images: propertyForm.images,
      amenities: propertyForm.amenities,
      lat: propertyForm.lat ? parseFloat(propertyForm.lat) : undefined,
      lng: propertyForm.lng ? parseFloat(propertyForm.lng) : undefined,
      approved: propertyForm.approved,
    };

    if (editingProperty) {
      updateProperty(editingProperty.id, propertyData);
      toast.success('Property updated successfully');
    } else {
      addProperty(propertyData);
      toast.success('Property added successfully');
    }

    setShowPropertyForm(false);
    resetForm();
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl text-primary mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage properties and inquiries</p>
          </div>
        </div>

        <div className="flex gap-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab('properties')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
              activeTab === 'properties'
                ? 'border-accent text-accent'
                : 'border-transparent text-muted-foreground hover:text-primary'
            }`}
          >
            <Building2 className="w-5 h-5" />
            Properties ({properties.length})
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
              activeTab === 'inquiries'
                ? 'border-accent text-accent'
                : 'border-transparent text-muted-foreground hover:text-primary'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Inquiries ({inquiries.length})
          </button>
        </div>

        {activeTab === 'properties' && (
          <div>
            <div className="mb-6">
              <button
                onClick={() => {
                  resetForm();
                  setShowPropertyForm(true);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent/90 text-primary rounded-lg transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add New Property
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {properties.map((property) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-lg p-6 shadow-sm border border-border"
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full md:w-48 h-32 object-cover rounded-lg"
                    />

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg text-primary mb-1">{property.title}</h3>
                          <p className="text-sm text-muted-foreground">{property.location}</p>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditProperty(property)}
                            className="p-2 text-accent hover:bg-accent/10 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProperty(property.id)}
                            className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="text-sm px-2 py-1 bg-secondary rounded">
                          {property.type}
                        </span>
                        <span className="text-sm px-2 py-1 bg-accent/10 text-accent rounded">
                          ₹{(property.price / 100000).toFixed(2)} L
                        </span>
                        {property.approved && (
                          <span className="text-sm px-2 py-1 bg-green-100 text-green-700 rounded">
                            Approved
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {property.shortDescription}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {properties.length === 0 && (
                <div className="text-center py-12 bg-white rounded-lg">
                  <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">No properties yet. Add your first property!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <div className="grid grid-cols-1 gap-4">
            {inquiries.map((inquiry) => {
              const property = inquiry.propertyId
                ? properties.find(p => p.id === inquiry.propertyId)
                : null;

              return (
                <motion.div
                  key={inquiry.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-lg p-6 shadow-sm border border-border"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg text-primary">{inquiry.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(inquiry.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div>
                      <span className="text-sm text-muted-foreground">Phone:</span>
                      <p className="text-primary">{inquiry.phone}</p>
                    </div>

                    {inquiry.preferredLocation && (
                      <div>
                        <span className="text-sm text-muted-foreground">Preferred Location:</span>
                        <p className="text-primary">{inquiry.preferredLocation}</p>
                      </div>
                    )}

                    {inquiry.budget && (
                      <div>
                        <span className="text-sm text-muted-foreground">Budget:</span>
                        <p className="text-primary">{inquiry.budget}</p>
                      </div>
                    )}

                    {property && (
                      <div>
                        <span className="text-sm text-muted-foreground">Property:</span>
                        <p className="text-primary">{property.title}</p>
                      </div>
                    )}
                  </div>

                  {inquiry.message && (
                    <div className="pt-3 border-t border-border">
                      <span className="text-sm text-muted-foreground">Message:</span>
                      <p className="text-primary mt-1">{inquiry.message}</p>
                    </div>
                  )}
                </motion.div>
              );
            })}

            {inquiries.length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg">
                <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No inquiries yet</p>
              </div>
            )}
          </div>
        )}
      </div>

      {showPropertyForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 max-w-3xl w-full my-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-primary">
                {editingProperty ? 'Edit Property' : 'Add New Property'}
              </h3>
              <button
                onClick={() => {
                  setShowPropertyForm(false);
                  resetForm();
                }}
                className="text-muted-foreground hover:text-primary"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmitProperty} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm text-muted-foreground mb-1">
                    Property Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={propertyForm.title}
                    onChange={(e) => setPropertyForm({ ...propertyForm, title: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., Luxury Villa in Gomti Nagar"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Location *</label>
                  <select
                    required
                    value={propertyForm.location}
                    onChange={(e) => setPropertyForm({ ...propertyForm, location: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select Location</option>
                    {locations.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={propertyForm.price}
                    onChange={(e) => setPropertyForm({ ...propertyForm, price: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., 5000000"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Type *</label>
                  <select
                    required
                    value={propertyForm.type}
                    onChange={(e) => setPropertyForm({ ...propertyForm, type: e.target.value as Property['type'] })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="Plot">Plot</option>
                    <option value="Flat">Flat</option>
                    <option value="Villa">Villa</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Status *</label>
                  <select
                    required
                    value={propertyForm.status}
                    onChange={(e) => setPropertyForm({ ...propertyForm, status: e.target.value as Property['status'] })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="Ready to Move">Ready to Move</option>
                    <option value="Under Construction">Under Construction</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-1">BHK</label>
                  <input
                    type="number"
                    value={propertyForm.bhk}
                    onChange={(e) => setPropertyForm({ ...propertyForm, bhk: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., 3"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Plot Size</label>
                  <input
                    type="text"
                    value={propertyForm.plotSize}
                    onChange={(e) => setPropertyForm({ ...propertyForm, plotSize: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., 1500 sq ft"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm text-muted-foreground mb-1">
                    Short Description *
                  </label>
                  <input
                    type="text"
                    required
                    value={propertyForm.shortDescription}
                    onChange={(e) =>
                      setPropertyForm({ ...propertyForm, shortDescription: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Brief description for property card"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm text-muted-foreground mb-1">
                    Full Description *
                  </label>
                  <textarea
                    required
                    value={propertyForm.description}
                    onChange={(e) =>
                      setPropertyForm({ ...propertyForm, description: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="Detailed description of the property"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm text-muted-foreground mb-1">
                    Images * (Add image URLs)
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="url"
                      value={propertyForm.imageInput}
                      onChange={(e) =>
                        setPropertyForm({ ...propertyForm, imageInput: e.target.value })
                      }
                      className="flex-1 px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="https://example.com/image.jpg"
                    />
                    <button
                      type="button"
                      onClick={handleAddImage}
                      className="px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent/90"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {propertyForm.images.map((img, index) => (
                      <div
                        key={index}
                        className="relative group w-24 h-24 rounded-lg overflow-hidden border border-border"
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                        >
                          <Trash2 className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm text-muted-foreground mb-1">Amenities</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={propertyForm.amenityInput}
                      onChange={(e) =>
                        setPropertyForm({ ...propertyForm, amenityInput: e.target.value })
                      }
                      className="flex-1 px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="e.g., Swimming Pool"
                    />
                    <button
                      type="button"
                      onClick={handleAddAmenity}
                      className="px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent/90"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {propertyForm.amenities.map((amenity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-1 bg-secondary rounded-full"
                      >
                        <span className="text-sm">{amenity}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveAmenity(index)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Latitude</label>
                  <input
                    type="text"
                    value={propertyForm.lat}
                    onChange={(e) => setPropertyForm({ ...propertyForm, lat: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., 26.8467"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Longitude</label>
                  <input
                    type="text"
                    value={propertyForm.lng}
                    onChange={(e) => setPropertyForm({ ...propertyForm, lng: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., 80.9462"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={propertyForm.approved}
                      onChange={(e) =>
                        setPropertyForm({ ...propertyForm, approved: e.target.checked })
                      }
                      className="w-4 h-4 text-accent rounded focus:ring-accent"
                    />
                    <span className="text-sm">Mark as Approved Project</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => {
                    setShowPropertyForm(false);
                    resetForm();
                  }}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-accent hover:bg-accent/90 text-primary rounded-lg transition-colors"
                >
                  {editingProperty ? 'Update Property' : 'Add Property'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
