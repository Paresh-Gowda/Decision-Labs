export const templates = {
  event: {
    name: 'College event', icon: '🎪', description: 'Plan a fest, club event or campus programme.',
    inputs: [
      { id: 'tickets', label: 'Ticket revenue', unit: '₹', low: 50000, likely: 80000, high: 120000, type: 'revenue' },
      { id: 'sponsor', label: 'Sponsorship', unit: '₹', low: 10000, likely: 30000, high: 60000, type: 'revenue' },
      { id: 'venue', label: 'Venue & setup', unit: '₹', low: 20000, likely: 30000, high: 45000, type: 'cost' },
      { id: 'marketing', label: 'Marketing & promotion', unit: '₹', low: 5000, likely: 10000, high: 18000, type: 'cost' },
      { id: 'operations', label: 'Food & operations', unit: '₹', low: 15000, likely: 22000, high: 35000, type: 'cost' }
    ]
  },
  purchase: {
    name: 'Equipment purchase', icon: '🧰', description: 'Compare buying equipment against renting it.',
    inputs: [
      { id: 'usage', label: 'Expected usage value / savings', unit: '₹', low: 30000, likely: 50000, high: 75000, type: 'revenue' },
      { id: 'resale', label: 'Resale value', unit: '₹', low: 5000, likely: 12000, high: 20000, type: 'revenue' },
      { id: 'purchase', label: 'Purchase price', unit: '₹', low: 35000, likely: 42000, high: 52000, type: 'cost' },
      { id: 'maintenance', label: 'Maintenance & running cost', unit: '₹', low: 3000, likely: 6000, high: 10000, type: 'cost' }
    ]
  },
  business: {
    name: 'Small business', icon: '🏪', description: 'Test the numbers behind a stall, shop or service.',
    inputs: [
      { id: 'sales', label: 'Sales revenue', unit: '₹', low: 60000, likely: 90000, high: 140000, type: 'revenue' },
      { id: 'materials', label: 'Materials & inventory', unit: '₹', low: 18000, likely: 28000, high: 42000, type: 'cost' },
      { id: 'rent', label: 'Rent & utilities', unit: '₹', low: 10000, likely: 15000, high: 22000, type: 'cost' },
      { id: 'staff', label: 'Staff & operations', unit: '₹', low: 12000, likely: 18000, high: 28000, type: 'cost' }
    ]
  }
};

export const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0);
