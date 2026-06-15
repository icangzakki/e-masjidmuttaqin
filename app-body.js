
/* ============================== DESIGN TOKENS ============================== */
const C = {
  primary: '#6366F1',
  primaryDark: '#4F46E5',
  primarySoft: '#EEF2FF',
  income: '#16A34A',
  incomeSoft: '#DCFCE7',
  expense: '#DC2626',
  expenseSoft: '#FEE2E2',
  balance: '#2563EB',
  balanceSoft: '#DBEAFE',
  gold: '#CA8A04',
  goldSoft: '#FEF3C7',
  ink: '#1E1B2E',
  sub: '#6B7280',
  border: '#E7E8F0',
  bg: '#F5F6FA',
};

const CHART_PALETTE = ['#6366F1', '#22C55E', '#F59E0B', '#06B6D4', '#8B5CF6', '#EC4899', '#F97316', '#64748B'];

const ICON_MAP = {
  HandCoins, Coins, Building, PiggyBank, Landmark, Receipt, Users, Lamp, Droplets, Hammer, HeartHandshake,
  Gift, ShoppingCart, Car, BookOpen, Briefcase, Megaphone, Home, Zap,
};

/* ============================== LOGO ============================== */
function MosqueLogo({ size = 40 }) {
  return (
    <div className="rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size, background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})` }}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 32 32" fill="none">
        <path d="M16 4l-2.5 3h5L16 4z" fill="#FCD34D" />
        <rect x="14.5" y="7" width="3" height="2.5" fill="#FCD34D" />
        <path d="M6 28V18c0-5.5 4.5-10 10-10s10 4.5 10 10v10H6z" fill="#fff" />
        <path d="M11 28v-6a5 5 0 0110 0v6H11z" fill={C.primary} fillOpacity="0.85" />
        <rect x="3" y="27" width="26" height="2" rx="1" fill="#fff" />
      </svg>
    </div>
  );
}

/* ============================== FORMAT HELPERS ============================== */
const MONTHS_ID = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const MONTHS_SHORT_ID = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'];
const DAYS_ID = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];

const formatCurrency = (n) => {
  const val = Math.round(Number(n) || 0);
  const sign = val < 0 ? '-' : '';
  return `${sign}Rp ${Math.abs(val).toLocaleString('id-ID')}`;
};
const formatNumber = (n) => Math.round(Number(n) || 0).toLocaleString('id-ID');
const formatDateID = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getDate()} ${MONTHS_SHORT_ID[d.getMonth()]} ${d.getFullYear()}`;
};
const formatDateLongID = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return `${DAYS_ID[d.getDay()]}, ${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
};
const formatDateShortID = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getDate()} ${MONTHS_SHORT_ID[d.getMonth()]}`;
};
const toISO = (d) => {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};
const todayISO = () => toISO(new Date());
const genId = (p = 'id') => `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
const timeAgoID = (isoTimestamp) => {
  const diff = Date.now() - new Date(isoTimestamp).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Baru saja';
  if (mins < 60) return `${mins} menit lalu`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} jam lalu`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days} hari lalu`;
  return formatDateID(isoTimestamp.slice(0, 10));
};

/* ============================== SEED DATA ============================== */
function buildSeedData() {
  const incomeCategories = [
    { id: 'inc-jumat', name: 'Infaq Jumat', color: '#6366F1', icon: 'HandCoins' },
    { id: 'inc-harian', name: 'Infaq Harian', color: '#22C55E', icon: 'Coins' },
    { id: 'inc-pembangunan', name: 'Donasi Pembangunan', color: '#F59E0B', icon: 'Building' },
    { id: 'inc-zakat', name: 'Zakat', color: '#06B6D4', icon: 'PiggyBank' },
    { id: 'inc-wakaf', name: 'Wakaf', color: '#8B5CF6', icon: 'Landmark' },
    { id: 'inc-kotak', name: 'Kotak Amal', color: '#EC4899', icon: 'Receipt' },
  ];
  const expenseCategories = [
    { id: 'exp-operasional', name: 'Operasional Harian', color: '#6366F1', icon: 'Receipt' },
    { id: 'exp-honor', name: 'Honor Imam & Marbot', color: '#22C55E', icon: 'Users' },
    { id: 'exp-listrik', name: 'Listrik, Air & Internet', color: '#F59E0B', icon: 'Lamp' },
    { id: 'exp-kebersihan', name: 'Kebersihan & Perlengkapan', color: '#06B6D4', icon: 'Droplets' },
    { id: 'exp-kegiatan', name: 'Kegiatan & Acara', color: '#8B5CF6', icon: 'Users' },
    { id: 'exp-pemeliharaan', name: 'Pemeliharaan & Renovasi', color: '#EC4899', icon: 'Hammer' },
    { id: 'exp-sosial', name: 'Sosial & Santunan', color: '#F97316', icon: 'HeartHandshake' },
  ];
  const accounts = [
    { id: 'kas-tunai', name: 'Kas Tunai', openingBalance: 4500000 },
    { id: 'bank-bsi', name: 'Bank Syariah Indonesia', openingBalance: 18500000 },
  ];

  const T = (date, type, categoryId, description, amount, accountId) => ({
    id: genId('tx'), date, type, categoryId, description, amount, accountId,
  });

  const transactions = [
    T('2026-04-01','expense','exp-honor','Honor bulanan Imam, Khatib & Marbot - April', 3500000, 'bank-bsi'),
    T('2026-04-02','expense','exp-listrik','Pembayaran listrik PLN - Maret', 850000, 'kas-tunai'),
    T('2026-04-02','expense','exp-listrik','Pembayaran air PDAM - Maret', 220000, 'kas-tunai'),
    T('2026-04-03','income','inc-jumat','Infaq Sholat Jumat', 1450000, 'kas-tunai'),
    T('2026-04-05','income','inc-harian','Infaq kotak harian pekan 1', 620000, 'kas-tunai'),
    T('2026-04-07','expense','exp-kebersihan','Pembelian alat & bahan kebersihan', 310000, 'kas-tunai'),
    T('2026-04-10','income','inc-jumat','Infaq Sholat Jumat', 1380000, 'kas-tunai'),
    T('2026-04-12','income','inc-zakat','Zakat maal dari jamaah', 5000000, 'bank-bsi'),
    T('2026-04-14','expense','exp-kegiatan','Konsumsi kajian rutin malam Selasa', 450000, 'kas-tunai'),
    T('2026-04-17','income','inc-jumat','Infaq Sholat Jumat', 1520000, 'kas-tunai'),
    T('2026-04-18','income','inc-pembangunan','Donasi pembangunan menara dari donatur', 10000000, 'bank-bsi'),
    T('2026-04-19','expense','exp-pemeliharaan','Perbaikan AC ruang utama', 1750000, 'kas-tunai'),
    T('2026-04-20','income','inc-harian','Infaq kotak harian pekan 3', 580000, 'kas-tunai'),
    T('2026-04-22','expense','exp-sosial','Santunan anak yatim dhuafa', 2000000, 'bank-bsi'),
    T('2026-04-24','income','inc-jumat','Infaq Sholat Jumat', 1610000, 'kas-tunai'),
    T('2026-04-26','expense','exp-operasional','Pembelian air mineral & konsumsi harian', 280000, 'kas-tunai'),
    T('2026-04-28','income','inc-wakaf','Wakaf tunai untuk perpustakaan masjid', 3000000, 'bank-bsi'),
    T('2026-04-29','expense','exp-kegiatan','Perlengkapan kajian Subuh', 195000, 'kas-tunai'),
    T('2026-05-01','expense','exp-honor','Honor bulanan Imam, Khatib & Marbot - Mei', 3500000, 'bank-bsi'),
    T('2026-05-01','income','inc-jumat','Infaq Sholat Jumat', 1490000, 'kas-tunai'),
    T('2026-05-02','expense','exp-listrik','Pembayaran listrik PLN - April', 910000, 'kas-tunai'),
    T('2026-05-02','expense','exp-listrik','Internet bulanan masjid', 250000, 'kas-tunai'),
    T('2026-05-04','income','inc-harian','Infaq kotak harian pekan 1', 640000, 'kas-tunai'),
    T('2026-05-06','expense','exp-kebersihan','Pembelian sabun & pengharum ruangan', 180000, 'kas-tunai'),
    T('2026-05-08','income','inc-jumat','Infaq Sholat Jumat', 1670000, 'kas-tunai'),
    T('2026-05-10','income','inc-kotak','Hasil kotak amal pekanan', 410000, 'kas-tunai'),
    T('2026-05-12','expense','exp-kegiatan','Konsumsi peringatan Isra Miraj', 1850000, 'bank-bsi'),
    T('2026-05-15','income','inc-jumat','Infaq Sholat Jumat', 1550000, 'kas-tunai'),
    T('2026-05-16','income','inc-zakat','Zakat fitrah jamaah', 7500000, 'bank-bsi'),
    T('2026-05-18','expense','exp-pemeliharaan','Pengecatan ulang pagar masjid', 2400000, 'bank-bsi'),
    T('2026-05-20','expense','exp-operasional','Pembelian air mineral & konsumsi harian', 320000, 'kas-tunai'),
    T('2026-05-22','income','inc-jumat','Infaq Sholat Jumat', 1720000, 'kas-tunai'),
    T('2026-05-24','expense','exp-sosial','Bantuan untuk dhuafa sekitar masjid', 1500000, 'bank-bsi'),
    T('2026-05-26','income','inc-pembangunan','Donasi pembangunan menara dari donatur', 8000000, 'bank-bsi'),
    T('2026-05-28','expense','exp-kebersihan','Sewa jasa kebersihan tambahan', 400000, 'kas-tunai'),
    T('2026-05-29','income','inc-jumat','Infaq Sholat Jumat', 1690000, 'kas-tunai'),
    T('2026-06-01','expense','exp-honor','Honor bulanan Imam, Khatib & Marbot - Juni', 3500000, 'bank-bsi'),
    T('2026-06-02','expense','exp-listrik','Pembayaran listrik PLN - Mei', 875000, 'kas-tunai'),
    T('2026-06-02','expense','exp-listrik','Pembayaran air PDAM - Mei', 235000, 'kas-tunai'),
    T('2026-06-03','income','inc-harian','Infaq kotak harian pekan 1', 600000, 'kas-tunai'),
    T('2026-06-05','income','inc-jumat','Infaq Sholat Jumat', 1580000, 'kas-tunai'),
    T('2026-06-07','expense','exp-kegiatan','Konsumsi pengajian rutin', 480000, 'kas-tunai'),
    T('2026-06-08','income','inc-kotak','Hasil kotak amal pekanan', 450000, 'kas-tunai'),
    T('2026-06-09','expense','exp-operasional','Pembelian ATK & perlengkapan kantor', 165000, 'kas-tunai'),
    T('2026-06-10','income','inc-wakaf','Wakaf tunai pembangunan tempat wudhu', 4000000, 'bank-bsi'),
    T('2026-06-11','expense','exp-pemeliharaan','Perbaikan keran & pipa tempat wudhu', 620000, 'kas-tunai'),
    T('2026-06-12','income','inc-jumat','Infaq Sholat Jumat', 1750000, 'kas-tunai'),
    T('2026-06-12','expense','exp-sosial','Santunan anak yatim dhuafa', 2000000, 'bank-bsi'),
    T('2026-06-13','income','inc-harian','Infaq kotak harian pekan 2', 380000, 'kas-tunai'),
  ];

  const transfers = [
    { id: genId('tr'), date: '2026-04-15', fromAccountId: 'kas-tunai', toAccountId: 'bank-bsi', amount: 3000000, description: 'Penyimpanan kas ke rekening masjid' },
    { id: genId('tr'), date: '2026-05-20', fromAccountId: 'kas-tunai', toAccountId: 'bank-bsi', amount: 2500000, description: 'Penyimpanan kas ke rekening masjid' },
    { id: genId('tr'), date: '2026-06-05', fromAccountId: 'bank-bsi', toAccountId: 'kas-tunai', amount: 1000000, description: 'Penarikan untuk kebutuhan operasional' },
  ];

  const activityLogs = [
    { id: genId('log'), timestamp: '2026-06-13T07:30:00', action: 'create', message: 'Menambahkan pemasukan "Infaq kotak harian pekan 2" sebesar Rp 380.000' },
    { id: genId('log'), timestamp: '2026-06-12T16:10:00', action: 'create', message: 'Menambahkan pengeluaran "Santunan anak yatim dhuafa" sebesar Rp 2.000.000' },
    { id: genId('log'), timestamp: '2026-06-12T08:05:00', action: 'create', message: 'Menambahkan pemasukan "Infaq Sholat Jumat" sebesar Rp 1.750.000' },
    { id: genId('log'), timestamp: '2026-06-11T14:20:00', action: 'create', message: 'Menambahkan pengeluaran "Perbaikan keran & pipa tempat wudhu" sebesar Rp 620.000' },
    { id: genId('log'), timestamp: '2026-06-10T10:00:00', action: 'create', message: 'Menambahkan pemasukan "Wakaf tunai pembangunan tempat wudhu" sebesar Rp 4.000.000' },
    { id: genId('log'), timestamp: '2026-06-05T09:15:00', action: 'transfer', message: 'Mencatat transfer dari Bank Syariah Indonesia ke Kas Tunai sebesar Rp 1.000.000' },
    { id: genId('log'), timestamp: '2026-06-01T08:00:00', action: 'system', message: 'Aplikasi keuangan masjid berhasil diinisialisasi dengan data contoh' },
  ];

  const settings = {
    mosqueName: 'Masjid Al-Muttaqin Sultan Adam',
    address: 'Jl. Sultan Adam, Banjarmasin, Kalimantan Selatan',
    phone: '0812-3456-7890',
    email: 'almuttaqin.sultanadam@gmail.com',
    adminName: 'Bendahara Masjid',
    adminRole: 'Bendahara',
    adminEmail: '',
    adminPhone: '',
  };

  return { incomeCategories, expenseCategories, accounts, transactions, transfers, activityLogs, settings };
}

/* ============================== SUPABASE CLIENT ============================== */
const SUPABASE_URL = 'https://wgexzaplymgtrqflkgcx.supabase.co';
const SUPABASE_KEY = 'sb_publishable_hNycIfgsDp-MQJhfYkf-wA_rLL5Cnzv';

