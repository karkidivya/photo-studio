import { customType, integer, pgSchema, serial, text, timestamp, index } from "drizzle-orm/pg-core";

// All studio tables live in their own Postgres schema. This Neon database is shared
// with another app whose tables are in "public"; never touch those.
export const studio = pgSchema("studio");

const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType: () => "bytea",
});

/** Enquiries sent from the contact form. */
export const enquiries = studio.table(
  "enquiries",
  {
    id: serial("id").primaryKey(),
    type: text("type").notNull(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    date: text("date"),
    venue: text("venue"),
    message: text("message"),
    status: text("status").notNull().default("new"), // new | replied | booked | closed
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("enquiries_status_idx").on(t.status), index("enquiries_created_idx").on(t.createdAt)]
);

/** Photos uploaded in the admin, placed into a site section ("slot"). */
export const photos = studio.table(
  "photos",
  {
    id: serial("id").primaryKey(),
    slot: text("slot").notNull(),
    position: integer("position").notNull().default(0),
    title: text("title").notNull().default(""),
    mime: text("mime").notNull(),
    width: integer("width").notNull(),
    height: integer("height").notNull(),
    size: integer("size").notNull(),
    data: bytea("data").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("photos_slot_idx").on(t.slot, t.position)]
);

/** Studio details editable in the admin (phone, links, …). */
export const settings = studio.table("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
