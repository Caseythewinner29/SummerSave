// Local data layer for SummerSave. No server and no account: income,
// expenses, and settings are stored in the browser's localStorage on this
// device. The interface mirrors what the pages already call, so swapping
// this for a hosted database later only means changing this one file.

const KEYS = {
  IncomeEntry: "summersave_income_entries",
  ExpenseEntry: "summersave_expense_entries",
  Settings: "summersave_settings",
};
const PROFILE_KEY = "summersave_profile";

function readJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function sortItems(items, sort) {
  if (!sort) return [...items];
  const descending = sort.startsWith("-");
  const field = descending ? sort.slice(1) : sort;
  return [...items].sort((a, b) => {
    const av = a[field] ?? "";
    const bv = b[field] ?? "";
    const cmp = av < bv ? -1 : av > bv ? 1 : 0;
    return descending ? -cmp : cmp;
  });
}

function makeEntity(key) {
  const read = () => {
    const items = readJSON(key, []);
    return Array.isArray(items) ? items : [];
  };
  const write = (items) => localStorage.setItem(key, JSON.stringify(items));
  return {
    async list(sort, limit = 500) {
      return sortItems(read(), sort).slice(0, limit);
    },
    async filter(criteria = {}, sort, limit = 500) {
      const items = read().filter((item) =>
        Object.entries(criteria).every(([field, value]) => item[field] === value)
      );
      return sortItems(items, sort).slice(0, limit);
    },
    async get(id) {
      return read().find((item) => item.id === id) ?? null;
    },
    async create(data) {
      const now = new Date().toISOString();
      const item = { id: crypto.randomUUID(), ...data, created_date: now, updated_date: now };
      const items = read();
      items.push(item);
      write(items);
      return item;
    },
    async bulkCreate(rows) {
      const created = [];
      for (const row of rows || []) created.push(await this.create(row));
      return created;
    },
    async update(id, data) {
      const items = read();
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) throw new Error("Record not found");
      items[index] = { ...items[index], ...data, updated_date: new Date().toISOString() };
      write(items);
      return items[index];
    },
    async delete(id) {
      write(read().filter((item) => item.id !== id));
      return { id };
    },
  };
}

const DEFAULT_PROFILE = { id: "local-user", full_name: "Casey Goldstein", email: "" };

export const localClient = {
  entities: {
    IncomeEntry: makeEntity(KEYS.IncomeEntry),
    ExpenseEntry: makeEntity(KEYS.ExpenseEntry),
    Settings: makeEntity(KEYS.Settings),
  },
  auth: {
    async me() {
      return { ...DEFAULT_PROFILE, ...readJSON(PROFILE_KEY, {}) };
    },
    async updateMe(data) {
      const profile = { ...(await this.me()), ...data };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      return profile;
    },
    async isAuthenticated() {
      return true;
    },
    logout() {},
    redirectToLogin() {},
  },
};