const sb = {
  headers: {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${SUPABASE_KEY}`,
    'Prefer': 'return=representation',
  },
  url: (table, params = '') => `${SUPABASE_URL}/rest/v1/${table}${params}`,
  async get(table, params = '') {
    const r = await fetch(this.url(table, params), { headers: this.headers });
    if (!r.ok) throw new Error(`GET ${table} failed: ${r.status}`);
    return r.json();
  },
  async post(table, body) {
    const r = await fetch(this.url(table), { method: 'POST', headers: this.headers, body: JSON.stringify(body) });
    if (!r.ok) { const e = await r.text(); throw new Error(`POST ${table}: ${e}`); }
    return r.json();
  },
  async patch(table, id, body) {
    const r = await fetch(this.url(table, `?id=eq.${encodeURIComponent(id)}`), { method: 'PATCH', headers: this.headers, body: JSON.stringify(body) });
    if (!r.ok) { const e = await r.text(); throw new Error(`PATCH ${table}: ${e}`); }
    return r.json();
  },
  async del(table, id) {
    const r = await fetch(this.url(table, `?id=eq.${encodeURIComponent(id)}`), { method: 'DELETE', headers: this.headers });
    if (!r.ok) { const e = await r.text(); throw new Error(`DELETE ${table}: ${e}`); }
    return true;
  },
  async upsert(table, body) {
    const r = await fetch(this.url(table), { method: 'POST', headers: { ...this.headers, 'Prefer': 'resolution=merge-duplicates,return=representation' }, body: JSON.stringify(body) });
    if (!r.ok) { const e = await r.text(); throw new Error(`UPSERT ${table}: ${e}`); }
    return r.json();
  },
};

/* --- Row mappers: Supabase snake_case <-> app camelCase --- */
const fromTx  = r => ({ id: r.id, date: r.date, type: r.type, categoryId: r.category_id, description: r.description, amount: r.amount, accountId: r.account_id });
const toTx    = o => ({ id: o.id, date: o.date, type: o.type, category_id: o.categoryId, description: o.description, amount: o.amount, account_id: o.accountId });
const fromTr  = r => ({ id: r.id, date: r.date, fromAccountId: r.from_account_id, toAccountId: r.to_account_id, amount: r.amount, description: r.description || '' });
const toTr    = o => ({ id: o.id, date: o.date, from_account_id: o.fromAccountId, to_account_id: o.toAccountId, amount: o.amount, description: o.description || '' });
const fromAcc = r => ({ id: r.id, name: r.name, openingBalance: r.opening_balance || 0 });
const toAcc   = o => ({ id: o.id, name: o.name, opening_balance: o.openingBalance || 0 });
const fromCat = r => ({ id: r.id, name: r.name, color: r.color, icon: r.icon });
const toCat   = o => ({ id: o.id, name: o.name, color: o.color, icon: o.icon });
const fromLog = r => ({ id: r.id, action: r.action, message: r.message, timestamp: r.timestamp });
const fromSettings = r => ({ mosqueName: r.mosque_name, address: r.address, phone: r.phone, email: r.email, adminName: r.admin_name, adminRole: r.admin_role, adminEmail: r.admin_email || '', adminPhone: r.admin_phone || '' });
const toSettings   = o => ({ id: 1, mosque_name: o.mosqueName, address: o.address, phone: o.phone, email: o.email, admin_name: o.adminName, admin_role: o.adminRole, admin_email: o.adminEmail || '', admin_phone: o.adminPhone || '', updated_at: new Date().toISOString() });

/* --- Load all data from Supabase --- */
async function loadAllData() {
  const [txRows, trRows, accRows, incRows, expRows, logRows, settRows] = await Promise.all([
    sb.get('transactions', '?order=date.desc,created_at.desc'),
    sb.get('transfers', '?order=date.desc,created_at.desc'),
    sb.get('accounts', '?order=created_at.asc'),
    sb.get('income_categories', '?order=created_at.asc'),
    sb.get('expense_categories', '?order=created_at.asc'),
    sb.get('activity_logs', '?order=timestamp.desc&limit=200'),
    sb.get('settings', '?id=eq.1'),
  ]);
  return {
    transactions: txRows.map(fromTx),
    transfers: trRows.map(fromTr),
    accounts: accRows.map(fromAcc),
    incomeCategories: incRows.map(fromCat),
    expenseCategories: expRows.map(fromCat),
    activityLogs: logRows.map(fromLog),
    settings: settRows.length > 0 ? fromSettings(settRows[0]) : buildSeedData().settings,
  };
}

const STORAGE_KEY = 'almuttaqin-finance-data-v1';

/* ============================== NAVIGATION ============================== */
const NAV_GROUPS = [
  { id: 'main', label: null, items: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ]},
  { id: 'pencatatan', label: 'PENCATATAN', items: [
    { id: 'pemasukan', label: 'Pemasukan', icon: ArrowDownToLine },
    { id: 'pengeluaran', label: 'Pengeluaran', icon: ArrowUpFromLine },
    { id: 'transfer', label: 'Transfer', icon: ArrowLeftRight },
  ]},
  { id: 'kategori', label: 'KATEGORI', items: [
    { id: 'kategori-pemasukan', label: 'Kategori Pemasukan', icon: FolderInput },
    { id: 'kategori-pengeluaran', label: 'Kategori Pengeluaran', icon: FolderOutput },
  ]},
  { id: 'laporan', label: 'LAPORAN & ANALISIS', items: [
    { id: 'laporan-keuangan', label: 'Laporan Keuangan', icon: FileBarChart },
    { id: 'arus-kas', label: 'Arus Kas', icon: Wallet },
    { id: 'grafik-insight', label: 'Grafik & Insight', icon: BarChart3 },
    { id: 'perbandingan', label: 'Perbandingan', icon: GitCompare },
  ]},
  { id: 'ai', label: 'AI INSIGHT', items: [
    { id: 'insight-ai', label: 'Insight AI', icon: Sparkles },
    { id: 'prediksi', label: 'Prediksi & Rekomendasi', icon: TrendingUp },
  ]},
  { id: 'pengaturan', label: 'PENGATURAN', items: [
    { id: 'akun-profil', label: 'Akun & Profil', icon: UserCircle },
    { id: 'pengaturan-aplikasi', label: 'Pengaturan Aplikasi', icon: Settings },
    { id: 'backup-export', label: 'Backup & Export', icon: DatabaseBackup },
    { id: 'logs-aktivitas', label: 'Logs Aktivitas', icon: ScrollText },
  ]},
];

const PAGE_TITLES = {
  'dashboard': { title: 'Dashboard', subtitle: 'Ringkasan keuangan masjid' },
  'pemasukan': { title: 'Pemasukan', subtitle: 'Catatan dana masuk masjid' },
  'pengeluaran': { title: 'Pengeluaran', subtitle: 'Catatan dana keluar masjid' },
  'transfer': { title: 'Transfer', subtitle: 'Perpindahan dana antar akun kas/bank' },
  'kategori-pemasukan': { title: 'Kategori Pemasukan', subtitle: 'Kelola jenis-jenis pemasukan' },
  'kategori-pengeluaran': { title: 'Kategori Pengeluaran', subtitle: 'Kelola jenis-jenis pengeluaran' },
  'laporan-keuangan': { title: 'Laporan Keuangan', subtitle: 'Ringkasan pemasukan & pengeluaran per periode' },
  'arus-kas': { title: 'Arus Kas', subtitle: 'Pergerakan dana pada setiap akun kas/bank' },
  'grafik-insight': { title: 'Grafik & Insight', subtitle: 'Visualisasi tren keuangan masjid' },
  'perbandingan': { title: 'Perbandingan', subtitle: 'Bandingkan keuangan antar periode' },
  'insight-ai': { title: 'Insight AI', subtitle: 'Analisis otomatis dari data keuangan masjid' },
  'prediksi': { title: 'Prediksi & Rekomendasi', subtitle: 'Proyeksi keuangan & saran pengelolaan' },
  'akun-profil': { title: 'Akun & Profil', subtitle: 'Informasi pengelola aplikasi' },
  'pengaturan-aplikasi': { title: 'Pengaturan Aplikasi', subtitle: 'Profil masjid & akun kas/bank' },
  'backup-export': { title: 'Backup & Export', subtitle: 'Ekspor, impor, dan reset data' },
  'logs-aktivitas': { title: 'Logs Aktivitas', subtitle: 'Riwayat perubahan data pada aplikasi' },
};

/* ============================== SMALL UI PRIMITIVES ============================== */
function IconCircle({ icon: Icon, color, bg, size = 44, iconSize = 20 }) {
  return (
    <div className="rounded-full flex items-center justify-center flex-shrink-0" style={{ width: size, height: size, background: bg }}>
      <Icon size={iconSize} style={{ color }} />
    </div>
  );
}

function Badge({ children, color }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
      style={{ backgroundColor: `${color}1A`, color }}>
      {children}
    </span>
  );
}

function CategoryDot({ color }) {
  return <span className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />;
}

function ChangeTag({ value }) {
  if (value === null || value === undefined || isNaN(value)) return null;
  const up = value >= 0;
  const Arrow = up ? ArrowUp : ArrowDown;
  return (
    <span className="inline-flex items-center gap-0.5 text-xs font-semibold" style={{ color: up ? C.income : C.expense }}>
      <Arrow size={12} />
      {Math.abs(value).toFixed(1)}%
    </span>
  );
}

function StatCard({ title, value, change, icon: Icon, iconColor, iconBg, subtitle }) {
  return (
    <div className="bg-white rounded-2xl border p-5 flex items-start justify-between gap-3" style={{ borderColor: C.border }}>
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-wide" style={{ color: C.sub }}>{title}</p>
        <p className="text-xl sm:text-2xl font-bold mt-2 truncate" style={{ color: C.ink }}>{value}</p>
        <div className="flex items-center gap-1.5 mt-2">
          {change !== undefined && <ChangeTag value={change} />}
          <p className="text-xs truncate" style={{ color: C.sub }}>{subtitle}</p>
        </div>
      </div>
      <IconCircle icon={Icon} color={iconColor} bg={iconBg} />
    </div>
  );
}

function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold" style={{ color: C.ink }}>{title}</h1>
        {subtitle && <p className="text-sm mt-0.5" style={{ color: C.sub }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function Card({ children, className = '', ...rest }) {
  return (
    <div className={`bg-white rounded-2xl border ${className}`} style={{ borderColor: C.border }} {...rest}>
      {children}
    </div>
  );
}

function PrimaryButton({ children, onClick, icon: Icon, type = 'button', className = '', disabled }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition active:scale-[0.98] disabled:opacity-50 ${className}`}
      style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})` }}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick, icon: Icon, type = 'button', className = '', danger }) {
  return (
    <button type={type} onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition active:scale-[0.98] ${className}`}
      style={{
        borderColor: danger ? '#FCA5A5' : C.border,
        color: danger ? C.expense : C.ink,
        backgroundColor: danger ? C.expenseSoft : '#fff',
      }}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}

function FormField({ label, required, children, hint }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium" style={{ color: C.ink }}>
        {label}{required && <span style={{ color: C.expense }}> *</span>}
      </label>
      {children}
      {hint && <p className="text-xs" style={{ color: C.sub }}>{hint}</p>}
    </div>
  );
}

const inputClass = "w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition";
const inputStyle = { borderColor: C.border, '--tw-ring-color': `${C.primary}55` };

function TextInput(props) {
  return <input {...props} className={`${inputClass} ${props.className || ''}`} style={{ ...inputStyle, ...(props.style || {}) }} />;
}

function SelectInput({ children, ...props }) {
  return (
    <select {...props} className={`${inputClass} bg-white ${props.className || ''}`} style={{ ...inputStyle, ...(props.style || {}) }}>
      {children}
    </select>
  );
}

function CurrencyInput({ value, onChange, placeholder, autoFocus }) {
  const display = (value === '' || value === null || value === undefined) ? '' : Number(value).toLocaleString('id-ID');
  const handleChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    onChange(raw === '' ? '' : Number(raw));
  };
  return (
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium" style={{ color: C.sub }}>Rp</span>
      <input type="text" inputMode="numeric" value={display} onChange={handleChange} placeholder={placeholder} autoFocus={autoFocus}
        className={`${inputClass} pl-10`} style={inputStyle} />
    </div>
  );
}

function Modal({ open, onClose, title, children, maxWidth = 'max-w-lg' }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className={`relative bg-white rounded-t-2xl sm:rounded-2xl w-full ${maxWidth} max-h-[92vh] overflow-y-auto shadow-xl`}>
        <div className="flex items-center justify-between px-5 py-4 border-b sticky top-0 bg-white rounded-t-2xl" style={{ borderColor: C.border }}>
          <h3 className="font-semibold text-base" style={{ color: C.ink }}>{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100">
            <X size={18} style={{ color: C.sub }} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Hapus', danger = true }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <IconCircle icon={AlertTriangle} color={C.expense} bg={C.expenseSoft} size={40} iconSize={18} />
          <h3 className="font-semibold text-base" style={{ color: C.ink }}>{title}</h3>
        </div>
        <p className="text-sm mb-5" style={{ color: C.sub }}>{message}</p>
        <div className="flex gap-2 justify-end">
          <SecondaryButton onClick={onClose}>Batal</SecondaryButton>
          <button onClick={onConfirm}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition active:scale-[0.98]"
            style={{ background: danger ? `linear-gradient(135deg, ${C.expense}, #B91C1C)` : `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})` }}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon = ClipboardList, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-4">
      <IconCircle icon={Icon} color={C.primary} bg={C.primarySoft} size={56} iconSize={26} />
      <h4 className="font-semibold mt-4" style={{ color: C.ink }}>{title}</h4>
      <p className="text-sm mt-1 max-w-sm" style={{ color: C.sub }}>{description}</p>
      {actionLabel && (
        <div className="mt-4">
          <PrimaryButton icon={Plus} onClick={onAction}>{actionLabel}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

function Toast({ toast, onClose }) {
  if (!toast) return null;
  const isError = toast.type === 'error';
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] animate-[fadeIn_0.2s_ease-out]">
      <div className="flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white"
        style={{ background: isError ? C.expense : C.ink }}>
        {isError ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
        {toast.message}
        <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100"><X size={14} /></button>
      </div>
    </div>
  );
}

function PeriodSelect({ value, onChange, options }) {
  return (
    <div className="relative">
      <SelectInput value={value} onChange={(e) => onChange(e.target.value)} className="pr-9 appearance-none cursor-pointer font-medium">
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </SelectInput>
      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: C.sub }} />
    </div>
  );
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between px-1 pt-4">
      <p className="text-xs" style={{ color: C.sub }}>Halaman {page} dari {totalPages}</p>
      <div className="flex gap-2">
        <button onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1}
          className="px-3 py-1.5 rounded-lg border text-xs font-medium disabled:opacity-40" style={{ borderColor: C.border, color: C.ink }}>
          Sebelumnya
        </button>
        <button onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}
          className="px-3 py-1.5 rounded-lg border text-xs font-medium disabled:opacity-40" style={{ borderColor: C.border, color: C.ink }}>
          Selanjutnya
        </button>
      </div>
    </div>
  );
}

/* ============================== DATA SELECTORS / COMPUTATIONS ============================== */
function addDays(date, n) { const d = new Date(date); d.setDate(d.getDate() + n); return d; }

function filterByRange(transactions, start, end) {
  return transactions.filter(t => t.date >= start && t.date <= end);
}
function sumAmount(txs, type) {
  return txs.filter(t => t.type === type).reduce((s, t) => s + t.amount, 0);
}
function pctChange(curr, prev) {
  if (prev === 0) return curr === 0 ? 0 : 100;
  return ((curr - prev) / Math.abs(prev)) * 100;
}

function computeBase(data) {
  const catMap = {};
  data.incomeCategories.forEach(c => catMap[c.id] = c);
  data.expenseCategories.forEach(c => catMap[c.id] = c);
  const accMap = {};
  data.accounts.forEach(a => accMap[a.id] = a);

  const balances = {};
  data.accounts.forEach(a => balances[a.id] = a.openingBalance || 0);
  data.transactions.forEach(t => {
    if (!(t.accountId in balances)) balances[t.accountId] = 0;
    if (t.type === 'income') balances[t.accountId] += t.amount;
    else balances[t.accountId] -= t.amount;
  });
  data.transfers.forEach(tr => {
    balances[tr.fromAccountId] = (balances[tr.fromAccountId] || 0) - tr.amount;
    balances[tr.toAccountId] = (balances[tr.toAccountId] || 0) + tr.amount;
  });
  const totalBalance = Object.values(balances).reduce((a, b) => a + b, 0);

  return { catMap, accMap, balances, totalBalance };
}

function getPeriodRange(period) {
  const today = new Date();
  const todayStr = toISO(today);
  if (period === '7d') {
    return { start: toISO(addDays(today, -6)), end: todayStr, prevStart: toISO(addDays(today, -13)), prevEnd: toISO(addDays(today, -7)), label: '7 Hari Terakhir', days: 7 };
  }
  if (period === '30d') {
    return { start: toISO(addDays(today, -29)), end: todayStr, prevStart: toISO(addDays(today, -59)), prevEnd: toISO(addDays(today, -30)), label: '30 Hari Terakhir', days: 14 };
  }
  if (period === 'this-month') {
    const start = toISO(new Date(today.getFullYear(), today.getMonth(), 1));
    const prevStart = toISO(new Date(today.getFullYear(), today.getMonth() - 1, 1));
    const prevEnd = toISO(new Date(today.getFullYear(), today.getMonth(), 0));
    return { start, end: todayStr, prevStart, prevEnd, label: 'Bulan Ini', days: 14 };
  }
  const start = toISO(new Date(today.getFullYear(), today.getMonth() - 1, 1));
  const end = toISO(new Date(today.getFullYear(), today.getMonth(), 0));
  const prevStart = toISO(new Date(today.getFullYear(), today.getMonth() - 2, 1));
  const prevEnd = toISO(new Date(today.getFullYear(), today.getMonth() - 1, 0));
  return { start, end, prevStart, prevEnd, label: 'Bulan Lalu', days: 14 };
}

function getDailyTotals(transactions, days) {
  const today = new Date();
  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const iso = toISO(addDays(today, -i));
    const txs = transactions.filter(t => t.date === iso);
    result.push({ date: iso, label: formatDateShortID(iso), income: sumAmount(txs, 'income'), expense: sumAmount(txs, 'expense') });
  }
  return result;
}

