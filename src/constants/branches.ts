export interface Branch {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  hours: string;
  latitude: number;
  longitude: number;
}

export const BRANCHES: Branch[] = [
  {
    id: 'branch-mysuru',
    name: 'Mysuru - Heritage',
    city: 'Mysuru',
    state: 'Karnataka',
    address: 'Sayyaji Rao Road, Mysuru 570001',
    phone: '+91 98450 00001',
    hours: '7:00 AM - 10:00 PM',
    latitude: 12.2958,
    longitude: 76.6394,
  },
  {
    id: 'branch-bengaluru-1',
    name: 'Bengaluru - Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: '100 Feet Road, Indiranagar, Bengaluru 560008',
    phone: '+91 98450 00002',
    hours: '7:00 AM - 10:00 PM',
    latitude: 12.9716,
    longitude: 77.6412,
  },
  {
    id: 'branch-chennai',
    name: 'Chennai - T. Nagar',
    city: 'Chennai',
    state: 'Tamil Nadu',
    address: 'Thygaraya Road, T. Nagar, Chennai 600017',
    phone: '+91 98450 00003',
    hours: '7:00 AM - 10:00 PM',
    latitude: 13.0376,
    longitude: 80.2265,
  },
  {
    id: 'branch-hyderabad',
    name: 'Hyderabad - Banjara Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Banjara Hills Road No. 12, Hyderabad 500034',
    phone: '+91 98450 00004',
    hours: '7:00 AM - 10:00 PM',
    latitude: 17.3850,
    longitude: 78.4867,
  },
  {
    id: 'branch-coimbatore',
    name: 'Coimbatore - RS Puram',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    address: 'Bharathi Street, RS Puram, Coimbatore 641002',
    phone: '+91 98450 00005',
    hours: '7:00 AM - 10:00 PM',
    latitude: 11.0087,
    longitude: 76.9754,
  },
  {
    id: 'branch-mangaluru',
    name: 'Mangaluru - Hampankatta',
    city: 'Mangaluru',
    state: 'Karnataka',
    address: 'KMC Road, Hampankatta, Mangaluru 575001',
    phone: '+91 98450 00006',
    hours: '7:00 AM - 10:00 PM',
    latitude: 12.8651,
    longitude: 74.8456,
  },
];
