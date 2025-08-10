import { type User, type InsertUser, type Customer, type InsertCustomer, type Lead, type InsertLead, type Interaction, type InsertInteraction } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Customers
  getCustomers(search?: string): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer | undefined>;
  deleteCustomer(id: string): Promise<boolean>;

  // Leads
  getLeads(): Promise<Lead[]>;
  getLead(id: string): Promise<Lead | undefined>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead | undefined>;
  deleteLead(id: string): Promise<boolean>;

  // Interactions
  getInteractions(customerId?: string, leadId?: string): Promise<Interaction[]>;
  createInteraction(interaction: InsertInteraction): Promise<Interaction>;

  // Analytics
  getMetrics(): Promise<{
    totalCustomers: number;
    activeLeads: number;
    closedDeals: number;
    totalRevenue: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private customers: Map<string, Customer>;
  private leads: Map<string, Lead>;
  private interactions: Map<string, Interaction>;

  constructor() {
    this.users = new Map();
    this.customers = new Map();
    this.leads = new Map();
    this.interactions = new Map();

    // Create default admin user
    this.createUser({
      username: "admin",
      password: "admin123",
      name: "Admin User",
      email: "admin@crm.com",
      role: "admin"
    });

    // Create sample data
    this.initSampleData();
  }

  private async initSampleData() {
    // Sample customers
    const customer1 = await this.createCustomer({
      name: "John Smith",
      email: "john.smith@techcorp.com",
      phone: "+1 (555) 123-4567",
      company: "Tech Corp",
      address: "123 Tech Street, Silicon Valley, CA 94105",
      notes: "Key decision maker for enterprise solutions"
    });

    const customer2 = await this.createCustomer({
      name: "Sarah Johnson",
      email: "sarah.johnson@acme.com",
      phone: "+1 (555) 987-6543",
      company: "Acme Inc",
      address: "456 Business Ave, New York, NY 10001",
      notes: "Interested in consulting services"
    });

    // Sample leads
    await this.createLead({
      customerId: customer1.id,
      company: "TechStart Inc",
      contactName: "Michael Brown",
      contactEmail: "m.brown@techstart.com",
      value: 25000,
      status: "new",
      priority: "high",
      description: "Enterprise software implementation project"
    });

    await this.createLead({
      company: "Future Corp",
      contactName: "Lisa Davis",
      contactEmail: "l.davis@futurecorp.com",
      value: 45000,
      status: "qualified",
      priority: "high",
      description: "Digital transformation initiative"
    });

    // Sample interactions
    await this.createInteraction({
      customerId: customer1.id,
      type: "call",
      description: "Initial consultation call to discuss project requirements and timeline"
    });

    await this.createInteraction({
      customerId: customer2.id,
      type: "email",
      description: "Sent proposal document and pricing information for consulting services"
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      email: insertUser.email || null,
      role: insertUser.role || "user",
    };
    this.users.set(id, user);
    return user;
  }

  async getCustomers(search?: string): Promise<Customer[]> {
    let customers = Array.from(this.customers.values());
    
    if (search) {
      const searchLower = search.toLowerCase();
      customers = customers.filter(customer => 
        customer.name.toLowerCase().includes(searchLower) ||
        customer.email?.toLowerCase().includes(searchLower) ||
        customer.company?.toLowerCase().includes(searchLower)
      );
    }

    return customers.sort((a, b) => a.name.localeCompare(b.name));
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const newCustomer: Customer = {
      ...customer,
      id,
      email: customer.email || null,
      phone: customer.phone || null,
      company: customer.company || null,
      address: customer.address || null,
      notes: customer.notes || null,
      status: customer.status || "active",
      createdAt: new Date(),
    };
    this.customers.set(id, newCustomer);
    return newCustomer;
  }

  async updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer | undefined> {
    const existing = this.customers.get(id);
    if (!existing) return undefined;

    const updated: Customer = { ...existing, ...customer };
    this.customers.set(id, updated);
    return updated;
  }

  async deleteCustomer(id: string): Promise<boolean> {
    return this.customers.delete(id);
  }

  async getLeads(): Promise<Lead[]> {
    return Array.from(this.leads.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getLead(id: string): Promise<Lead | undefined> {
    return this.leads.get(id);
  }

  async createLead(lead: InsertLead): Promise<Lead> {
    const id = randomUUID();
    const newLead: Lead = {
      ...lead,
      id,
      customerId: lead.customerId || null,
      contactEmail: lead.contactEmail || null,
      value: lead.value || null,
      status: lead.status || "new",
      priority: lead.priority || "medium",
      expectedCloseDate: lead.expectedCloseDate || null,
      description: lead.description || null,
      createdAt: new Date(),
    };
    this.leads.set(id, newLead);
    return newLead;
  }

  async updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead | undefined> {
    const existing = this.leads.get(id);
    if (!existing) return undefined;

    const updated: Lead = { ...existing, ...lead };
    this.leads.set(id, updated);
    return updated;
  }

  async deleteLead(id: string): Promise<boolean> {
    return this.leads.delete(id);
  }

  async getInteractions(customerId?: string, leadId?: string): Promise<Interaction[]> {
    let interactions = Array.from(this.interactions.values());

    if (customerId) {
      interactions = interactions.filter(i => i.customerId === customerId);
    }

    if (leadId) {
      interactions = interactions.filter(i => i.leadId === leadId);
    }

    return interactions.sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createInteraction(interaction: InsertInteraction): Promise<Interaction> {
    const id = randomUUID();
    const newInteraction: Interaction = {
      ...interaction,
      id,
      customerId: interaction.customerId || null,
      leadId: interaction.leadId || null,
      createdAt: new Date(),
    };
    this.interactions.set(id, newInteraction);
    return newInteraction;
  }

  async getMetrics(): Promise<{
    totalCustomers: number;
    activeLeads: number;
    closedDeals: number;
    totalRevenue: number;
  }> {
    const leads = Array.from(this.leads.values());
    const closedWonLeads = leads.filter(lead => lead.status === "closed_won");
    
    return {
      totalCustomers: this.customers.size,
      activeLeads: leads.filter(lead => !["closed_won", "closed_lost"].includes(lead.status)).length,
      closedDeals: closedWonLeads.length,
      totalRevenue: closedWonLeads.reduce((sum, lead) => sum + (lead.value || 0), 0),
    };
  }
}

export const storage = new MemStorage();