function getMonthlyTotals(transactions, months) {
  const today = new Date();
  const result = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const start = toISO(d);
    const end = toISO(new Date(d.getFullYear(), d.getMonth() + 1, 0));
    const txs = filterByRange(transactions, start, end);
    result.push({ year: d.getFullYear(), month: d.getMonth(), label: `${MONTHS_SHORT_ID[d.getMonth()]} ${d.getFullYear()}`, start, end, income: sumAmount(txs, 'income'), expense: sumAmount(txs, 'expense') });
  }
  return result;
}

function getCategoryTotals(transactions, type, categories) {
  const txs = transactions.filter(t => t.type === type);
  const total = sumAmount(txs, type);
  const map = {};
  txs.forEach(t => { map[t.categoryId] = (map[t.categoryId] || 0) + t.amount; });
  return categories.map(c => ({
    id: c.id, name: c.name, color: c.color, icon: c.icon,
    total: map[c.id] || 0,
    percent: total > 0 ? ((map[c.id] || 0) / total) * 100 : 0,
  })).filter(c => c.total > 0).sort((a, b) => b.total - a.total);
}

function getRecentItems(data, n) {
  const allCats = data.incomeCategories.concat(data.expenseCategories);
  const items = [];
  data.transactions.forEach(t => {
    const cat = allCats.find(c => c.id === t.categoryId);
    const acc = data.accounts.find(a => a.id === t.accountId);
    items.push({
      id: t.id, date: t.date, description: t.description, type: t.type,
      categoryName: cat ? cat.name : 'Lainnya', categoryColor: cat ? cat.color : C.sub,
      amount: t.amount, accountName: acc ? acc.name : '-',
    });
  });
  data.transfers.forEach(tr => {
    const fromAcc = data.accounts.find(a => a.id === tr.fromAccountId);
    const toAcc = data.accounts.find(a => a.id === tr.toAccountId);
    items.push({
      id: tr.id, date: tr.date, description: tr.description || `Transfer ${fromAcc ? fromAcc.name : '-'} ke ${toAcc ? toAcc.name : '-'}`,
      type: 'transfer', categoryName: 'Transfer', categoryColor: C.balance,
      amount: tr.amount, accountName: `${fromAcc ? fromAcc.name : '-'} \u2192 ${toAcc ? toAcc.name : '-'}`,
    });
  });
  items.sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)));
  return items.slice(0, n);
}

function generateInsights(data, totalBalance) {
  const insights = [];
  const today = new Date();
  const thisMonthStart = toISO(new Date(today.getFullYear(), today.getMonth(), 1));
  const thisMonthEnd = toISO(today);
  const lastMonthStart = toISO(new Date(today.getFullYear(), today.getMonth() - 1, 1));
  const lastMonthEnd = toISO(new Date(today.getFullYear(), today.getMonth(), 0));

  const thisMonthTx = filterByRange(data.transactions, thisMonthStart, thisMonthEnd);
  const lastMonthTx = filterByRange(data.transactions, lastMonthStart, lastMonthEnd);

  const expCatsThis = getCategoryTotals(thisMonthTx, 'expense', data.expenseCategories);
  const expCatsLast = getCategoryTotals(lastMonthTx, 'expense', data.expenseCategories);
  let biggestIncrease = null;
  expCatsThis.forEach(c => {
    const lastC = expCatsLast.find(x => x.id === c.id);
    const lastTotal = lastC ? lastC.total : 0;
    if (lastTotal > 0) {
      const change = pctChange(c.total, lastTotal);
      if (change > 15 && (!biggestIncrease || change > biggestIncrease.change)) biggestIncrease = { ...c, change, lastTotal };
    }
  });
  if (biggestIncrease) {
    insights.push({
      id: 'exp-increase', type: 'warning', icon: TrendingUp,
      title: `Pengeluaran ${biggestIncrease.name} Meningkat`,
      description: `Pengeluaran kategori ${biggestIncrease.name} naik ${biggestIncrease.change.toFixed(0)}% dibanding bulan lalu, dari ${formatCurrency(biggestIncrease.lastTotal)} menjadi ${formatCurrency(biggestIncrease.total)}. Pertimbangkan untuk meninjau penggunaan dana di kategori ini.`,
    });
  }

  const incCatsThis = getCategoryTotals(thisMonthTx, 'income', data.incomeCategories);
  if (incCatsThis.length > 0) {
    const top = incCatsThis[0];
    insights.push({
      id: 'top-income', type: 'positive', icon: HandCoins,
      title: 'Sumber Pemasukan Terbesar',
      description: `Bulan ini, ${top.name} menjadi penyumbang terbesar dengan total ${formatCurrency(top.total)} atau ${top.percent.toFixed(1)}% dari seluruh pemasukan masjid.`,
    });
  }

  const monthly3 = getMonthlyTotals(data.transactions, 3);
  const avgExpense = monthly3.reduce((s, m) => s + m.expense, 0) / monthly3.length;
  const avgIncome = monthly3.reduce((s, m) => s + m.income, 0) / monthly3.length;
  if (avgExpense > 0) {
    const runway = totalBalance / avgExpense;
    insights.push({
      id: 'runway', type: runway < 1.5 ? 'warning' : 'info', icon: Wallet,
      title: 'Ketahanan Kas Masjid',
      description: `Dengan saldo kas saat ini ${formatCurrency(totalBalance)} dan rata-rata pengeluaran ${formatCurrency(avgExpense)} per bulan, dana diperkirakan cukup untuk \u00b1${runway.toFixed(1)} bulan operasional ke depan.`,
    });
  }

  const predictedBalance = totalBalance + (avgIncome - avgExpense);
  insights.push({
    id: 'prediction', type: 'prediction', icon: Sparkles,
    title: 'Prediksi Saldo Bulan Depan',
    description: `Berdasarkan rata-rata 3 bulan terakhir (pemasukan ${formatCurrency(avgIncome)}, pengeluaran ${formatCurrency(avgExpense)} per bulan), saldo kas bulan depan diproyeksikan sekitar ${formatCurrency(predictedBalance)}.`,
  });

  const totalIncomeThis = sumAmount(thisMonthTx, 'income');
  const totalExpenseThis = sumAmount(thisMonthTx, 'expense');
  if (totalIncomeThis > 0) {
    const ratio = (totalExpenseThis / totalIncomeThis) * 100;
    insights.push({
      id: 'ratio', type: ratio > 90 ? 'warning' : 'positive', icon: ratio > 90 ? AlertTriangle : CheckCircle2,
      title: 'Rasio Pengeluaran terhadap Pemasukan',
      description: `Bulan ini pengeluaran mencapai ${ratio.toFixed(1)}% dari total pemasukan. ${ratio > 90 ? 'Pengeluaran cukup tinggi, sebaiknya tinjau pos-pos yang dapat dihemat agar surplus kas tetap terjaga.' : 'Kondisi ini cukup sehat dan masih menyisakan surplus untuk dana cadangan masjid.'}`,
    });
  }

  return insights;
}

const INSIGHT_STYLES = {
  warning: { bg: C.expenseSoft, color: C.expense },
  positive: { bg: C.incomeSoft, color: C.income },
  info: { bg: C.balanceSoft, color: C.balance },
  prediction: { bg: C.goldSoft, color: C.gold },
};

function InsightCard({ insight }) {
  const style = INSIGHT_STYLES[insight.type] || INSIGHT_STYLES.info;
  const Icon = insight.icon;
  return (
    <div className="flex gap-3 p-4 rounded-xl border" style={{ borderColor: C.border }}>
      <IconCircle icon={Icon} color={style.color} bg={style.bg} size={38} iconSize={18} />
      <div className="min-w-0">
        <h4 className="font-semibold text-sm" style={{ color: C.ink }}>{insight.title}</h4>
        <p className="text-xs sm:text-sm mt-1 leading-relaxed" style={{ color: C.sub }}>{insight.description}</p>
      </div>
    </div>
  );
}

