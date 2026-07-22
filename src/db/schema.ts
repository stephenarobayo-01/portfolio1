import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull().default("Branding"),
  description: text("description").notNull().default(""),
  thumbnailUrl: text("thumbnail_url").notNull().default(""),
  projectUrl: text("project_url").notNull().default(""),
  clientName: text("client_name").notNull().default(""),
  clientEmail: text("client_email").notNull().default(""),
  completed: boolean("completed").notNull().default(false),
  clientNotified: boolean("client_notified").notNull().default(false),
  featured: boolean("featured").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull().default(""),
  content: text("content").notNull().default(""),
  coverUrl: text("cover_url").notNull().default(""),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull().default(""),
  content: text("content").notNull(),
  rating: integer("rating").notNull().default(5),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const contacts = pgTable("contacts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().default(""),
  phone: text("phone").notNull().default(""),
  company: text("company").notNull().default(""),
  service: text("service").notNull().default(""),
  budget: text("budget").notNull().default(""),
  notes: text("notes").notNull().default(""),
  source: text("source").notNull().default("manual"), // manual | hire | masterclass | chat
  status: text("status").notNull().default("new"), // new | contacted | negotiating | client | closed
  followUpCount: integer("follow_up_count").notNull().default(0),
  lastFollowUpAt: timestamp("last_follow_up_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type InvoiceItem = { description: string; quantity: number; price: number };

export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  number: text("number").notNull().unique(),
  receiptNumber: text("receipt_number"),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email").notNull().default(""),
  clientPhone: text("client_phone").notNull().default(""),
  items: jsonb("items").$type<InvoiceItem[]>().notNull().default([]),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("sent"), // draft | sent | paid
  dueDate: text("due_date").notNull().default(""),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const registrations = pgTable("registrations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  role: text("role").notNull(), // user | bot
  content: text("content").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
