
export interface App {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  price: string;
  iconUrl: string;
  features: string[];
  screenshots: string[];
}

export interface Expert {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  photoUrl: string;
  contactInfo: string;
}

export interface Lead {
  id: string;
  name: string;
  contact: string;
  requirements: string;
  status: 'New' | 'Contacted' | 'Closed';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: 'Active' | 'Past Due' | 'Canceled';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  recommendation?: {
    type: 'app' | 'expert';
    id: string;
  };
  isLeadForm?: boolean;
}