/* ============================== CHART COMPONENTS ============================== */
function TrendChart({ data }) {
  return (
    <div style={{ width: '100%', height: 260 }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={C.income} stopOpacity={0.25} />
              <stop offset="95%" stopColor={C.income} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={C.expense} stopOpacity={0.25} />
              <stop offset="95%" stopColor={C.expense} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false}
            tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(0)}jt` : v >= 1000 ? `${(v / 1000).toFixed(0)}rb` : v} />
          <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => v === 'income' ? 'Pemasukan' : 'Pengeluaran'} />
          <Area type="monotone" dataKey="income" name="income" stroke={C.income} fill="url(#incomeGrad)" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 4 }} />
          <Area type="monotone" dataKey="expense" name="expense" stroke={C.expense} fill="url(#expenseGrad)" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 4 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function CategoryDonut({ items, total, emptyLabel }) {
  if (!items.length) {
    return <EmptyState icon={BarChart3} title="Belum Ada Data" description={emptyLabel || 'Belum ada transaksi pada periode ini.'} />;
  }
  const top = items.slice(0, 5);
  const restTotal = items.slice(5).reduce((s, i) => s + i.total, 0);
  const chartData = [...top];
  if (restTotal > 0) chartData.push({ name: 'Lainnya', total: restTotal, color: '#CBD5E1', percent: total > 0 ? (restTotal / total) * 100 : 0 });

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div style={{ width: 180, height: 180, flexShrink: 0 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={chartData} dataKey="total" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2} strokeWidth={0}>
              {chartData.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
            </Pie>
            <Tooltip formatter={(v) => formatCurrency(v)} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 w-full space-y-2.5">
        {chartData.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 min-w-0">
              <CategoryDot color={item.color} />
              <span className="truncate" style={{ color: C.ink }}>{item.name}</span>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span style={{ color: C.sub }} className="text-xs">{item.percent.toFixed(1)}%</span>
              <span className="font-semibold text-xs sm:text-sm" style={{ color: C.ink }}>{formatCurrency(item.total)}</span>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between text-sm pt-2.5 border-t mt-2" style={{ borderColor: C.border }}>
          <span className="font-semibold" style={{ color: C.ink }}>Total</span>
          <span className="font-bold" style={{ color: C.ink }}>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}

/* ============================== RECENT TRANSACTION ROW ============================== */
function RecentRow({ item }) {
  const isIncome = item.type === 'income';
  const isTransfer = item.type === 'transfer';
  const typeLabel = isIncome ? 'Pemasukan' : isTransfer ? 'Transfer' : 'Pengeluaran';
  const typeColor = isIncome ? C.income : isTransfer ? C.balance : C.expense;
  const Arrow = isIncome ? ArrowDownToLine : isTransfer ? ArrowLeftRight : ArrowUpFromLine;
  return (
    <tr className="border-b last:border-0" style={{ borderColor: C.border }}>
      <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm whitespace-nowrap" style={{ color: C.sub }}>{formatDateShortID(item.date)}</td>
      <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium" style={{ color: C.ink }}>{item.description}</td>
      <td className="py-3 px-2 sm:px-4 hidden sm:table-cell"><Badge color={item.categoryColor}>{item.categoryName}</Badge></td>
      <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm whitespace-nowrap">
        <span className="inline-flex items-center gap-1 font-medium" style={{ color: typeColor }}><Arrow size={13} />{typeLabel}</span>
      </td>
      <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-right whitespace-nowrap" style={{ color: typeColor }}>
        {isIncome ? '+' : isTransfer ? '' : '-'}{formatCurrency(item.amount)}
      </td>
    </tr>
  );
}

/* ============================== PAGE: DASHBOARD ============================== */
const QUICK_LINKS = [
  { id: 'pemasukan', label: 'Catat Pemasukan', desc: 'Tambah dana masuk baru', icon: ArrowDownToLine, color: C.income, bg: C.incomeSoft },
  { id: 'pengeluaran', label: 'Catat Pengeluaran', desc: 'Tambah dana keluar baru', icon: ArrowUpFromLine, color: C.expense, bg: C.expenseSoft },
  { id: 'laporan-keuangan', label: 'Laporan Keuangan', desc: 'Ringkasan per periode', icon: FileBarChart, color: C.balance, bg: C.balanceSoft },
  { id: 'insight-ai', label: 'Insight AI', desc: 'Analisis otomatis dari data', icon: Sparkles, color: C.gold, bg: C.goldSoft },
  { id: 'kategori-pemasukan', label: 'Kelola Kategori', desc: 'Atur kategori dana masjid', icon: FolderInput, color: C.primary, bg: C.primarySoft },
  { id: 'backup-export', label: 'Export Data', desc: 'Unduh data ke CSV/JSON', icon: Download, color: '#0EA5E9', bg: '#E0F2FE' },
];

const PERIOD_OPTIONS = [
  { value: '7d', label: '7 Hari Terakhir' },
  { value: '30d', label: '30 Hari Terakhir' },
  { value: 'this-month', label: 'Bulan Ini' },
  { value: 'last-month', label: 'Bulan Lalu' },
];

function DashboardPage({ data, computed, goTo, greetingName }) {
  const [period, setPeriod] = useState('30d');
  const range = useMemo(() => getPeriodRange(period), [period]);

  const txInRange = useMemo(() => filterByRange(data.transactions, range.start, range.end), [data.transactions, range]);
  const txPrevRange = useMemo(() => filterByRange(data.transactions, range.prevStart, range.prevEnd), [data.transactions, range]);

  const totalIncome = sumAmount(txInRange, 'income');
  const totalExpense = sumAmount(txInRange, 'expense');
  const prevIncome = sumAmount(txPrevRange, 'income');
  const prevExpense = sumAmount(txPrevRange, 'expense');

  const netNow = totalIncome - totalExpense;
  const netPrev = prevIncome - prevExpense;

  const transferCount = filterByRange(data.transfers, range.start, range.end).length;
  const totalTransaksi = txInRange.length + transferCount;
  const prevTransferCount = filterByRange(data.transfers, range.prevStart, range.prevEnd).length;
  const prevTotalTransaksi = txPrevRange.length + prevTransferCount;

  const trendData = useMemo(() => getDailyTotals(data.transactions, range.days), [data.transactions, range.days]);
  const topExpenseCategories = useMemo(() => getCategoryTotals(txInRange, 'expense', data.expenseCategories), [txInRange, data.expenseCategories]);
  const recent = useMemo(() => getRecentItems(data, 5), [data]);
  const insights = useMemo(() => generateInsights(data, computed.totalBalance), [data, computed.totalBalance]);

  const todayLabel = formatDateLongID(todayISO());

  return (
    <div>
      <PageHeader
        title={`Selamat datang, ${greetingName} \u{1F44B}`}
        subtitle={`Berikut ringkasan keuangan ${data.settings.mosqueName} per ${todayLabel}`}
        action={<PeriodSelect value={period} onChange={setPeriod} options={PERIOD_OPTIONS} />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="TOTAL PEMASUKAN" value={formatCurrency(totalIncome)} change={pctChange(totalIncome, prevIncome)} icon={ArrowDownToLine} iconColor={C.income} iconBg={C.incomeSoft} subtitle="Dibanding periode lalu" />
        <StatCard title="TOTAL PENGELUARAN" value={formatCurrency(totalExpense)} change={pctChange(totalExpense, prevExpense)} icon={ArrowUpFromLine} iconColor={C.expense} iconBg={C.expenseSoft} subtitle="Dibanding periode lalu" />
        <StatCard title="SALDO KAS" value={formatCurrency(computed.totalBalance)} change={pctChange(netNow, netPrev)} icon={Wallet} iconColor={C.balance} iconBg={C.balanceSoft} subtitle="Dibanding periode lalu" />
        <StatCard title="TOTAL TRANSAKSI" value={formatNumber(totalTransaksi)} change={pctChange(totalTransaksi, prevTotalTransaksi)} icon={ListChecks} iconColor={C.primary} iconBg={C.primarySoft} subtitle={`Pada ${range.label.toLowerCase()}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold" style={{ color: C.ink }}>Tren Pemasukan vs Pengeluaran</h3>
            <span className="text-xs" style={{ color: C.sub }}>{range.days} hari terakhir</span>
          </div>
          <TrendChart data={trendData} />
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold" style={{ color: C.ink }}>Top Kategori Pengeluaran</h3>
          </div>
          <CategoryDonut items={topExpenseCategories} total={totalExpense} emptyLabel="Belum ada pengeluaran pada periode ini." />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold" style={{ color: C.ink }}>Transaksi Terbaru</h3>
            <button onClick={() => goTo('pemasukan')} className="text-xs font-medium flex items-center gap-1" style={{ color: C.primary }}>Lihat Semua <ArrowRight size={12} /></button>
          </div>
          {recent.length === 0 ? (
            <EmptyState title="Belum Ada Transaksi" description="Mulai catat pemasukan atau pengeluaran masjid." actionLabel="Tambah Pemasukan" onAction={() => goTo('pemasukan')} />
          ) : (
            <div className="overflow-x-auto -mx-2">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs" style={{ color: C.sub }}>
                    <th className="py-2 px-2 sm:px-4 font-medium">Tanggal</th>
                    <th className="py-2 px-2 sm:px-4 font-medium">Deskripsi</th>
                    <th className="py-2 px-2 sm:px-4 font-medium hidden sm:table-cell">Kategori</th>
                    <th className="py-2 px-2 sm:px-4 font-medium">Tipe</th>
                    <th className="py-2 px-2 sm:px-4 font-medium text-right">Nominal</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map(item => <RecentRow key={item.id} item={item} />)}
                </tbody>
              </table>
            </div>
          )}
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2" style={{ color: C.ink }}>Insight AI <Badge color={C.gold}>Baru</Badge></h3>
            <button onClick={() => goTo('insight-ai')} className="text-xs font-medium flex items-center gap-1" style={{ color: C.primary }}>Lihat Semua <ArrowRight size={12} /></button>
          </div>
          <div className="space-y-3">
            {insights.slice(0, 3).map(ins => <InsightCard key={ins.id} insight={ins} />)}
          </div>
        </Card>
      </div>

      <div className="rounded-xl p-3.5 mb-6 flex items-start gap-2 text-sm" style={{ background: C.primarySoft, color: C.primaryDark }}>
        <Lightbulb size={16} className="mt-0.5 flex-shrink-0" />
        <p><span className="font-semibold">Tips:</span> Catat setiap transaksi secara rutin dan konsisten agar laporan keuangan & insight AI lebih akurat.</p>
      </div>

      <Card className="p-5">
        <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Menu Cepat</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_LINKS.map(q => (
            <button key={q.id} onClick={() => goTo(q.id)} className="flex flex-col items-start gap-2 p-3.5 rounded-xl border hover:shadow-sm transition text-left" style={{ borderColor: C.border }}>
              <IconCircle icon={q.icon} color={q.color} bg={q.bg} size={36} iconSize={16} />
              <div>
                <p className="text-xs font-semibold" style={{ color: C.ink }}>{q.label}</p>
                <p className="text-[11px] mt-0.5" style={{ color: C.sub }}>{q.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ============================== TRANSACTION FORM MODAL (Pemasukan/Pengeluaran) ============================== */
function TransactionFormModal({ open, onClose, onSubmit, categories, accounts, initial, type }) {
  const emptyForm = () => ({ date: todayISO(), categoryId: categories[0]?.id || '', description: '', amount: '', accountId: accounts[0]?.id || '' });
  const [form, setForm] = useState(emptyForm());

  useEffect(() => {
    if (open) {
      setForm(initial
        ? { date: initial.date, categoryId: initial.categoryId, description: initial.description, amount: initial.amount, accountId: initial.accountId }
        : emptyForm());
    }
  }, [open, initial]);

  const valid = form.date && form.categoryId && form.description.trim() && form.amount && form.accountId;
  const label = type === 'income' ? 'Pemasukan' : 'Pengeluaran';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onSubmit({ date: form.date, categoryId: form.categoryId, description: form.description.trim(), amount: Number(form.amount), accountId: form.accountId });
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? `Edit ${label}` : `Tambah ${label}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Tanggal" required>
          <TextInput type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} max={todayISO()} required />
        </FormField>
        <FormField label="Kategori" required>
          <SelectInput value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))} required>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </SelectInput>
        </FormField>
        <FormField label="Deskripsi" required>
          <TextInput value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            placeholder={type === 'income' ? 'Contoh: Infaq Sholat Jumat' : 'Contoh: Pembayaran listrik PLN'} required />
        </FormField>
        <FormField label="Nominal" required>
          <CurrencyInput value={form.amount} onChange={v => setForm(f => ({ ...f, amount: v }))} placeholder="0" />
        </FormField>
        <FormField label="Akun / Kas" required>
          <SelectInput value={form.accountId} onChange={e => setForm(f => ({ ...f, accountId: e.target.value }))} required>
            {accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </SelectInput>
        </FormField>
        <div className="flex gap-2 justify-end pt-2">
          <SecondaryButton onClick={onClose} type="button">Batal</SecondaryButton>
          <PrimaryButton type="submit" icon={Save} disabled={!valid}>Simpan</PrimaryButton>
        </div>
      </form>
    </Modal>
  );
}

/* ============================== PAGE: PEMASUKAN / PENGELUARAN (shared) ============================== */
function TransactionListPage({ type, data, onAdd, onUpdate, onDelete }) {
  const categories = type === 'income' ? data.incomeCategories : data.expenseCategories;
  const accent = type === 'income' ? C.income : C.expense;
  const label = type === 'income' ? 'Pemasukan' : 'Pengeluaran';
  const PAGE_SIZE = 8;

  const allTx = useMemo(() => data.transactions.filter(t => t.type === type), [data.transactions, type]);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [accountFilter, setAccountFilter] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    return allTx.filter(t => {
      if (search && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (categoryFilter !== 'all' && t.categoryId !== categoryFilter) return false;
      if (accountFilter !== 'all' && t.accountId !== accountFilter) return false;
      if (startDate && t.date < startDate) return false;
      if (endDate && t.date > endDate) return false;
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)));
  }, [allTx, search, categoryFilter, accountFilter, startDate, endDate]);

  useEffect(() => { setPage(1); }, [search, categoryFilter, accountFilter, startDate, endDate]);

  const total = filtered.reduce((s, t) => s + t.amount, 0);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (tx) => { setEditing(tx); setModalOpen(true); };
  const handleSubmit = (formData) => {
    if (editing) onUpdate({ ...editing, ...formData });
    else onAdd({ id: genId('tx'), type, ...formData });
    setModalOpen(false);
  };

  const resetFilters = () => { setSearch(''); setCategoryFilter('all'); setAccountFilter('all'); setStartDate(''); setEndDate(''); };
  const hasFilters = search || categoryFilter !== 'all' || accountFilter !== 'all' || startDate || endDate;

  return (
    <div>
      <PageHeader title={label} subtitle={`Kelola seluruh data ${label.toLowerCase()} kas masjid`}
        action={<PrimaryButton icon={Plus} onClick={openAdd}>Tambah {label}</PrimaryButton>} />

      <Card className="p-4 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: C.sub }} />
            <TextInput placeholder="Cari deskripsi..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
          </div>
          <SelectInput value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            <option value="all">Semua Kategori</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </SelectInput>
          <SelectInput value={accountFilter} onChange={e => setAccountFilter(e.target.value)}>
            <option value="all">Semua Akun</option>
            {data.accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </SelectInput>
          <div className="flex gap-2">
            <TextInput type="date" value={startDate} onChange={e => setStartDate(e.target.value)} title="Dari tanggal" />
            <TextInput type="date" value={endDate} onChange={e => setEndDate(e.target.value)} title="Sampai tanggal" />
          </div>
        </div>
        {hasFilters && (
          <button onClick={resetFilters} className="text-xs font-medium mt-3" style={{ color: C.primary }}>Reset filter</button>
        )}
      </Card>

      <Card>
        {pageItems.length === 0 ? (
          <EmptyState icon={type === 'income' ? ArrowDownToLine : ArrowUpFromLine}
            title={hasFilters ? 'Tidak Ada Hasil' : `Belum Ada Data ${label}`}
            description={hasFilters ? 'Coba ubah atau reset filter pencarian.' : `Tambahkan data ${label.toLowerCase()} pertama untuk masjid.`}
            actionLabel={hasFilters ? undefined : `Tambah ${label}`} onAction={openAdd} />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs border-b" style={{ color: C.sub, borderColor: C.border }}>
                    <th className="py-3 px-4 font-medium whitespace-nowrap">Tanggal</th>
                    <th className="py-3 px-4 font-medium">Deskripsi</th>
                    <th className="py-3 px-4 font-medium">Kategori</th>
                    <th className="py-3 px-4 font-medium hidden md:table-cell">Akun</th>
                    <th className="py-3 px-4 font-medium text-right">Nominal</th>
                    <th className="py-3 px-4 font-medium text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.map(t => {
                    const cat = categories.find(c => c.id === t.categoryId);
                    const acc = data.accounts.find(a => a.id === t.accountId);
                    return (
                      <tr key={t.id} className="border-b last:border-0 hover:bg-gray-50/80" style={{ borderColor: C.border }}>
                        <td className="py-3 px-4 text-sm whitespace-nowrap" style={{ color: C.sub }}>{formatDateID(t.date)}</td>
                        <td className="py-3 px-4 text-sm font-medium" style={{ color: C.ink }}>{t.description}</td>
                        <td className="py-3 px-4"><Badge color={cat ? cat.color : C.sub}>{cat ? cat.name : 'Lainnya'}</Badge></td>
                        <td className="py-3 px-4 text-sm hidden md:table-cell" style={{ color: C.sub }}>{acc ? acc.name : '-'}</td>
                        <td className="py-3 px-4 text-sm font-semibold text-right whitespace-nowrap" style={{ color: accent }}>{formatCurrency(t.amount)}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1">
                            <button onClick={() => openEdit(t)} className="p-1.5 rounded-lg hover:bg-gray-100" title="Edit"><Pencil size={14} style={{ color: C.sub }} /></button>
                            <button onClick={() => setConfirmDelete(t)} className="p-1.5 rounded-lg hover:bg-gray-100" title="Hapus"><Trash2 size={14} style={{ color: C.expense }} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-4 pb-3">
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </>
        )}
      </Card>

      {filtered.length > 0 && (
        <div className="mt-4 flex items-center justify-between px-1">
          <p className="text-sm" style={{ color: C.sub }}>Menampilkan {filtered.length} dari {allTx.length} transaksi</p>
          <p className="text-sm font-semibold" style={{ color: C.ink }}>Total: <span style={{ color: accent }}>{formatCurrency(total)}</span></p>
        </div>
      )}

      <TransactionFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} categories={categories} accounts={data.accounts} initial={editing} type={type} />
      <ConfirmDialog open={!!confirmDelete} onClose={() => setConfirmDelete(null)}
        onConfirm={() => { onDelete(confirmDelete); setConfirmDelete(null); }}
        title={`Hapus ${label}?`}
        message={confirmDelete ? `Data "${confirmDelete.description}" senilai ${formatCurrency(confirmDelete.amount)} akan dihapus secara permanen.` : ''} />
    </div>
  );
}

/* ============================== TRANSFER FORM MODAL ============================== */
function TransferFormModal({ open, onClose, onSubmit, accounts, initial }) {
  const emptyForm = () => ({ date: todayISO(), fromAccountId: accounts[0]?.id || '', toAccountId: accounts[1]?.id || accounts[0]?.id || '', amount: '', description: '' });
  const [form, setForm] = useState(emptyForm());

  useEffect(() => {
    if (open) {
      setForm(initial
        ? { date: initial.date, fromAccountId: initial.fromAccountId, toAccountId: initial.toAccountId, amount: initial.amount, description: initial.description || '' }
        : emptyForm());
    }
  }, [open, initial]);

  const sameAccount = form.fromAccountId === form.toAccountId;
  const valid = form.date && form.fromAccountId && form.toAccountId && !sameAccount && form.amount;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onSubmit({ date: form.date, fromAccountId: form.fromAccountId, toAccountId: form.toAccountId, amount: Number(form.amount), description: form.description.trim() });
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit Transfer' : 'Tambah Transfer'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Tanggal" required>
          <TextInput type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} max={todayISO()} required />
        </FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Dari Akun" required>
            <SelectInput value={form.fromAccountId} onChange={e => setForm(f => ({ ...f, fromAccountId: e.target.value }))} required>
              {accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </SelectInput>
          </FormField>
          <FormField label="Ke Akun" required>
            <SelectInput value={form.toAccountId} onChange={e => setForm(f => ({ ...f, toAccountId: e.target.value }))} required>
              {accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </SelectInput>
          </FormField>
        </div>
        {sameAccount && <p className="text-xs" style={{ color: C.expense }}>Akun asal dan akun tujuan tidak boleh sama.</p>}
        <FormField label="Nominal" required>
          <CurrencyInput value={form.amount} onChange={v => setForm(f => ({ ...f, amount: v }))} placeholder="0" />
        </FormField>
        <FormField label="Keterangan" hint="Opsional">
          <TextInput value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Contoh: Penyimpanan kas ke rekening masjid" />
        </FormField>
        <div className="flex gap-2 justify-end pt-2">
          <SecondaryButton onClick={onClose} type="button">Batal</SecondaryButton>
          <PrimaryButton type="submit" icon={Save} disabled={!valid}>Simpan</PrimaryButton>
        </div>
      </form>
    </Modal>
  );
}

/* ============================== PAGE: TRANSFER ============================== */
function TransferPage({ data, computed, onAdd, onUpdate, onDelete }) {
  const PAGE_SIZE = 8;
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const sorted = useMemo(() => [...data.transfers].sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id))), [data.transfers]);
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const pageItems = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (tr) => { setEditing(tr); setModalOpen(true); };
  const handleSubmit = (formData) => {
    if (editing) onUpdate({ ...editing, ...formData });
    else onAdd({ id: genId('tr'), ...formData });
    setModalOpen(false);
  };

  return (
    <div>
      <PageHeader title="Transfer" subtitle="Catat perpindahan dana antar kas tunai dan rekening masjid"
        action={<PrimaryButton icon={Plus} onClick={openAdd}>Tambah Transfer</PrimaryButton>} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {data.accounts.map(acc => (
          <StatCard key={acc.id} title={acc.name.toUpperCase()} value={formatCurrency(computed.balances[acc.id] || 0)}
            icon={Wallet2} iconColor={C.balance} iconBg={C.balanceSoft} subtitle="Saldo saat ini" />
        ))}
      </div>

      <Card>
        {pageItems.length === 0 ? (
          <EmptyState icon={ArrowLeftRight} title="Belum Ada Data Transfer" description="Catat perpindahan dana antar kas tunai dan rekening masjid." actionLabel="Tambah Transfer" onAction={openAdd} />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs border-b" style={{ color: C.sub, borderColor: C.border }}>
                    <th className="py-3 px-4 font-medium whitespace-nowrap">Tanggal</th>
                    <th className="py-3 px-4 font-medium">Dari</th>
                    <th className="py-3 px-4 font-medium"></th>
                    <th className="py-3 px-4 font-medium">Ke</th>
                    <th className="py-3 px-4 font-medium hidden sm:table-cell">Keterangan</th>
                    <th className="py-3 px-4 font-medium text-right">Nominal</th>
                    <th className="py-3 px-4 font-medium text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.map(tr => {
                    const fromAcc = data.accounts.find(a => a.id === tr.fromAccountId);
                    const toAcc = data.accounts.find(a => a.id === tr.toAccountId);
                    return (
                      <tr key={tr.id} className="border-b last:border-0 hover:bg-gray-50/80" style={{ borderColor: C.border }}>
                        <td className="py-3 px-4 text-sm whitespace-nowrap" style={{ color: C.sub }}>{formatDateID(tr.date)}</td>
                        <td className="py-3 px-4 text-sm font-medium" style={{ color: C.ink }}>{fromAcc ? fromAcc.name : '-'}</td>
                        <td className="py-3 px-4"><ArrowRight size={14} style={{ color: C.sub }} /></td>
                        <td className="py-3 px-4 text-sm font-medium" style={{ color: C.ink }}>{toAcc ? toAcc.name : '-'}</td>
                        <td className="py-3 px-4 text-sm hidden sm:table-cell" style={{ color: C.sub }}>{tr.description || '-'}</td>
                        <td className="py-3 px-4 text-sm font-semibold text-right whitespace-nowrap" style={{ color: C.balance }}>{formatCurrency(tr.amount)}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1">
                            <button onClick={() => openEdit(tr)} className="p-1.5 rounded-lg hover:bg-gray-100" title="Edit"><Pencil size={14} style={{ color: C.sub }} /></button>
                            <button onClick={() => setConfirmDelete(tr)} className="p-1.5 rounded-lg hover:bg-gray-100" title="Hapus"><Trash2 size={14} style={{ color: C.expense }} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-4 pb-3">
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </>
        )}
      </Card>

      <TransferFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} accounts={data.accounts} initial={editing} />
      <ConfirmDialog open={!!confirmDelete} onClose={() => setConfirmDelete(null)}
        onConfirm={() => { onDelete(confirmDelete); setConfirmDelete(null); }}
        title="Hapus Transfer?"
        message={confirmDelete ? `Transfer senilai ${formatCurrency(confirmDelete.amount)} pada ${formatDateID(confirmDelete.date)} akan dihapus secara permanen.` : ''} />
    </div>
  );
}

/* ============================== CATEGORY FORM MODAL ============================== */
const CATEGORY_ICON_OPTIONS = ['HandCoins', 'Coins', 'Building', 'PiggyBank', 'Landmark', 'Receipt', 'Users', 'Lamp', 'Droplets', 'Hammer', 'HeartHandshake', 'Gift', 'ShoppingCart', 'Car', 'BookOpen', 'Briefcase', 'Megaphone', 'Home', 'Zap'];
const CATEGORY_COLOR_OPTIONS = CHART_PALETTE;

function CategoryFormModal({ open, onClose, onSubmit, initial }) {
  const emptyForm = () => ({ name: '', color: CATEGORY_COLOR_OPTIONS[0], icon: CATEGORY_ICON_OPTIONS[0] });
  const [form, setForm] = useState(emptyForm());

  useEffect(() => {
    if (open) setForm(initial ? { name: initial.name, color: initial.color, icon: initial.icon || CATEGORY_ICON_OPTIONS[0] } : emptyForm());
  }, [open, initial]);

  const valid = form.name.trim().length > 0;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onSubmit({ name: form.name.trim(), color: form.color, icon: form.icon });
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit Kategori' : 'Tambah Kategori'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Nama Kategori" required>
          <TextInput value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Contoh: Infaq Jumat" required autoFocus />
        </FormField>
        <FormField label="Warna">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_COLOR_OPTIONS.map(c => (
              <button key={c} type="button" onClick={() => setForm(f => ({ ...f, color: c }))}
                className="w-8 h-8 rounded-full flex items-center justify-center transition ring-offset-2"
                style={{ backgroundColor: c, boxShadow: form.color === c ? `0 0 0 2px #fff, 0 0 0 4px ${c}` : 'none' }}>
                {form.color === c && <CheckCircle2 size={14} color="#fff" />}
              </button>
            ))}
          </div>
        </FormField>
        <FormField label="Ikon">
          <div className="grid grid-cols-7 sm:grid-cols-10 gap-2">
            {CATEGORY_ICON_OPTIONS.map(iconName => {
              const Icon = ICON_MAP[iconName];
              const active = form.icon === iconName;
              return (
                <button key={iconName} type="button" onClick={() => setForm(f => ({ ...f, icon: iconName }))}
                  className="aspect-square rounded-lg flex items-center justify-center border transition"
                  style={{ borderColor: active ? form.color : C.border, backgroundColor: active ? `${form.color}1A` : '#fff' }}>
                  <Icon size={16} style={{ color: active ? form.color : C.sub }} />
                </button>
              );
            })}
          </div>
        </FormField>
        <div className="flex gap-2 justify-end pt-2">
          <SecondaryButton onClick={onClose} type="button">Batal</SecondaryButton>
          <PrimaryButton type="submit" icon={Save} disabled={!valid}>Simpan</PrimaryButton>
        </div>
      </form>
    </Modal>
  );
}

