
import { db } from "./db";
import { announcements, type InsertAnnouncement, type Announcement } from "@shared/schema";

export interface IStorage {
  getAnnouncements(): Promise<Announcement[]>;
}

export class DatabaseStorage implements IStorage {
  async getAnnouncements(): Promise<Announcement[]> {
    if (!db) {
      return [];
    }

    return await db.select().from(announcements);
  }
}

export const storage = new DatabaseStorage();
