import type { User, Document } from "@shared/schema";

const API_BASE = "/api";

export async function login(phoneNumber: string, password: string): Promise<User> {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ phoneNumber, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Login failed");
  }

  const data = await response.json();
  return data.user;
}

export async function sendOTP(phoneNumber: string): Promise<{ success: boolean; message: string }> {
  const response = await fetch(`${API_BASE}/auth/send-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ phoneNumber }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to send OTP");
  }

  return await response.json();
}

export async function verifyOTP(phoneNumber: string, otp: string): Promise<User> {
  const response = await fetch(`${API_BASE}/auth/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ phoneNumber, otp }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Invalid OTP");
  }

  const data = await response.json();
  return data.user;
}

export async function logout(): Promise<void> {
  const response = await fetch(`${API_BASE}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Logout failed");
  }
}

export async function register(phoneNumber: string, password: string, name?: string): Promise<User> {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ phoneNumber, password, name }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Registration failed");
  }

  const data = await response.json();
  return data.user;
}

export async function uploadDocument(
  clientPhoneNumber: string,
  file: File,
  category: string,
  financialYear: string,
  description?: string
): Promise<Document> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("clientPhoneNumber", clientPhoneNumber);
  formData.append("category", category);
  formData.append("financialYear", financialYear);
  if (description) {
    formData.append("description", description);
  }

  const response = await fetch(`${API_BASE}/documents/upload`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Upload failed");
  }

  const data = await response.json();
  return data.document;
}

export interface BatchUploadResult {
  documents: Document[];
  errors?: Array<{ fileName: string; error: string }>;
  totalFiles: number;
  successCount: number;
  errorCount: number;
}

export async function uploadMultipleDocuments(
  clientPhoneNumber: string,
  files: File[],
  category: string,
  financialYear: string,
  description?: string
): Promise<BatchUploadResult> {
  const formData = new FormData();
  files.forEach(file => {
    formData.append("files", file);
  });
  formData.append("clientPhoneNumber", clientPhoneNumber);
  formData.append("category", category);
  formData.append("financialYear", financialYear);
  if (description) {
    formData.append("description", description);
  }

  const response = await fetch(`${API_BASE}/documents/batch-upload`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Batch upload failed");
  }

  return await response.json();
}

export async function getDocuments(clientPhoneNumber?: string): Promise<Document[]> {
  const url = clientPhoneNumber
    ? `${API_BASE}/documents?clientPhoneNumber=${encodeURIComponent(clientPhoneNumber)}`
    : `${API_BASE}/documents`;

  const response = await fetch(url, {
    credentials: "include",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch documents");
  }

  const data = await response.json();
  return data.documents;
}

export async function previewDocument(id: string): Promise<void> {
  window.open(`${API_BASE}/documents/${id}/preview`, "_blank");
}

export async function downloadDocument(id: string): Promise<void> {
  window.open(`${API_BASE}/documents/${id}/download`, "_blank");
}

export async function deleteDocument(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/documents/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Delete failed");
  }
}

export async function cleanupInvalidClient(phoneNumber: string): Promise<{ success: boolean; deletedDocuments: number }> {
  const response = await fetch(`${API_BASE}/clients/cleanup-invalid`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ phoneNumber }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Cleanup failed");
  }

  return await response.json();
}

export async function updateAdminProfile(data: { name?: string; phoneNumber?: string; password?: string }): Promise<User> {
  const response = await fetch(`${API_BASE}/admin/profile`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to update profile");
  }

  const result = await response.json();
  return result.user;
}

export interface ClientWithCount extends Omit<User, 'password'> {
  documentCount: number;
}

export async function getAllClients(): Promise<ClientWithCount[]> {
  const response = await fetch(`${API_BASE}/clients`, {
    credentials: "include",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch clients");
  }

  const data = await response.json();
  return data.clients;
}

export interface RegisterClientData {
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
}

export async function registerClient(data: RegisterClientData): Promise<User> {
  const response = await fetch(`${API_BASE}/admin/register-client`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to register client");
  }

  const result = await response.json();
  return result.client;
}