/* ============================== PAGE: KATEGORI PEMASUKAN / PENGELUARAN (shared) ============================== */
function CategoryListPage({ type, data, onAdd, onUpdate, onDelete }) {
  const categories = type === 'income' ? data.incomeCategories : data.expenseCategories;
  const label = type === 'income' ? 'Pemasukan' : 'Pengeluaran';
  const accent = type === 'income' ? C.income : C.expense;
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const stats = useMemo(() => {
    const txs = data.transactions.filter(t => t.type === type);
    const map = {};
    txs.forEach(t => {
      if (!map[t.categoryId]) map[t.categoryId] = { total: 0, count: 0 };
      map[t.categoryId].total += t.amount;
      map[t.categoryId].count += 1;
    });
    return map;
  }, [data.transactions, type]);

  const openAdd = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (cat) => { setEditing(cat); setModalOpen(true); };
  const handleSubmit = (formData) => {
    if (editing) onUpdate(type, { ...editing, ...formData });
    else onAdd(type, { id: genId('cat'), ...formData });
    setModalOpen(false);
  };

  return (
    <div>
      <PageHeader title={`Kategori ${label}`} subtitle={`Kelola jenis-jenis ${label.toLowerCase()} kas masjid`}
        action={<PrimaryButton icon={Plus} onClick={openAdd}>Tambah Kategori</PrimaryButton>} />

      {categories.length === 0 ? (
        <Card><EmptyState icon={type === 'income' ? FolderInput : FolderOutput} title="Belum Ada Kategori" description={`Tambahkan kategori ${label.toLowerCase()} untuk mulai mencatat transaksi masjid.`} actionLabel="Tambah Kategori" onAction={openAdd} /></Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map(cat => {
            const Icon = ICON_MAP[cat.icon] || Receipt;
            const stat = stats[cat.id] || { total: 0, count: 0 };
            return (
              <Card key={cat.id} className="p-4">
                <div className="flex items-start justify-between">
                  <IconCircle icon={Icon} color={cat.color} bg={`${cat.color}1A`} size={44} iconSize={20} />
                  <div className="flex items-center gap-1">
                    <button onClick={() => openEdit(cat)} className="p-1.5 rounded-lg hover:bg-gray-100" title="Edit"><Pencil size={14} style={{ color: C.sub }} /></button>
                    <button onClick={() => setConfirmDelete(cat)} className="p-1.5 rounded-lg hover:bg-gray-100" title="Hapus"><Trash2 size={14} style={{ color: C.expense }} /></button>
                  </div>
                </div>
                <h4 className="font-semibold mt-3" style={{ color: C.ink }}>{cat.name}</h4>
                <div className="flex items-center justify-between mt-3 pt-3 border-t" style={{ borderColor: C.border }}>
                  <div>
                    <p className="text-xs" style={{ color: C.sub }}>Total {label}</p>
                    <p className="text-sm font-bold mt-0.5" style={{ color: accent }}>{formatCurrency(stat.total)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs" style={{ color: C.sub }}>Transaksi</p>
                    <p className="text-sm font-bold mt-0.5" style={{ color: C.ink }}>{stat.count}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <CategoryFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initial={editing} />
      <ConfirmDialog open={!!confirmDelete} onClose={() => setConfirmDelete(null)}
        onConfirm={() => { onDelete(type, confirmDelete); setConfirmDelete(null); }}
        title="Hapus Kategori?"
        message={confirmDelete ? `Kategori "${confirmDelete.name}" akan dihapus.${(stats[confirmDelete.id]?.count) ? ` Terdapat ${stats[confirmDelete.id].count} transaksi yang menggunakan kategori ini dan akan ditandai sebagai "Lainnya".` : ''}` : ''} />
    </div>
  );
}

/* ============================== PAGE: LAPORAN KEUANGAN ============================== */
function getMonthOptions(n) {
  const today = new Date();
  const opts = [];
  for (let i = 0; i < n; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    opts.push({ value: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`, label: `${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}` });
  }
  return opts;
}

function LaporanKeuanganPage({ data }) {
  const monthOptions = useMemo(() => getMonthOptions(12), []);
  const [selectedMonth, setSelectedMonth] = useState(monthOptions[0].value);

  const { start, end } = useMemo(() => {
    const [y, m] = selectedMonth.split('-').map(Number);
    return { start: toISO(new Date(y, m - 1, 1)), end: toISO(new Date(y, m, 0)) };
  }, [selectedMonth]);

  const txs = useMemo(() => filterByRange(data.transactions, start, end), [data.transactions, start, end]);
  const incomeCats = useMemo(() => getCategoryTotals(txs, 'income', data.incomeCategories), [txs, data.incomeCategories]);
  const expenseCats = useMemo(() => getCategoryTotals(txs, 'expense', data.expenseCategories), [txs, data.expenseCategories]);
  const totalIncome = sumAmount(txs, 'income');
  const totalExpense = sumAmount(txs, 'expense');
  const net = totalIncome - totalExpense;
  const monthLabel = monthOptions.find(o => o.value === selectedMonth)?.label;

  const renderCategoryList = (items, total, color, totalLabel) => (
    items.length === 0 ? (
      <p className="text-sm text-center py-10" style={{ color: C.sub }}>Tidak ada data pada periode ini.</p>
    ) : (
      <div>
        {items.map(c => (
          <div key={c.id} className="flex items-center justify-between py-2.5 border-b last:border-0" style={{ borderColor: C.border }}>
            <div className="flex items-center gap-2 min-w-0">
              <CategoryDot color={c.color} />
              <span className="text-sm truncate" style={{ color: C.ink }}>{c.name}</span>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-sm font-semibold" style={{ color: C.ink }}>{formatCurrency(c.total)}</p>
              <p className="text-xs" style={{ color: C.sub }}>{c.percent.toFixed(1)}%</p>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between pt-3 mt-1 border-t-2" style={{ borderColor: C.border }}>
          <span className="font-semibold text-sm" style={{ color: C.ink }}>{totalLabel}</span>
          <span className="font-bold text-sm" style={{ color }}>{formatCurrency(total)}</span>
        </div>
      </div>
    )
  );

  return (
    <div>
      <PageHeader title="Laporan Keuangan" subtitle="Ringkasan pemasukan dan pengeluaran masjid per periode"
        action={
          <div className="flex gap-2">
            <PeriodSelect value={selectedMonth} onChange={setSelectedMonth} options={monthOptions} />
            <SecondaryButton icon={Printer} onClick={() => window.print()}>Cetak</SecondaryButton>
          </div>
        } />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard title="TOTAL PEMASUKAN" value={formatCurrency(totalIncome)} icon={ArrowDownToLine} iconColor={C.income} iconBg={C.incomeSoft} subtitle={monthLabel} />
        <StatCard title="TOTAL PENGELUARAN" value={formatCurrency(totalExpense)} icon={ArrowUpFromLine} iconColor={C.expense} iconBg={C.expenseSoft} subtitle={monthLabel} />
        <StatCard title={net >= 0 ? 'SURPLUS' : 'DEFISIT'} value={formatCurrency(Math.abs(net))} icon={net >= 0 ? TrendingUp : TrendingDown} iconColor={net >= 0 ? C.income : C.expense} iconBg={net >= 0 ? C.incomeSoft : C.expenseSoft} subtitle={monthLabel} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold mb-2 flex items-center gap-2" style={{ color: C.ink }}><ArrowDownToLine size={16} style={{ color: C.income }} /> Rincian Pemasukan</h3>
          {renderCategoryList(incomeCats, totalIncome, C.income, 'Total Pemasukan')}
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold mb-2 flex items-center gap-2" style={{ color: C.ink }}><ArrowUpFromLine size={16} style={{ color: C.expense }} /> Rincian Pengeluaran</h3>
          {renderCategoryList(expenseCats, totalExpense, C.expense, 'Total Pengeluaran')}
        </Card>
      </div>

      <Card className="p-5 mt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm" style={{ color: C.sub }}>{net >= 0 ? 'Surplus' : 'Defisit'} {monthLabel}</p>
            <p className="text-2xl font-bold mt-1" style={{ color: net >= 0 ? C.income : C.expense }}>{net >= 0 ? '+' : '-'}{formatCurrency(Math.abs(net))}</p>
            <p className="text-xs mt-1" style={{ color: C.sub }}>{net >= 0 ? 'Pemasukan lebih besar dari pengeluaran pada periode ini.' : 'Pengeluaran lebih besar dari pemasukan pada periode ini.'}</p>
          </div>
          <IconCircle icon={net >= 0 ? TrendingUp : TrendingDown} color={net >= 0 ? C.income : C.expense} bg={net >= 0 ? C.incomeSoft : C.expenseSoft} size={52} iconSize={24} />
        </div>
      </Card>
    </div>
  );
}

/* ============================== HELPERS: ARUS KAS ============================== */
function computeAccountFlow(data, accountId, start, end) {
  const account = data.accounts.find(a => a.id === accountId);
  let openingBalance = account ? (account.openingBalance || 0) : 0;
  data.transactions.forEach(t => {
    if (t.accountId === accountId && t.date < start) {
      openingBalance += t.type === 'income' ? t.amount : -t.amount;
    }
  });
  data.transfers.forEach(tr => {
    if (tr.date < start) {
      if (tr.fromAccountId === accountId) openingBalance -= tr.amount;
      if (tr.toAccountId === accountId) openingBalance += tr.amount;
    }
  });

  const txsInRange = data.transactions.filter(t => t.accountId === accountId && t.date >= start && t.date <= end);
  const income = sumAmount(txsInRange, 'income');
  const expense = sumAmount(txsInRange, 'expense');

  let transferIn = 0, transferOut = 0;
  data.transfers.forEach(tr => {
    if (tr.date >= start && tr.date <= end) {
      if (tr.fromAccountId === accountId) transferOut += tr.amount;
      if (tr.toAccountId === accountId) transferIn += tr.amount;
    }
  });

  const closingBalance = openingBalance + income - expense + transferIn - transferOut;
  return { openingBalance, income, expense, transferIn, transferOut, closingBalance };
}

function getCumulativeBalanceSeries(data, days) {
  const today = new Date();
  const base = computeBase(data);
  let balance = base.totalBalance;
  const series = [];
  for (let i = 0; i < days; i++) {
    const iso = toISO(addDays(today, -i));
    series.push({ date: iso, label: formatDateShortID(iso), balance });
    const dayTx = data.transactions.filter(t => t.date === iso);
    balance -= (sumAmount(dayTx, 'income') - sumAmount(dayTx, 'expense'));
  }
  return series.reverse();
}

/* ============================== PAGE: ARUS KAS ============================== */
function ArusKasPage({ data, computed }) {
  const monthOptions = useMemo(() => getMonthOptions(12), []);
  const [selectedMonth, setSelectedMonth] = useState(monthOptions[0].value);
  const { start, end } = useMemo(() => {
    const [y, m] = selectedMonth.split('-').map(Number);
    return { start: toISO(new Date(y, m - 1, 1)), end: toISO(new Date(y, m, 0)) };
  }, [selectedMonth]);

  const flows = useMemo(() => data.accounts.map(acc => ({ account: acc, ...computeAccountFlow(data, acc.id, start, end) })), [data, start, end]);
  const totals = flows.reduce((acc, f) => ({
    openingBalance: acc.openingBalance + f.openingBalance,
    income: acc.income + f.income,
    expense: acc.expense + f.expense,
    transferIn: acc.transferIn + f.transferIn,
    transferOut: acc.transferOut + f.transferOut,
    closingBalance: acc.closingBalance + f.closingBalance,
  }), { openingBalance: 0, income: 0, expense: 0, transferIn: 0, transferOut: 0, closingBalance: 0 });

  const monthLabel = monthOptions.find(o => o.value === selectedMonth)?.label;

  const balanceDistribution = useMemo(() => {
    const total = computed.totalBalance;
    return data.accounts.map((acc, idx) => ({
      id: acc.id, name: acc.name, color: CHART_PALETTE[idx % CHART_PALETTE.length],
      total: computed.balances[acc.id] || 0,
      percent: total > 0 ? ((computed.balances[acc.id] || 0) / total) * 100 : 0,
    })).filter(a => a.total > 0).sort((a, b) => b.total - a.total);
  }, [data.accounts, computed]);

  return (
    <div>
      <PageHeader title="Arus Kas" subtitle="Pergerakan dana pada setiap akun kas/bank masjid"
        action={<PeriodSelect value={selectedMonth} onChange={setSelectedMonth} options={monthOptions} />} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="SALDO AWAL" value={formatCurrency(totals.openingBalance)} icon={Wallet} iconColor={C.balance} iconBg={C.balanceSoft} subtitle={monthLabel} />
        <StatCard title="TOTAL MASUK" value={formatCurrency(totals.income + totals.transferIn)} icon={ArrowDownToLine} iconColor={C.income} iconBg={C.incomeSoft} subtitle="Pemasukan + transfer masuk" />
        <StatCard title="TOTAL KELUAR" value={formatCurrency(totals.expense + totals.transferOut)} icon={ArrowUpFromLine} iconColor={C.expense} iconBg={C.expenseSoft} subtitle="Pengeluaran + transfer keluar" />
        <StatCard title="SALDO AKHIR" value={formatCurrency(totals.closingBalance)} icon={Wallet2} iconColor={C.primary} iconBg={C.primarySoft} subtitle={monthLabel} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs border-b" style={{ color: C.sub, borderColor: C.border }}>
                <th className="py-3 px-4 font-medium whitespace-nowrap">Akun</th>
                <th className="py-3 px-4 font-medium text-right whitespace-nowrap">Saldo Awal</th>
                <th className="py-3 px-4 font-medium text-right whitespace-nowrap">Pemasukan</th>
                <th className="py-3 px-4 font-medium text-right whitespace-nowrap">Pengeluaran</th>
                <th className="py-3 px-4 font-medium text-right whitespace-nowrap hidden sm:table-cell">Transfer Masuk</th>
                <th className="py-3 px-4 font-medium text-right whitespace-nowrap hidden sm:table-cell">Transfer Keluar</th>
                <th className="py-3 px-4 font-medium text-right whitespace-nowrap">Saldo Akhir</th>
              </tr>
            </thead>
            <tbody>
              {flows.map(f => (
                <tr key={f.account.id} className="border-b last:border-0" style={{ borderColor: C.border }}>
                  <td className="py-3 px-4 text-sm font-medium whitespace-nowrap" style={{ color: C.ink }}>{f.account.name}</td>
                  <td className="py-3 px-4 text-sm text-right whitespace-nowrap" style={{ color: C.sub }}>{formatCurrency(f.openingBalance)}</td>
                  <td className="py-3 px-4 text-sm text-right whitespace-nowrap" style={{ color: C.income }}>+{formatCurrency(f.income)}</td>
                  <td className="py-3 px-4 text-sm text-right whitespace-nowrap" style={{ color: C.expense }}>-{formatCurrency(f.expense)}</td>
                  <td className="py-3 px-4 text-sm text-right whitespace-nowrap hidden sm:table-cell" style={{ color: C.balance }}>+{formatCurrency(f.transferIn)}</td>
                  <td className="py-3 px-4 text-sm text-right whitespace-nowrap hidden sm:table-cell" style={{ color: C.balance }}>-{formatCurrency(f.transferOut)}</td>
                  <td className="py-3 px-4 text-sm text-right font-bold whitespace-nowrap" style={{ color: C.ink }}>{formatCurrency(f.closingBalance)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ backgroundColor: C.bg }}>
                <td className="py-3 px-4 text-sm font-bold whitespace-nowrap" style={{ color: C.ink }}>Total</td>
                <td className="py-3 px-4 text-sm text-right font-semibold whitespace-nowrap" style={{ color: C.ink }}>{formatCurrency(totals.openingBalance)}</td>
                <td className="py-3 px-4 text-sm text-right font-semibold whitespace-nowrap" style={{ color: C.income }}>+{formatCurrency(totals.income)}</td>
                <td className="py-3 px-4 text-sm text-right font-semibold whitespace-nowrap" style={{ color: C.expense }}>-{formatCurrency(totals.expense)}</td>
                <td className="py-3 px-4 text-sm text-right font-semibold whitespace-nowrap hidden sm:table-cell" style={{ color: C.balance }}>+{formatCurrency(totals.transferIn)}</td>
                <td className="py-3 px-4 text-sm text-right font-semibold whitespace-nowrap hidden sm:table-cell" style={{ color: C.balance }}>-{formatCurrency(totals.transferOut)}</td>
                <td className="py-3 px-4 text-sm text-right font-bold whitespace-nowrap" style={{ color: C.ink }}>{formatCurrency(totals.closingBalance)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>

      <Card className="p-5 mt-4">
        <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Distribusi Saldo Saat Ini per Akun</h3>
        <CategoryDonut items={balanceDistribution} total={computed.totalBalance} emptyLabel="Belum ada saldo pada akun." />
      </Card>
    </div>
  );
}

/* ============================== PAGE: GRAFIK & INSIGHT ============================== */
function GrafikInsightPage({ data }) {
  const [period, setPeriod] = useState('this-month');
  const range = useMemo(() => getPeriodRange(period), [period]);
  const txs = useMemo(() => filterByRange(data.transactions, range.start, range.end), [data.transactions, range]);

  const monthly = useMemo(() => getMonthlyTotals(data.transactions, 6), [data.transactions]);
  const incomeCats = useMemo(() => getCategoryTotals(txs, 'income', data.incomeCategories), [txs, data.incomeCategories]);
  const expenseCats = useMemo(() => getCategoryTotals(txs, 'expense', data.expenseCategories), [txs, data.expenseCategories]);
  const balanceSeries = useMemo(() => getCumulativeBalanceSeries(data, 30), [data]);

  return (
    <div>
      <PageHeader title="Grafik & Insight" subtitle="Visualisasi tren keuangan masjid"
        action={<PeriodSelect value={period} onChange={setPeriod} options={PERIOD_OPTIONS} />} />

      <Card className="p-5 mb-4">
        <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Pemasukan vs Pengeluaran per Bulan</h3>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <BarChart data={monthly} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(0)}jt` : v} />
              <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => v === 'income' ? 'Pemasukan' : 'Pengeluaran'} />
              <Bar dataKey="income" name="income" fill={C.income} radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" name="expense" fill={C.expense} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5 mb-4">
        <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Tren Saldo Kas (30 Hari Terakhir)</h3>
        <div style={{ width: '100%', height: 240 }}>
          <ResponsiveContainer>
            <AreaChart data={balanceSeries} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.balance} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={C.balance} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(0)}jt` : v} />
              <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }} />
              <Area type="monotone" dataKey="balance" name="Saldo" stroke={C.balance} fill="url(#balanceGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Distribusi Kategori Pemasukan</h3>
          <CategoryDonut items={incomeCats} total={sumAmount(txs, 'income')} emptyLabel="Belum ada pemasukan pada periode ini." />
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Distribusi Kategori Pengeluaran</h3>
          <CategoryDonut items={expenseCats} total={sumAmount(txs, 'expense')} emptyLabel="Belum ada pengeluaran pada periode ini." />
        </Card>
      </div>
    </div>
  );
}

/* ============================== PAGE: PERBANDINGAN ============================== */
function PerbandinganPage({ data }) {
  const monthOptions = useMemo(() => getMonthOptions(12), []);
  const [periodA, setPeriodA] = useState(monthOptions[0].value);
  const [periodB, setPeriodB] = useState(monthOptions[1] ? monthOptions[1].value : monthOptions[0].value);

  const getRange = (val) => {
    const [y, m] = val.split('-').map(Number);
    return { start: toISO(new Date(y, m - 1, 1)), end: toISO(new Date(y, m, 0)) };
  };
  const rangeA = useMemo(() => getRange(periodA), [periodA]);
  const rangeB = useMemo(() => getRange(periodB), [periodB]);
  const txsA = useMemo(() => filterByRange(data.transactions, rangeA.start, rangeA.end), [data.transactions, rangeA]);
  const txsB = useMemo(() => filterByRange(data.transactions, rangeB.start, rangeB.end), [data.transactions, rangeB]);

  const incomeA = sumAmount(txsA, 'income'), expenseA = sumAmount(txsA, 'expense');
  const incomeB = sumAmount(txsB, 'income'), expenseB = sumAmount(txsB, 'expense');
  const labelA = monthOptions.find(o => o.value === periodA)?.label || 'Periode A';
  const labelB = monthOptions.find(o => o.value === periodB)?.label || 'Periode B';

  const expCatsA = useMemo(() => getCategoryTotals(txsA, 'expense', data.expenseCategories), [txsA, data.expenseCategories]);
  const expCatsB = useMemo(() => getCategoryTotals(txsB, 'expense', data.expenseCategories), [txsB, data.expenseCategories]);
  const compareData = useMemo(() => {
    const ids = new Set([...expCatsA.map(c => c.id), ...expCatsB.map(c => c.id)]);
    return data.expenseCategories.filter(c => ids.has(c.id)).map(c => ({
      name: c.name,
      [labelA]: expCatsA.find(x => x.id === c.id)?.total || 0,
      [labelB]: expCatsB.find(x => x.id === c.id)?.total || 0,
    }));
  }, [expCatsA, expCatsB, data.expenseCategories, labelA, labelB]);

  const ComparisonStat = ({ title, valueA, valueB, icon, color, bg }) => {
    const change = pctChange(valueA, valueB);
    return (
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <IconCircle icon={icon} color={color} bg={bg} size={36} iconSize={16} />
          <h4 className="font-semibold text-sm" style={{ color: C.ink }}>{title}</h4>
        </div>
        <div className="space-y-3">
          <div><p className="text-xs" style={{ color: C.sub }}>{labelA}</p><p className="text-lg font-bold" style={{ color: C.ink }}>{formatCurrency(valueA)}</p></div>
          <div><p className="text-xs" style={{ color: C.sub }}>{labelB}</p><p className="text-lg font-bold" style={{ color: C.ink }}>{formatCurrency(valueB)}</p></div>
          <div className="pt-2 border-t flex items-center gap-1.5" style={{ borderColor: C.border }}>
            <ChangeTag value={change} />
            <span className="text-xs" style={{ color: C.sub }}>dibanding {labelB}</span>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div>
      <PageHeader title="Perbandingan" subtitle="Bandingkan keuangan masjid antar dua periode"
        action={
          <div className="flex flex-wrap items-center gap-2">
            <PeriodSelect value={periodA} onChange={setPeriodA} options={monthOptions} />
            <span className="text-sm font-medium" style={{ color: C.sub }}>vs</span>
            <PeriodSelect value={periodB} onChange={setPeriodB} options={monthOptions} />
          </div>
        } />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <ComparisonStat title="Total Pemasukan" valueA={incomeA} valueB={incomeB} icon={ArrowDownToLine} color={C.income} bg={C.incomeSoft} />
        <ComparisonStat title="Total Pengeluaran" valueA={expenseA} valueB={expenseB} icon={ArrowUpFromLine} color={C.expense} bg={C.expenseSoft} />
        <ComparisonStat title="Saldo Bersih" valueA={incomeA - expenseA} valueB={incomeB - expenseB} icon={Wallet} color={C.balance} bg={C.balanceSoft} />
      </div>
      <Card className="p-5">
        <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Perbandingan Pengeluaran per Kategori</h3>
        {compareData.length === 0
          ? <p className="text-sm text-center py-10" style={{ color: C.sub }}>Tidak ada data pengeluaran untuk dibandingkan.</p>
          : (
            <div style={{ width: '100%', height: Math.max(240, compareData.length * 52) }}>
              <ResponsiveContainer>
                <BarChart data={compareData} layout="vertical" margin={{ top: 10, right: 16, left: 8, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(0)}jt` : v} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} width={140} />
                  <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey={labelA} fill={C.primary} radius={[0, 4, 4, 0]} />
                  <Bar dataKey={labelB} fill="#C7D2FE" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
      </Card>
    </div>
  );
}

/* ============================== PAGE: INSIGHT AI ============================== */
function InsightAIPage({ data, computed }) {
  const insights = useMemo(() => generateInsights(data, computed.totalBalance), [data, computed.totalBalance]);
  const monthly6 = useMemo(() => getMonthlyTotals(data.transactions, 6), [data.transactions]);

  const avgIncome = monthly6.reduce((s, m) => s + m.income, 0) / monthly6.length;
  const avgExpense = monthly6.reduce((s, m) => s + m.expense, 0) / monthly6.length;
  const ratio = avgIncome > 0 ? (avgExpense / avgIncome) * 100 : 0;
  const health = ratio < 60 ? { label: 'Sangat Sehat', color: C.income, bg: C.incomeSoft } :
    ratio < 85 ? { label: 'Sehat', color: C.gold, bg: C.goldSoft } :
    { label: 'Perlu Perhatian', color: C.expense, bg: C.expenseSoft };

  return (
    <div>
      <PageHeader title="Insight AI" subtitle="Analisis otomatis dari data keuangan Masjid Al-Muttaqin Sultan Adam" />

      <Card className="p-5 mb-6" style={{ background: `linear-gradient(135deg, ${C.primarySoft}, #EDE9FE)` }}>
        <div className="flex items-start gap-3">
          <IconCircle icon={Sparkles} color={C.primary} bg="#fff" size={44} iconSize={20} />
          <div>
            <h3 className="font-bold text-base" style={{ color: C.primaryDark }}>Selamat datang di Insight AI</h3>
            <p className="text-sm mt-1 leading-relaxed" style={{ color: C.primary }}>
              Berikut adalah analisis otomatis berdasarkan seluruh data keuangan masjid yang telah tercatat. Insight ini diperbarui setiap kali data berubah.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: health.bg, color: health.color }}>
              <CheckCircle2 size={13} /> Kesehatan Keuangan: {health.label}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard title="RATA-RATA PEMASUKAN" value={formatCurrency(avgIncome)} icon={ArrowDownToLine} iconColor={C.income} iconBg={C.incomeSoft} subtitle="Per bulan (6 bln terakhir)" />
        <StatCard title="RATA-RATA PENGELUARAN" value={formatCurrency(avgExpense)} icon={ArrowUpFromLine} iconColor={C.expense} iconBg={C.expenseSoft} subtitle="Per bulan (6 bln terakhir)" />
        <StatCard title="RASIO PENGELUARAN" value={`${ratio.toFixed(1)}%`} icon={BarChart3} iconColor={health.color} iconBg={health.bg} subtitle="Pengeluaran / Pemasukan" />
      </div>

      <div className="space-y-3">
        {insights.map(ins => <InsightCard key={ins.id} insight={ins} />)}
      </div>
    </div>
  );
}

