export type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  thumbnailUrl: string;
  projectUrl: string;
  clientName: string;
  clientEmail: string;
  completed: boolean;
  clientNotified: boolean;
  featured: boolean;
  createdAt: string;
};

export type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverUrl: string;
  published: boolean;
  createdAt: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  createdAt: string;
};

export type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  notes: string;
  source: string;
  status: string;
  followUpCount: number;
  lastFollowUpAt: string | null;
  createdAt: string;
};

export type InvoiceItem = { description: string; quantity: number; price: number };

export type Invoice = {
  id: number;
  number: string;
  receiptNumber: string | null;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  items: InvoiceItem[];
  notes: string;
  status: string;
  dueDate: string;
  paidAt: string | null;
  createdAt: string;
};
