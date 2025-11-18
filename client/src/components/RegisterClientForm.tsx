import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface RegisterClientFormProps {
  onRegister: (data: {
    phoneNumber: string;
    name?: string;
    email?: string;
    businessName?: string;
    gstNumber?: string;
    panNumber?: string;
    aadhaarNumber?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      pincode?: string;
    };
  }) => Promise<void>;
  onCancel: () => void;
}

export default function RegisterClientForm({ onRegister, onCancel }: RegisterClientFormProps) {
  const [formData, setFormData] = useState({
    phoneNumber: "",
    name: "",
    email: "",
    businessName: "",
    gstNumber: "",
    panNumber: "",
    aadhaarNumber: "",
    addressStreet: "",
    addressCity: "",
    addressState: "",
    addressPincode: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Build address object only if any address field is filled
      const hasAddress = formData.addressStreet || formData.addressCity || formData.addressState || formData.addressPincode;
      const address = hasAddress ? {
        ...(formData.addressStreet && { street: formData.addressStreet }),
        ...(formData.addressCity && { city: formData.addressCity }),
        ...(formData.addressState && { state: formData.addressState }),
        ...(formData.addressPincode && { pincode: formData.addressPincode }),
      } : undefined;
      
      const dataToSubmit = {
        phoneNumber: formData.phoneNumber,
        ...(formData.name && { name: formData.name }),
        ...(formData.email && { email: formData.email }),
        ...(formData.businessName && { businessName: formData.businessName }),
        ...(formData.gstNumber && { gstNumber: formData.gstNumber }),
        ...(formData.panNumber && { panNumber: formData.panNumber }),
        ...(formData.aadhaarNumber && { aadhaarNumber: formData.aadhaarNumber }),
        ...(address && { address }),
      };
      
      await onRegister(dataToSubmit);
      // Reset form
      setFormData({
        phoneNumber: "",
        name: "",
        email: "",
        businessName: "",
        gstNumber: "",
        panNumber: "",
        aadhaarNumber: "",
        addressStreet: "",
        addressCity: "",
        addressState: "",
        addressPincode: "",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="phoneNumber">Phone Number *</Label>
        <Input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={formData.phoneNumber}
          onChange={handleChange}
          className="font-mono"
          data-testid="input-register-phone"
          required
        />
        <p className="text-xs text-muted-foreground">Include country code (e.g., +91 for India)</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Client Name</Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="John Doe"
          value={formData.name}
          onChange={handleChange}
          data-testid="input-register-name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="john@example.com"
          value={formData.email}
          onChange={handleChange}
          data-testid="input-register-email"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="businessName">Business Name</Label>
        <Input
          id="businessName"
          name="businessName"
          type="text"
          placeholder="ABC Corporation Pvt Ltd"
          value={formData.businessName}
          onChange={handleChange}
          data-testid="input-register-business"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="panNumber">PAN Number</Label>
          <Input
            id="panNumber"
            name="panNumber"
            type="text"
            placeholder="ABCDE1234F"
            value={formData.panNumber}
            onChange={handleChange}
            className="uppercase"
            maxLength={10}
            data-testid="input-register-pan"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gstNumber">GST Number</Label>
          <Input
            id="gstNumber"
            name="gstNumber"
            type="text"
            placeholder="22ABCDE1234F1Z5"
            value={formData.gstNumber}
            onChange={handleChange}
            className="uppercase"
            maxLength={15}
            data-testid="input-register-gst"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="aadhaarNumber">Aadhaar Number</Label>
        <Input
          id="aadhaarNumber"
          name="aadhaarNumber"
          type="text"
          placeholder="1234 5678 9012"
          value={formData.aadhaarNumber}
          onChange={handleChange}
          maxLength={12}
          data-testid="input-register-aadhaar"
        />
      </div>

      <div className="space-y-3">
        <Label className="text-base font-semibold">Address</Label>
        <div className="space-y-3 pl-1">
          <div className="space-y-2">
            <Label htmlFor="addressStreet" className="text-sm">Street Address</Label>
            <Input
              id="addressStreet"
              name="addressStreet"
              type="text"
              placeholder="Building No., Street Name"
              value={formData.addressStreet}
              onChange={handleChange}
              data-testid="input-register-address-street"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="addressCity" className="text-sm">City</Label>
              <Input
                id="addressCity"
                name="addressCity"
                type="text"
                placeholder="City"
                value={formData.addressCity}
                onChange={handleChange}
                data-testid="input-register-address-city"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="addressState" className="text-sm">State</Label>
              <Input
                id="addressState"
                name="addressState"
                type="text"
                placeholder="State"
                value={formData.addressState}
                onChange={handleChange}
                data-testid="input-register-address-state"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="addressPincode" className="text-sm">Pincode</Label>
            <Input
              id="addressPincode"
              name="addressPincode"
              type="text"
              placeholder="123456"
              value={formData.addressPincode}
              onChange={handleChange}
              maxLength={6}
              data-testid="input-register-address-pincode"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          data-testid="button-cancel-register"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting || !formData.phoneNumber}
          data-testid="button-submit-register"
        >
          {isSubmitting ? "Registering..." : "Register Client"}
        </Button>
      </div>
    </form>
  );
}