/* ============================== PAGE: PREDIKSI & REKOMENDASI ============================== */
function PrediksiPage({ data, computed }) {
  const monthly6 = useMemo(() => getMonthlyTotals(data.transactions, 6), [data.transactions]);
  const avgIncome = monthly6.reduce((s, m) => s + m.income, 0) / monthly6.length;
  const avgExpense = monthly6.reduce((s, m) => s + m.expense, 0) / monthly6.length;

  const projections = useMemo(() => {
    const result = [];
    let runningBalance = computed.totalBalance;
    for (let i = 1; i <= 6; i++) {
      const d = new Date();
      d.setMonth(d.getMonth() + i);
      runningBalance += (avgIncome - avgExpense);
      result.push({
        label: `${MONTHS_SHORT_ID[d.getMonth()]} ${d.getFullYear()}`,
        balance: Math.max(0, runningBalance),
        income: avgIncome,
        expense: avgExpense,
      });
    }
    return result;
  }, [computed.totalBalance, avgIncome, avgExpense]);

  const rekomendasi = useMemo(() => {
    const items = [];
    const surplus = avgIncome - avgExpense;
    if (surplus > 0) {
      items.push({ icon: PiggyBank, color: C.income, bg: C.incomeSoft, title: 'Alokasi Dana Cadangan', desc: `Surplus rata-rata ${formatCurrency(surplus)}/bulan dapat dialokasikan ke dana cadangan masjid untuk kebutuhan tak terduga atau renovasi di masa depan.` });
    }
    const expCats = getCategoryTotals(data.transactions.filter(t => {
      const d = new Date(); const start = toISO(new Date(d.getFullYear(), d.getMonth() - 3, 1));
      return t.date >= start;
    }), 'expense', data.expenseCategories);
    if (expCats.length > 1) {
      const biggest = expCats[0];
      items.push({ icon: AlertTriangle, color: C.gold, bg: C.goldSoft, title: `Efisiensi ${biggest.name}`, desc: `Kategori ${biggest.name} adalah pengeluaran terbesar (${biggest.percent.toFixed(1)}% dari total). Pertimbangkan untuk mengevaluasi dan mengoptimalkan pengeluaran di kategori ini.` });
    }
    if (computed.totalBalance < avgExpense * 1.5) {
      items.push({ icon: AlertTriangle, color: C.expense, bg: C.expenseSoft, title: 'Perhatian: Saldo Kas Rendah', desc: `Saldo kas saat ini (${formatCurrency(computed.totalBalance)}) kurang dari 1.5x rata-rata pengeluaran bulanan. Disarankan untuk meningkatkan upaya penggalangan dana.` });
    }
    items.push({ icon: HandCoins, color: C.primary, bg: C.primarySoft, title: 'Diversifikasi Sumber Pemasukan', desc: 'Pertimbangkan untuk mengembangkan sumber pemasukan baru seperti unit usaha produktif masjid, sewa fasilitas, atau program wakaf produktif guna memperkuat kemandirian keuangan masjid.' });
    items.push({ icon: FileBarChart, color: C.balance, bg: C.balanceSoft, title: 'Laporan Keuangan Berkala', desc: 'Buat dan sampaikan laporan keuangan bulanan kepada jamaah secara transparan. Hal ini meningkatkan kepercayaan dan mendorong partisipasi jamaah dalam membantu keuangan masjid.' });
    return items;
  }, [data, computed, avgIncome, avgExpense]);

  return (
    <div>
      <PageHeader title="Prediksi & Rekomendasi" subtitle="Proyeksi keuangan dan saran pengelolaan dana masjid" />

      <Card className="p-5 mb-6">
        <h3 className="font-semibold mb-1" style={{ color: C.ink }}>Proyeksi Saldo Kas (6 Bulan ke Depan)</h3>
        <p className="text-xs mb-4" style={{ color: C.sub }}>Berdasarkan rata-rata pemasukan {formatCurrency(avgIncome)}/bln dan pengeluaran {formatCurrency(avgExpense)}/bln selama 6 bulan terakhir.</p>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer>
            <AreaChart data={projections} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.primary} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.primary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: C.sub }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(0)}jt` : v} />
              <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }} />
              <Area type="monotone" dataKey="balance" name="Proyeksi Saldo" stroke={C.primary} fill="url(#projGrad)" strokeWidth={2} strokeDasharray="6 3" dot={{ r: 4, fill: C.primary }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5 mb-6">
        <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Rekomendasi Pengelolaan Keuangan</h3>
        <div className="space-y-3">
          {rekomendasi.map((r, i) => (
            <div key={i} className="flex gap-3 p-4 rounded-xl border" style={{ borderColor: C.border }}>
              <IconCircle icon={r.icon} color={r.color} bg={r.bg} size={38} iconSize={17} />
              <div>
                <h4 className="font-semibold text-sm" style={{ color: C.ink }}>{r.title}</h4>
                <p className="text-xs sm:text-sm mt-1 leading-relaxed" style={{ color: C.sub }}>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {projections.slice(0, 3).map((p, i) => (
          <StatCard key={i} title={p.label.toUpperCase()} value={formatCurrency(p.balance)} icon={TrendingUp} iconColor={C.primary} iconBg={C.primarySoft} subtitle="Proyeksi saldo akhir bulan" />
        ))}
      </div>
    </div>
  );
}

/* ============================== PAGE: AKUN & PROFIL ============================== */
function AkunProfilPage({ data, onSaveSettings, showToast }) {
  const [form, setForm] = useState({ ...data.settings });
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      onSaveSettings(form);
      showToast('Profil berhasil disimpan!');
      setSaving(false);
    }, 400);
  };

  return (
    <div>
      <PageHeader title="Akun & Profil" subtitle="Informasi pengelola & akun aplikasi masjid" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5 flex flex-col items-center text-center gap-3 lg:col-span-1">
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})` }}>
            {(form.adminName || 'B').charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-base" style={{ color: C.ink }}>{form.adminName || 'Nama Admin'}</p>
            <p className="text-sm" style={{ color: C.sub }}>{form.adminRole || 'Bendahara'}</p>
          </div>
          <Badge color={C.primary}>Admin</Badge>
          <div className="w-full pt-3 border-t space-y-2" style={{ borderColor: C.border }}>
            {form.adminEmail && <div className="flex items-center gap-2 text-sm" style={{ color: C.sub }}><Mail size={14} />{form.adminEmail}</div>}
            {form.adminPhone && <div className="flex items-center gap-2 text-sm" style={{ color: C.sub }}><Phone size={14} />{form.adminPhone}</div>}
          </div>
        </Card>

        <Card className="p-5 lg:col-span-2">
          <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Edit Profil Admin</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Nama Admin" required>
              <TextInput value={form.adminName} onChange={e => setForm(f => ({ ...f, adminName: e.target.value }))} placeholder="Nama lengkap admin" />
            </FormField>
            <FormField label="Jabatan">
              <TextInput value={form.adminRole} onChange={e => setForm(f => ({ ...f, adminRole: e.target.value }))} placeholder="Contoh: Bendahara" />
            </FormField>
            <FormField label="Email">
              <TextInput type="email" value={form.adminEmail} onChange={e => setForm(f => ({ ...f, adminEmail: e.target.value }))} placeholder="email@masjid.com" />
            </FormField>
            <FormField label="No. Telepon">
              <TextInput value={form.adminPhone} onChange={e => setForm(f => ({ ...f, adminPhone: e.target.value }))} placeholder="08xx-xxxx-xxxx" />
            </FormField>
          </div>
          <div className="flex justify-end mt-5">
            <PrimaryButton icon={Save} onClick={handleSave} disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </PrimaryButton>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ============================== ACCOUNT FORM MODAL ============================== */
function AccountFormModal({ open, onClose, onSubmit, initial }) {
  const emptyForm = () => ({ name: '', openingBalance: '' });
  const [form, setForm] = useState(emptyForm());

  useEffect(() => {
    if (open) setForm(initial ? { name: initial.name, openingBalance: initial.openingBalance || 0 } : emptyForm());
  }, [open, initial]);

  const valid = form.name.trim().length > 0;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onSubmit({ name: form.name.trim(), openingBalance: Number(form.openingBalance) || 0 });
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit Akun' : 'Tambah Akun Kas/Bank'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Nama Akun" required>
          <TextInput value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Contoh: Kas Tunai" autoFocus required />
        </FormField>
        <FormField label="Saldo Awal" hint="Saldo sebelum menggunakan aplikasi ini">
          <CurrencyInput value={form.openingBalance} onChange={v => setForm(f => ({ ...f, openingBalance: v }))} placeholder="0" />
        </FormField>
        <div className="flex gap-2 justify-end pt-2">
          <SecondaryButton onClick={onClose} type="button">Batal</SecondaryButton>
          <PrimaryButton type="submit" icon={Save} disabled={!valid}>Simpan</PrimaryButton>
        </div>
      </form>
    </Modal>
  );
}

