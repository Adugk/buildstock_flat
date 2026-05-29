// ===== SUPABASE CLIENT =====
// Users set their own URL and key in Settings. Stored in localStorage.

window.DB = {
  client: null,
  user: null,

  getConfig() {
    return {
      url: localStorage.getItem('bs_supa_url') || '',
      key: localStorage.getItem('bs_supa_key') || '',
    };
  },

  init() {
    const { url, key } = this.getConfig();
    if (!url || !key) return false;
    try {
      this.client = supabase.createClient(url, key);
      return true;
    } catch(e) {
      console.error('Supabase init error:', e);
      return false;
    }
  },

  isConfigured() {
    const { url, key } = this.getConfig();
    return !!(url && key);
  },

  // ===== AUTH =====
  async signIn(email, password) {
    if (!this.client) throw new Error('Not configured');
    const { data, error } = await this.client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    this.user = data.user;
    return data.user;
  },

  async signUp(email, password, fullName) {
    if (!this.client) throw new Error('Not configured');
    const { data, error } = await this.client.auth.signUp({
      email, password,
      options: { data: { full_name: fullName } }
    });
    if (error) throw error;
    this.user = data.user;
    return data.user;
  },

  async signOut() {
    if (!this.client) return;
    await this.client.auth.signOut();
    this.user = null;
  },

  async getSession() {
    if (!this.client) return null;
    const { data } = await this.client.auth.getSession();
    this.user = data?.session?.user || null;
    return data?.session;
  },

  onAuthChange(cb) {
    if (!this.client) return;
    this.client.auth.onAuthStateChange((event, session) => {
      this.user = session?.user || null;
      cb(event, session);
    });
  },

  // ===== PRODUCTS =====
  async getProducts() {
    const { data, error } = await this.client
      .from('products').select('*').order('name');
    if (error) throw error;
    return data || [];
  },

  async addProduct(p) {
    const { data, error } = await this.client
      .from('products').insert([p]).select().single();
    if (error) throw error;
    return data;
  },

  async updateProduct(id, updates) {
    const { data, error } = await this.client
      .from('products').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },

  async deleteProduct(id) {
    const { error } = await this.client
      .from('products').delete().eq('id', id);
    if (error) throw error;
  },

  // ===== EMPLOYEES =====
  async getEmployees() {
    const { data, error } = await this.client
      .from('employees').select('*').order('name');
    if (error) throw error;
    return data || [];
  },

  async addEmployee(e) {
    const { data, error } = await this.client
      .from('employees').insert([e]).select().single();
    if (error) throw error;
    return data;
  },

  async updateEmployee(id, updates) {
    const { data, error } = await this.client
      .from('employees').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },

  async deleteEmployee(id) {
    const { error } = await this.client
      .from('employees').delete().eq('id', id);
    if (error) throw error;
  },

  // ===== SALES =====
  async getSales() {
    const { data, error } = await this.client
      .from('sales').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async addSale(sale) {
    const { data, error } = await this.client
      .from('sales').insert([sale]).select().single();
    if (error) throw error;
    return data;
  },

  // ===== REAL-TIME =====
  subscribeAll(onChange) {
    if (!this.client) return null;
    const channel = this.client
      .channel('buildstock-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, onChange)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'employees' }, onChange)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'sales' }, onChange)
      .subscribe();
    return channel;
  },
};

// ===== SQL SETUP (shown in settings) =====
window.SUPABASE_SQL = `
-- Run this in Supabase SQL Editor to set up your database:

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  cost numeric not null default 0,
  price numeric not null default 0,
  qty integer not null default 0,
  created_at timestamptz default now()
);

create table if not exists employees (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  phone text,
  created_at timestamptz default now()
);

create table if not exists sales (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id),
  product_name text,
  employee_id uuid references employees(id),
  qty integer not null,
  revenue numeric not null,
  profit numeric not null,
  notes text,
  created_at timestamptz default now()
);

-- Enable Row Level Security (optional but recommended)
alter table products enable row level security;
alter table employees enable row level security;
alter table sales enable row level security;

-- Allow all authenticated users to read/write
create policy "auth users" on products for all using (auth.role() = 'authenticated');
create policy "auth users" on employees for all using (auth.role() = 'authenticated');
create policy "auth users" on sales for all using (auth.role() = 'authenticated');
`.trim();
