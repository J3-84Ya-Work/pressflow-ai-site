import { APPS_DATA, MOCK_EXPERTS } from '../constants';
import { App, Expert, Lead, User, ChatMessage } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic API request handler
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API Error: ${response.status} - ${error}`);
  }

  return response.json();
}

// Apps API
export const appsApi = {
  getAll: () => apiRequest<App[]>('/Apps'),
  getById: (id: string) => apiRequest<App>(`/Apps/${id}`),
  create: (app: Omit<App, 'id'>) =>
    apiRequest<App>('/Apps', {
      method: 'POST',
      body: JSON.stringify(app),
    }),
  update: (id: string, app: App) =>
    apiRequest<App>(`/Apps/${id}`, {
      method: 'PUT',
      body: JSON.stringify(app),
    }),
  delete: (id: string) =>
    apiRequest<void>(`/Apps/${id}`, {
      method: 'DELETE',
    }),
};

// Experts API
export const expertsApi = {
  getAll: () => apiRequest<Expert[]>('/Experts'),
  getById: (id: string) => apiRequest<Expert>(`/Experts/${id}`),
  create: (expert: Omit<Expert, 'id'>) =>
    apiRequest<Expert>('/Experts', {
      method: 'POST',
      body: JSON.stringify(expert),
    }),
  update: (id: string, expert: Expert) =>
    apiRequest<Expert>(`/Experts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(expert),
    }),
  delete: (id: string) =>
    apiRequest<void>(`/Experts/${id}`, {
      method: 'DELETE',
    }),
};

// Leads API
export const leadsApi = {
  getAll: () => apiRequest<Lead[]>('/Leads'),
  getById: (id: string) => apiRequest<Lead>(`/Leads/${id}`),
  create: (lead: Omit<Lead, 'id' | 'createdAt'>) =>
    apiRequest<Lead>('/Leads', {
      method: 'POST',
      body: JSON.stringify(lead),
    }),
  update: (id: string, lead: Lead) =>
    apiRequest<Lead>(`/Leads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(lead),
    }),
  delete: (id: string) =>
    apiRequest<void>(`/Leads/${id}`, {
      method: 'DELETE',
    }),
};

// Users API
export const usersApi = {
  getAll: () => apiRequest<User[]>('/Users'),
  getById: (id: string) => apiRequest<User>(`/Users/${id}`),
  create: (user: Omit<User, 'id'>) =>
    apiRequest<User>('/Users', {
      method: 'POST',
      body: JSON.stringify(user),
    }),
  update: (id: string, user: User) =>
    apiRequest<User>(`/Users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(user),
    }),
  delete: (id: string) =>
    apiRequest<void>(`/Users/${id}`, {
      method: 'DELETE',
    }),
};

// Chatbot API
// Demo build: the production chatbot is a server-side LLM intent classifier.
// Here a keyword match over the catalogue stands in for it, in the browser.
const words = (t: string) => t.toLowerCase().match(/[a-z]+/g) ?? [];
export const chatbotApi = {
  query: async (query: string) => {
    const q = new Set(words(query));
    const score = (bag: string[]) => bag.flatMap(words).filter((w) => q.has(w)).length;
    const app = [...APPS_DATA].sort((a, b) => score([b.title, ...b.keywords, b.description]) - score([a.title, ...a.keywords, a.description]))[0];
    const expert = MOCK_EXPERTS.find((e) => score([e.specialty]) > 0);
    if (app && score([app.title, ...app.keywords, app.description]) > 0)
      return { intent: 'RECOMMEND_APP', responseText: `${app.title} looks like a fit: ${app.description}`, appId: app.id };
    if (expert) return { intent: 'RECOMMEND_EXPERT', responseText: `${expert.name} specialises in ${expert.specialty}.`, expertId: expert.id };
    return { intent: 'CUSTOM_SOLUTION_INQUIRY', responseText: "Nothing in the catalogue matches yet. Leave your details and we'll scope a custom build." };
  },
};

// Export all APIs
export default {
  apps: appsApi,
  experts: expertsApi,
  leads: leadsApi,
  users: usersApi,
  chatbot: chatbotApi,
};