/* ============================== PAGE: PENGATURAN APLIKASI ============================== */
function PengaturanPage({ data, onSaveSettings, onAddAccount, onUpdateAccount, onDeleteAccount, showToast }) {
  const [form, setForm] = useState({ mosqueName: data.settings.mosqueName, address: data.settings.address, phone: data.settings.phone, email: data.settings.email });
  const [saving, setSaving] = useState(false);
  const [accModal, setAccModal] = useState(false);
  const [editingAcc, setEditingAcc] = useState(null);
  const [confirmDeleteAcc, setConfirmDeleteAcc] = useState(null);

  useEffect(() => { setForm({ mosqueName: data.settings.mosqueName, address: data.settings.address, phone: data.settings.phone, email: data.settings.email }); }, [data.settings]);

  const handleSaveMosque = () => {
    setSaving(true);
    setTimeout(() => { onSaveSettings({ ...data.settings, ...form }); showToast('Pengaturan masjid berhasil disimpan!'); setSaving(false); }, 400);
  };

  const openAccEdit = (acc) => { setEditingAcc(acc); setAccModal(true); };
  const openAccAdd = () => { setEditingAcc(null); setAccModal(true); };
  const handleAccSubmit = (formData) => {
    if (editingAcc) onUpdateAccount({ ...editingAcc, ...formData });
    else onAddAccount({ id: genId('acc'), ...formData });
    setAccModal(false);
    showToast(editingAcc ? 'Akun berhasil diperbarui!' : 'Akun berhasil ditambahkan!');
  };

  return (
    <div>
      <PageHeader title="Pengaturan Aplikasi" subtitle="Profil masjid dan kelola akun kas/rekening" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2" style={{ color: C.ink }}><Building2 size={16} /> Profil Masjid</h3>
          <div className="space-y-4">
            <FormField label="Nama Masjid" required>
              <TextInput value={form.mosqueName} onChange={e => setForm(f => ({ ...f, mosqueName: e.target.value }))} />
            </FormField>
            <FormField label="Alamat">
              <TextInput value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Alamat lengkap masjid" />
            </FormField>
            <FormField label="No. Telepon">
              <TextInput value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="08xx-xxxx-xxxx" />
            </FormField>
            <FormField label="Email">
              <TextInput type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@masjid.com" />
            </FormField>
            <div className="flex justify-end pt-1">
              <PrimaryButton icon={Save} onClick={handleSaveMosque} disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan'}</PrimaryButton>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2" style={{ color: C.ink }}><CreditCard size={16} /> Akun Kas / Rekening</h3>
            <PrimaryButton icon={Plus} onClick={openAccAdd}>Tambah</PrimaryButton>
          </div>
          {data.accounts.length === 0 ? (
            <EmptyState icon={Wallet} title="Belum Ada Akun" description="Tambahkan akun kas atau rekening bank masjid." actionLabel="Tambah Akun" onAction={openAccAdd} />
          ) : (
            <div className="space-y-3">
              {data.accounts.map(acc => (
                <div key={acc.id} className="flex items-center justify-between p-3.5 rounded-xl border" style={{ borderColor: C.border }}>
                  <div className="flex items-center gap-3">
                    <IconCircle icon={Wallet2} color={C.balance} bg={C.balanceSoft} size={38} iconSize={16} />
                    <div>
                      <p className="font-medium text-sm" style={{ color: C.ink }}>{acc.name}</p>
                      <p className="text-xs" style={{ color: C.sub }}>Saldo awal: {formatCurrency(acc.openingBalance || 0)}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openAccEdit(acc)} className="p-1.5 rounded-lg hover:bg-gray-100"><Pencil size={14} style={{ color: C.sub }} /></button>
                    <button onClick={() => setConfirmDeleteAcc(acc)} className="p-1.5 rounded-lg hover:bg-gray-100"><Trash2 size={14} style={{ color: C.expense }} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <AccountFormModal open={accModal} onClose={() => setAccModal(false)} onSubmit={handleAccSubmit} initial={editingAcc} />
      <ConfirmDialog open={!!confirmDeleteAcc} onClose={() => setConfirmDeleteAcc(null)}
        onConfirm={() => { onDeleteAccount(confirmDeleteAcc); setConfirmDeleteAcc(null); showToast('Akun dihapus.'); }}
        title="Hapus Akun?" message={confirmDeleteAcc ? `Akun "${confirmDeleteAcc.name}" akan dihapus. Transaksi yang terkait tidak ikut terhapus.` : ''} />
    </div>
  );
}

/* ============================== PAGE: BACKUP & EXPORT ============================== */
function BackupExportPage({ data, onResetData, showToast }) {
  const [confirmReset, setConfirmReset] = useState(false);

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `backup-keuangan-masjid-${todayISO()}.json`; a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh!');
  };

  const exportCSV = () => {
    const allCats = data.incomeCategories.concat(data.expenseCategories);
    const rows = [['Tanggal', 'Tipe', 'Kategori', 'Deskripsi', 'Nominal', 'Akun']];
    const sorted = [...data.transactions].sort((a, b) => a.date.localeCompare(b.date));
    sorted.forEach(t => {
      const cat = allCats.find(c => c.id === t.categoryId);
      const acc = data.accounts.find(a => a.id === t.accountId);
      rows.push([formatDateID(t.date), t.type === 'income' ? 'Pemasukan' : 'Pengeluaran', cat ? cat.name : 'Lainnya', t.description, t.amount, acc ? acc.name : '-']);
    });
    data.transfers.forEach(tr => {
      const from = data.accounts.find(a => a.id === tr.fromAccountId);
      const to = data.accounts.find(a => a.id === tr.toAccountId);
      rows.push([formatDateID(tr.date), 'Transfer', 'Transfer', tr.description || '', tr.amount, `${from ? from.name : '-'} -> ${to ? to.name : '-'}`]);
    });
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `transaksi-masjid-${todayISO()}.csv`; a.click();
    URL.revokeObjectURL(url);
    showToast('Export CSV berhasil diunduh!');
  };

  const txCount = data.transactions.length;
  const trCount = data.transfers.length;

  return (
    <div>
      <PageHeader title="Backup & Export" subtitle="Ekspor dan kelola data keuangan masjid" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Card className="p-5">
          <IconCircle icon={FileDown} color={C.income} bg={C.incomeSoft} size={42} iconSize={19} />
          <h3 className="font-semibold mt-3" style={{ color: C.ink }}>Export CSV</h3>
          <p className="text-sm mt-1 mb-4" style={{ color: C.sub }}>Unduh seluruh transaksi dalam format CSV. Bisa dibuka di Excel atau Google Sheets.</p>
          <SecondaryButton icon={Download} onClick={exportCSV} className="w-full">Unduh CSV</SecondaryButton>
        </Card>
        <Card className="p-5">
          <IconCircle icon={DatabaseBackup} color={C.balance} bg={C.balanceSoft} size={42} iconSize={19} />
          <h3 className="font-semibold mt-3" style={{ color: C.ink }}>Backup JSON</h3>
          <p className="text-sm mt-1 mb-4" style={{ color: C.sub }}>Simpan backup lengkap semua data (transaksi, kategori, pengaturan) dalam format JSON.</p>
          <SecondaryButton icon={DatabaseBackup} onClick={exportJSON} className="w-full">Unduh Backup</SecondaryButton>
        </Card>
        <Card className="p-5">
          <IconCircle icon={Trash} color={C.expense} bg={C.expenseSoft} size={42} iconSize={19} />
          <h3 className="font-semibold mt-3" style={{ color: C.ink }}>Reset Data</h3>
          <p className="text-sm mt-1 mb-4" style={{ color: C.sub }}>Hapus semua transaksi dan kembalikan ke data awal. Tindakan ini tidak dapat dibatalkan.</p>
          <SecondaryButton icon={RotateCcw} onClick={() => setConfirmReset(true)} className="w-full" danger>Reset Semua Data</SecondaryButton>
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="font-semibold mb-4" style={{ color: C.ink }}>Ringkasan Data Tersimpan</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Transaksi', value: txCount, icon: Receipt, color: C.primary, bg: C.primarySoft },
            { label: 'Total Transfer', value: trCount, icon: ArrowLeftRight, color: C.balance, bg: C.balanceSoft },
            { label: 'Kategori Pemasukan', value: data.incomeCategories.length, icon: FolderInput, color: C.income, bg: C.incomeSoft },
            { label: 'Kategori Pengeluaran', value: data.expenseCategories.length, icon: FolderOutput, color: C.expense, bg: C.expenseSoft },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 p-4 rounded-xl text-center" style={{ backgroundColor: item.bg }}>
              <IconCircle icon={item.icon} color={item.color} bg="#fff" size={38} iconSize={16} />
              <p className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</p>
              <p className="text-xs" style={{ color: C.sub }}>{item.label}</p>
            </div>
          ))}
        </div>
      </Card>

      <ConfirmDialog open={confirmReset} onClose={() => setConfirmReset(false)}
        onConfirm={() => { onResetData(); setConfirmReset(false); showToast('Data berhasil direset ke kondisi awal.'); }}
        title="Reset Semua Data?"
        message="Semua transaksi akan dihapus dan dikembalikan ke data contoh. Tindakan ini tidak dapat dibatalkan. Pastikan sudah melakukan backup terlebih dahulu." />
    </div>
  );
}

/* ============================== PAGE: LOGS AKTIVITAS ============================== */
const LOG_ICON = { create: CheckCircle2, update: Pencil, delete: Trash2, transfer: ArrowLeftRight, system: Info };
const LOG_COLOR = { create: C.income, update: C.gold, delete: C.expense, transfer: C.balance, system: C.sub };

function LogsPage({ data }) {
  const PAGE_SIZE = 15;
  const [page, setPage] = useState(1);
  const sorted = useMemo(() => [...data.activityLogs].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)), [data.activityLogs]);
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const pageItems = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <PageHeader title="Logs Aktivitas" subtitle="Riwayat seluruh perubahan data pada aplikasi" />
      <Card>
        {pageItems.length === 0 ? (
          <EmptyState icon={ScrollText} title="Belum Ada Log" description="Log aktivitas akan muncul setelah ada perubahan data." />
        ) : (
          <>
            <div className="divide-y" style={{ '--tw-divide-color': C.border }}>
              {pageItems.map(log => {
                const Icon = LOG_ICON[log.action] || Info;
                const color = LOG_COLOR[log.action] || C.sub;
                return (
                  <div key={log.id} className="flex items-start gap-3 px-5 py-3.5">
                    <IconCircle icon={Icon} color={color} bg={`${color}15`} size={34} iconSize={15} />
                    <div className="min-w-0">
                      <p className="text-sm" style={{ color: C.ink }}>{log.message}</p>
                      <p className="text-xs mt-0.5" style={{ color: C.sub }}>{timeAgoID(log.timestamp)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="px-5 pb-4"><Pagination page={page} totalPages={totalPages} onChange={setPage} /></div>
          </>
        )}
      </Card>
    </div>
  );
}

/* ============================== SIDEBAR ============================== */
function Sidebar({ activePage, onNavigate, mosqueName, collapsed, onToggle }) {
  return (
    <aside className="h-full flex flex-col" style={{ background: '#fff', borderRight: `1px solid ${C.border}` }}>
      <div className="flex items-center gap-3 px-4 py-4 border-b" style={{ borderColor: C.border, minHeight: 64 }}>
        <MosqueLogo size={36} />
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-sm font-bold leading-tight truncate" style={{ color: C.ink }}>Al-Muttaqin</p>
            <p className="text-[10px] truncate" style={{ color: C.sub }}>Sultan Adam</p>
          </div>
        )}
        <button onClick={onToggle} className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 flex-shrink-0">
          <Menu size={16} style={{ color: C.sub }} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {NAV_GROUPS.map(group => (
          <div key={group.id} className="mb-1">
            {!collapsed && group.label && (
              <p className="px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase" style={{ color: C.sub }}>{group.label}</p>
            )}
            {group.items.map(item => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button key={item.id} onClick={() => onNavigate(item.id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 transition text-left"
                  style={{
                    backgroundColor: active ? C.primarySoft : 'transparent',
                    color: active ? C.primary : C.sub,
                  }}
                  title={collapsed ? item.label : undefined}>
                  <Icon size={18} style={{ flexShrink: 0, color: active ? C.primary : C.sub }} />
                  {!collapsed && <span className="text-sm font-medium truncate">{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}

/* ============================== TOPBAR ============================== */
function Topbar({ pageMeta, mosqueName, adminName, adminRole, onMenuClick }) {
  return (
    <header className="flex items-center gap-3 px-4 sm:px-6 border-b bg-white" style={{ borderColor: C.border, height: 64 }}>
      <button onClick={onMenuClick} className="p-1.5 rounded-lg hover:bg-gray-100 lg:hidden">
        <Menu size={20} style={{ color: C.sub }} />
      </button>
      <div className="flex-1 min-w-0">
        <h2 className="text-base font-bold truncate hidden sm:block" style={{ color: C.ink }}>{pageMeta?.title}</h2>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button className="p-2 rounded-xl hover:bg-gray-100 relative" title="Notifikasi">
          <Bell size={18} style={{ color: C.sub }} />
        </button>
        <div className="flex items-center gap-2 pl-2 border-l" style={{ borderColor: C.border }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})` }}>
            {(adminName || 'B').charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold leading-tight" style={{ color: C.ink }}>{adminName || 'Bendahara'}</p>
            <p className="text-xs" style={{ color: C.sub }}>{adminRole || 'Admin'}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ============================== MOBILE NAV DRAWER ============================== */
function MobileDrawer({ open, onClose, activePage, onNavigate }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-xl">
        <Sidebar activePage={activePage} onNavigate={(id) => { onNavigate(id); onClose(); }} mosqueName="" collapsed={false} onToggle={onClose} />
      </div>
    </div>
  );
}

/* ============================== ROOT APP ============================== */
function useToast() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);
  const showToast = useCallback((message, type = 'success') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ message, type });
    timerRef.current = setTimeout(() => setToast(null), 3000);
  }, []);
  return { toast, showToast, closeToast: () => setToast(null) };
}

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { toast, showToast, closeToast } = useToast();

  /* ---- Initial load from Supabase ---- */
  useEffect(() => {
    loadAllData()
      .then(d => { setData(d); setLoading(false); })
      .catch(err => { console.error(err); setDbError(err.message); setLoading(false); });
  }, []);

  /* ---- Optimistic local update ---- */
  const updateLocal = useCallback((updater) => {
    setData(d => updater(d));
  }, []);

  /* ---- Log helper (fire & forget to Supabase) ---- */
  const pushLog = useCallback(async (action, message) => {
    const log = { id: genId('log'), action, message, timestamp: new Date().toISOString() };
    updateLocal(d => ({ ...d, activityLogs: [log, ...d.activityLogs].slice(0, 200) }));
    try { await sb.post('activity_logs', { id: log.id, action: log.action, message: log.message, timestamp: log.timestamp }); } catch {}
  }, [updateLocal]);

  /* ---- Transaction CRUD ---- */
  const handleAddTransaction = useCallback(async (tx) => {
    updateLocal(d => ({ ...d, transactions: [tx, ...d.transactions] }));
    showToast('Menyimpan...');
    try {
      await sb.post('transactions', toTx(tx));
      await pushLog('create', `Menambahkan ${tx.type === 'income' ? 'pemasukan' : 'pengeluaran'} "${tx.description}" sebesar ${formatCurrency(tx.amount)}`);
      showToast('Transaksi berhasil disimpan!');
    } catch (e) {
      updateLocal(d => ({ ...d, transactions: d.transactions.filter(t => t.id !== tx.id) }));
      showToast('Gagal menyimpan: ' + e.message, 'error');
    }
  }, [updateLocal, pushLog, showToast]);

  const handleUpdateTransaction = useCallback(async (tx) => {
    updateLocal(d => ({ ...d, transactions: d.transactions.map(t => t.id === tx.id ? tx : t) }));
    try {
      await sb.patch('transactions', tx.id, toTx(tx));
      await pushLog('update', `Memperbarui ${tx.type === 'income' ? 'pemasukan' : 'pengeluaran'} "${tx.description}"`);
      showToast('Transaksi berhasil diperbarui!');
    } catch (e) { showToast('Gagal memperbarui: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  const handleDeleteTransaction = useCallback(async (tx) => {
    updateLocal(d => ({ ...d, transactions: d.transactions.filter(t => t.id !== tx.id) }));
    try {
      await sb.del('transactions', tx.id);
      await pushLog('delete', `Menghapus ${tx.type === 'income' ? 'pemasukan' : 'pengeluaran'} "${tx.description}" sebesar ${formatCurrency(tx.amount)}`);
      showToast('Transaksi dihapus.');
    } catch (e) { showToast('Gagal menghapus: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  /* ---- Transfer CRUD ---- */
  const handleAddTransfer = useCallback(async (tr) => {
    updateLocal(d => ({ ...d, transfers: [tr, ...d.transfers] }));
    try {
      await sb.post('transfers', toTr(tr));
      const fromAcc = data?.accounts.find(a => a.id === tr.fromAccountId);
      const toAcc = data?.accounts.find(a => a.id === tr.toAccountId);
      await pushLog('transfer', `Mencatat transfer dari ${fromAcc?.name} ke ${toAcc?.name} sebesar ${formatCurrency(tr.amount)}`);
      showToast('Transfer berhasil dicatat!');
    } catch (e) {
      updateLocal(d => ({ ...d, transfers: d.transfers.filter(t => t.id !== tr.id) }));
      showToast('Gagal menyimpan: ' + e.message, 'error');
    }
  }, [updateLocal, pushLog, showToast, data]);

  const handleUpdateTransfer = useCallback(async (tr) => {
    updateLocal(d => ({ ...d, transfers: d.transfers.map(t => t.id === tr.id ? tr : t) }));
    try {
      await sb.patch('transfers', tr.id, toTr(tr));
      await pushLog('update', `Memperbarui transfer sebesar ${formatCurrency(tr.amount)}`);
      showToast('Transfer berhasil diperbarui!');
    } catch (e) { showToast('Gagal memperbarui: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  const handleDeleteTransfer = useCallback(async (tr) => {
    updateLocal(d => ({ ...d, transfers: d.transfers.filter(t => t.id !== tr.id) }));
    try {
      await sb.del('transfers', tr.id);
      await pushLog('delete', `Menghapus transfer sebesar ${formatCurrency(tr.amount)}`);
      showToast('Transfer dihapus.');
    } catch (e) { showToast('Gagal menghapus: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  /* ---- Category CRUD ---- */
  const handleAddCategory = useCallback(async (type, cat) => {
    const key = type === 'income' ? 'incomeCategories' : 'expenseCategories';
    const table = type === 'income' ? 'income_categories' : 'expense_categories';
    updateLocal(d => ({ ...d, [key]: [...d[key], cat] }));
    try {
      await sb.post(table, toCat(cat));
      await pushLog('create', `Menambahkan kategori ${type === 'income' ? 'pemasukan' : 'pengeluaran'} "${cat.name}"`);
      showToast('Kategori berhasil ditambahkan!');
    } catch (e) {
      updateLocal(d => ({ ...d, [key]: d[key].filter(c => c.id !== cat.id) }));
      showToast('Gagal menyimpan: ' + e.message, 'error');
    }
  }, [updateLocal, pushLog, showToast]);

  const handleUpdateCategory = useCallback(async (type, cat) => {
    const key = type === 'income' ? 'incomeCategories' : 'expenseCategories';
    const table = type === 'income' ? 'income_categories' : 'expense_categories';
    updateLocal(d => ({ ...d, [key]: d[key].map(c => c.id === cat.id ? cat : c) }));
    try {
      await sb.patch(table, cat.id, toCat(cat));
      await pushLog('update', `Memperbarui kategori "${cat.name}"`);
      showToast('Kategori berhasil diperbarui!');
    } catch (e) { showToast('Gagal memperbarui: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  const handleDeleteCategory = useCallback(async (type, cat) => {
    const key = type === 'income' ? 'incomeCategories' : 'expenseCategories';
    const table = type === 'income' ? 'income_categories' : 'expense_categories';
    updateLocal(d => ({ ...d, [key]: d[key].filter(c => c.id !== cat.id) }));
    try {
      await sb.del(table, cat.id);
      await pushLog('delete', `Menghapus kategori "${cat.name}"`);
      showToast('Kategori dihapus.');
    } catch (e) { showToast('Gagal menghapus: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  /* ---- Account CRUD ---- */
  const handleAddAccount = useCallback(async (acc) => {
    updateLocal(d => ({ ...d, accounts: [...d.accounts, acc] }));
    try {
      await sb.post('accounts', toAcc(acc));
      await pushLog('create', `Menambahkan akun "${acc.name}"`);
      showToast('Akun berhasil ditambahkan!');
    } catch (e) {
      updateLocal(d => ({ ...d, accounts: d.accounts.filter(a => a.id !== acc.id) }));
      showToast('Gagal menyimpan: ' + e.message, 'error');
    }
  }, [updateLocal, pushLog, showToast]);

  const handleUpdateAccount = useCallback(async (acc) => {
    updateLocal(d => ({ ...d, accounts: d.accounts.map(a => a.id === acc.id ? acc : a) }));
    try {
      await sb.patch('accounts', acc.id, toAcc(acc));
      await pushLog('update', `Memperbarui akun "${acc.name}"`);
      showToast('Akun berhasil diperbarui!');
    } catch (e) { showToast('Gagal memperbarui: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  const handleDeleteAccount = useCallback(async (acc) => {
    updateLocal(d => ({ ...d, accounts: d.accounts.filter(a => a.id !== acc.id) }));
    try {
      await sb.del('accounts', acc.id);
      await pushLog('delete', `Menghapus akun "${acc.name}"`);
      showToast('Akun dihapus.');
    } catch (e) { showToast('Gagal menghapus: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  /* ---- Settings ---- */
  const handleSaveSettings = useCallback(async (newSettings) => {
    updateLocal(d => ({ ...d, settings: newSettings }));
    try {
      await sb.upsert('settings', toSettings(newSettings));
      await pushLog('update', 'Memperbarui pengaturan aplikasi');
    } catch (e) { showToast('Gagal menyimpan pengaturan: ' + e.message, 'error'); }
  }, [updateLocal, pushLog, showToast]);

  /* ---- Reset ---- */
  const handleResetData = useCallback(async () => {
    const fresh = buildSeedData();
    setData(fresh);
    showToast('Data direset ke kondisi awal.');
  }, [showToast]);

  const computed = useMemo(() => data ? computeBase(data) : { catMap: {}, accMap: {}, balances: {}, totalBalance: 0 }, [data]);
  const goTo = useCallback((page) => { setActivePage(page); window.scrollTo(0, 0); }, []);

  /* ---- Loading & Error screens ---- */
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4" style={{ background: C.bg }}>
        <MosqueLogo size={56} />
        <div className="flex items-center gap-2" style={{ color: C.primary }}>
          <Loader2 size={20} className="animate-spin" />
          <span className="text-sm font-medium">Memuat data dari Supabase...</span>
        </div>
        <p className="text-xs" style={{ color: C.sub }}>Masjid Al-Muttaqin Sultan Adam</p>
      </div>
    );
  }

  if (dbError) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4 p-6 text-center" style={{ background: C.bg }}>
        <IconCircle icon={AlertTriangle} color={C.expense} bg={C.expenseSoft} size={56} iconSize={26} />
        <h2 className="font-bold text-lg" style={{ color: C.ink }}>Gagal Terhubung ke Database</h2>
        <p className="text-sm max-w-sm" style={{ color: C.sub }}>Pastikan SQL setup sudah dijalankan di Supabase dan koneksi internet aktif.</p>
        <code className="text-xs px-3 py-2 rounded-lg bg-white border text-red-600 max-w-sm break-all" style={{ borderColor: C.border }}>{dbError}</code>
        <button onClick={() => { setLoading(true); setDbError(null); loadAllData().then(d => { setData(d); setLoading(false); }).catch(e => { setDbError(e.message); setLoading(false); }); }}
          className="px-4 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})` }}>
          Coba Lagi
        </button>
      </div>
    );
  }

  const renderPage = () => {
    const sharedTxProps = { data, onAdd: handleAddTransaction, onUpdate: handleUpdateTransaction, onDelete: handleDeleteTransaction };
    switch (activePage) {
      case 'dashboard': return <DashboardPage data={data} computed={computed} goTo={goTo} greetingName={data.settings.adminName || 'Bendahara'} />;
      case 'pemasukan': return <TransactionListPage type="income" {...sharedTxProps} />;
      case 'pengeluaran': return <TransactionListPage type="expense" {...sharedTxProps} />;
      case 'transfer': return <TransferPage data={data} computed={computed} onAdd={handleAddTransfer} onUpdate={handleUpdateTransfer} onDelete={handleDeleteTransfer} />;
      case 'kategori-pemasukan': return <CategoryListPage type="income" data={data} onAdd={handleAddCategory} onUpdate={handleUpdateCategory} onDelete={handleDeleteCategory} />;
      case 'kategori-pengeluaran': return <CategoryListPage type="expense" data={data} onAdd={handleAddCategory} onUpdate={handleUpdateCategory} onDelete={handleDeleteCategory} />;
      case 'laporan-keuangan': return <LaporanKeuanganPage data={data} />;
      case 'arus-kas': return <ArusKasPage data={data} computed={computed} />;
      case 'grafik-insight': return <GrafikInsightPage data={data} />;
      case 'perbandingan': return <PerbandinganPage data={data} />;
      case 'insight-ai': return <InsightAIPage data={data} computed={computed} />;
      case 'prediksi': return <PrediksiPage data={data} computed={computed} />;
      case 'akun-profil': return <AkunProfilPage data={data} onSaveSettings={handleSaveSettings} showToast={showToast} />;
      case 'pengaturan-aplikasi': return <PengaturanPage data={data} onSaveSettings={handleSaveSettings} onAddAccount={handleAddAccount} onUpdateAccount={handleUpdateAccount} onDeleteAccount={handleDeleteAccount} showToast={showToast} />;
      case 'backup-export': return <BackupExportPage data={data} onResetData={handleResetData} showToast={showToast} />;
      case 'logs-aktivitas': return <LogsPage data={data} />;
      default: return <DashboardPage data={data} computed={computed} goTo={goTo} greetingName={data.settings.adminName || 'Bendahara'} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: C.bg, fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Desktop Sidebar */}
      <div className={`hidden lg:block flex-shrink-0 transition-all duration-200 ${sidebarCollapsed ? 'w-16' : 'w-60'}`}>
        <Sidebar activePage={activePage} onNavigate={goTo} mosqueName={data.settings.mosqueName} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(c => !c)} />
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer open={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} activePage={activePage} onNavigate={goTo} />

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar pageMeta={PAGE_TITLES[activePage]} mosqueName={data.settings.mosqueName} adminName={data.settings.adminName} adminRole={data.settings.adminRole} onMenuClick={() => setMobileDrawerOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {renderPage()}
        </main>
        <footer className="text-center py-3 border-t text-xs" style={{ color: C.sub, borderColor: C.border }}>
          © {new Date().getFullYear()} Masjid Al-Muttaqin Sultan Adam · Sistem Keuangan Masjid v1.0
        </footer>
      </div>

      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}
