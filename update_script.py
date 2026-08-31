import json, re

with open('compact_regencies.json', 'r', encoding='utf-8') as f:
    regs = json.load(f)
with open('major_districts.json', 'r', encoding='utf-8') as f:
    dists = json.load(f)

regs_js = 'const ALL_INDONESIA_REGENCIES = ' + json.dumps(regs) + ';\n'
dists_js = 'const PRELOADED_DISTRICTS = ' + json.dumps(dists) + ';\n'

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# New RegisterForm code
reg_form_code = """    // ================= FORM REGISTRASI PESERTA (SELURUH KOTA/KABUPATEN & KECAMATAN SE-INDONESIA) =================
    function RegisterForm({ onRegister, onNavigateLogin }) {
      const [name, setName] = useState('');
      const [phone, setPhone] = useState('');
      const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
      const [confirmPassword, setConfirmPassword] = useState('');

      // State Lokasi Se-Indonesia
      const [selectedProvince, setSelectedProvince] = useState('Jawa Barat');
      const [citySearch, setCitySearch] = useState('');
      const [selectedRegencyId, setSelectedRegencyId] = useState('3204'); // default: Kabupaten Bandung
      const [districtsList, setDistrictsList] = useState(PRELOADED_DISTRICTS['3204'] || []);
      const [selectedDistrict, setSelectedDistrict] = useState('Baleendah');
      const [loadingDistricts, setLoadingDistricts] = useState(false);
      const [isCustomDistrictMode, setIsCustomDistrictMode] = useState(false);
      const [customDistrictText, setCustomDistrictText] = useState('');

      const [platform, setPlatform] = useState('TikTok & Shopee');
      const [error, setError] = useState(null);

      // Daftar Seluruh Provinsi di Indonesia (34/38 Provinsi)
      const provincesList = useMemo(() => {
        const set = new Set(ALL_INDONESIA_REGENCIES.map(r => r.p));
        return ['Semua Provinsi', ...Array.from(set).sort()];
      }, []);

      // Daftar 514 Kota / Kabupaten Terfilter
      const filteredRegencies = useMemo(() => {
        return ALL_INDONESIA_REGENCIES.filter(r => {
          if (selectedProvince !== 'Semua Provinsi' && r.p !== selectedProvince) return false;
          if (citySearch && !r.n.toLowerCase().includes(citySearch.toLowerCase())) return false;
          return true;
        });
      }, [selectedProvince, citySearch]);

      const currentRegency = useMemo(() => {
        return ALL_INDONESIA_REGENCIES.find(r => r.id === selectedRegencyId) || ALL_INDONESIA_REGENCIES[0];
      }, [selectedRegencyId]);

      // Otomatis Muat Seluruh Kecamatan saat Kota/Kabupaten Dipilih
      useEffect(() => {
        let isMounted = true;
        async function loadDistricts() {
          setLoadingDistricts(true);
          setIsCustomDistrictMode(false);

          // 1. Cek Dataset Preloaded
          if (PRELOADED_DISTRICTS[selectedRegencyId]) {
            const list = PRELOADED_DISTRICTS[selectedRegencyId];
            if (isMounted) {
              setDistrictsList(list);
              setSelectedDistrict(list[0] || 'Kecamatan');
              setLoadingDistricts(false);
            }
            return;
          }

          // 2. Cek Cache LocalStorage
          const cacheKey = 'districts_cache_' + selectedRegencyId;
          const cached = localStorage.getItem(cacheKey);
          if (cached) {
            try {
              const parsed = JSON.parse(cached);
              if (isMounted) {
                setDistrictsList(parsed);
                setSelectedDistrict(parsed[0] || 'Kecamatan');
                setLoadingDistricts(false);
              }
              return;
            } catch(e) {}
          }

          // 3. Fetch Real-time dari API Wilayah Indonesia
          try {
            const res = await fetch('https://www.emsifa.com/api-wilayah-indonesia/api/districts/' + selectedRegencyId + '.json');
            if (!res.ok) throw new Error('Network error');
            const data = await res.json();
            const formatted = data.map(d => d.name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' '));
            localStorage.setItem(cacheKey, JSON.stringify(formatted));
            if (isMounted) {
              setDistrictsList(formatted);
              setSelectedDistrict(formatted[0] || 'Kecamatan');
              setLoadingDistricts(false);
            }
          } catch (err) {
            console.warn('API error, fallback to manual input', err);
            if (isMounted) {
              setDistrictsList([]);
              setIsCustomDistrictMode(true);
              setLoadingDistricts(false);
            }
          }
        }

        if (selectedRegencyId) {
          loadDistricts();
        }

        return () => { isMounted = false; };
      }, [selectedRegencyId]);

      const handleSubmit = (e) => {
        e.preventDefault();
        setError(null);
        if (password !== confirmPassword) { setError('Konfirmasi password tidak cocok.'); return; }
        if (password.length < 6) { setError('Password minimal 6 karakter.'); return; }

        const finalDistrict = isCustomDistrictMode ? customDistrictText.trim() : selectedDistrict;
        if (!finalDistrict) { setError('Mohon pilih atau masukkan nama kecamatan lokasi Anda.'); return; }

        const locId = 'loc_' + finalDistrict.toLowerCase().replace(/[^a-z0-9]/g, '');

        const res = onRegister({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          password,
          city: currentRegency.n,
          district: finalDistrict,
          province: currentRegency.p,
          locationId: locId,
          platform
        });
        if (!res.success) setError(res.message);
      };

      return (
        <div className="min-h-[85vh] flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full p-8 rounded-3xl shadow-xl border border-slate-200 space-y-6 animate-fadeIn">
            <div className="text-center space-y-1">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center font-bold text-lg mx-auto">📝</div>
              <h2 className="text-2xl font-black text-slate-900">Daftar Akun Peserta Baru</h2>
              <p className="text-xs text-slate-500">Mulai perjalanan affiliate terstruktur bersama mentor wilayah kecamatan Anda</p>
            </div>

            {error && <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl text-xs font-semibold">⚠️ {error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full p-2.5 bg-slate-50 border rounded-xl font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">No. WhatsApp</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08123456789"
                    className="w-full p-2.5 bg-slate-50 border rounded-xl font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email (Opsional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@anda.com"
                    className="w-full p-2.5 bg-slate-50 border rounded-xl font-medium"
                  />
                </div>
              </div>

              {/* LOKASI DOMISILI SE-INDONESIA */}
              <div className="p-4 bg-gradient-to-br from-emerald-50/80 to-teal-50/80 border border-emerald-200 rounded-2xl space-y-3 shadow-sm">
                <div className="flex justify-between items-center border-b border-emerald-200/60 pb-2">
                  <div>
                    <span className="font-extrabold text-emerald-950 text-xs flex items-center gap-1.5">
                      <span>📍</span> Lokasi Domisili (Seluruh Indonesia)
                    </span>
                    <span className="text-[10px] text-emerald-700 font-medium block">Pilih Kota/Kabupaten & Kecamatan resmi Anda</span>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-200 text-emerald-900 text-[10px] font-extrabold rounded-md">
                    514 Kota & Kab
                  </span>
                </div>

                {/* 1. Filter Provinsi */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1 text-[11px]">1. Pilih Provinsi</label>
                  <select
                    value={selectedProvince}
                    onChange={(e) => {
                      const newProv = e.target.value;
                      setSelectedProvince(newProv);
                      const match = ALL_INDONESIA_REGENCIES.find(r => newProv === 'Semua Provinsi' || r.p === newProv);
                      if (match) setSelectedRegencyId(match.id);
                    }}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-bold text-slate-800 text-xs shadow-sm"
                  >
                    {provincesList.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>

                {/* 2. Pilih Kota / Kabupaten */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-slate-700 text-[11px]">2. Pilih Kota / Kabupaten</label>
                    <span className="text-[10px] text-slate-400 font-semibold">{filteredRegencies.length} Kota/Kab</span>
                  </div>
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={citySearch}
                      onChange={(e) => setCitySearch(e.target.value)}
                      placeholder="🔍 Cari nama kota (misal: Bandung, Surabaya, Sleman, Medan, Makassar)..."
                      className="w-full p-2 bg-white/90 border border-slate-300 rounded-xl text-[11px] font-medium"
                    />
                    <select
                      value={selectedRegencyId}
                      onChange={(e) => setSelectedRegencyId(e.target.value)}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 text-xs shadow-sm"
                      required
                    >
                      {filteredRegencies.map(r => (
                        <option key={r.id} value={r.id}>
                          {r.n} ({r.p})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 3. Pilih Kecamatan (Otomatis Muncul Berdasarkan Kota/Kab Terpilih) */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-slate-700 text-[11px]">
                      3. Pilih Kecamatan di {currentRegency.n}
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsCustomDistrictMode(!isCustomDistrictMode)}
                      className="text-emerald-800 text-[10px] font-bold hover:underline"
                    >
                      {isCustomDistrictMode ? '📋 Pilih dari List' : '+ Ketik Manual'}
                    </button>
                  </div>

                  {loadingDistricts ? (
                    <div className="p-3 bg-white border border-slate-200 rounded-xl text-center text-xs text-slate-500 font-semibold flex items-center justify-center gap-2">
                      <div className="w-3.5 h-3.5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                      <span>Memuat seluruh kecamatan di {currentRegency.n}...</span>
                    </div>
                  ) : !isCustomDistrictMode ? (
                    districtsList.length > 0 ? (
                      <select
                        value={selectedDistrict}
                        onChange={(e) => setSelectedDistrict(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 text-xs shadow-sm"
                        required
                      >
                        {districtsList.map(d => <option key={d} value={d}>Kec. {d}</option>)}
                      </select>
                    ) : (
                      <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs">
                        Kecamatan sedang dimuat atau masukkan secara manual di bawah.
                      </div>
                    )
                  ) : (
                    <input
                      type="text"
                      value={customDistrictText}
                      onChange={(e) => setCustomDistrictText(e.target.value)}
                      placeholder={`Ketik nama kecamatan di ${currentRegency.n}...`}
                      className="w-full p-2.5 bg-white border border-emerald-400 rounded-xl font-bold text-slate-900 text-xs"
                      required
                    />
                  )}
                </div>

                <div className="p-2.5 bg-emerald-100/60 rounded-xl text-[11px] text-emerald-950 font-medium flex items-center gap-1.5">
                  <span>ℹ️</span>
                  <span>
                    Lokasi terpilih: <strong>Kec. {isCustomDistrictMode ? customDistrictText || '...' : selectedDistrict}, {currentRegency.n} ({currentRegency.p})</strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 6 karakter"
                    className="w-full p-2.5 bg-slate-50 border rounded-xl font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Konfirmasi Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi password"
                    className="w-full p-2.5 bg-slate-50 border rounded-xl font-medium"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all mt-2"
              >
                Daftar Akun Peserta 🎉
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100 text-center text-xs">
              <span className="text-slate-500">Sudah punya akun? </span>
              <button onClick={onNavigateLogin} className="text-emerald-600 font-extrabold hover:underline">
                Masuk di Sini
              </button>
            </div>
          </div>
        </div>
      );
    }"""

# Replace RegisterForm in html
pattern = r'    // ================= FORM REGISTRASI PESERTA.*?(?=    function ForgotPasswordForm)'
new_html = re.sub(pattern, reg_form_code + '\n\n', html, flags=re.DOTALL)

# Add ALL_INDONESIA_REGENCIES and PRELOADED_DISTRICTS
if 'const ALL_INDONESIA_REGENCIES =' not in new_html:
    marker = '    // ================= SEED DATA: MASTER LOKASI'
    new_html = new_html.replace(marker, regs_js + '\n    ' + dists_js + '\n    ' + marker)

# In App component, update RegisterForm call if needed:
new_html = new_html.replace(
    "<RegisterForm onRegister={handleRegisterParticipant} onNavigateLogin={() => setAuthView('login')} locations={locations} />",
    "<RegisterForm onRegister={handleRegisterParticipant} onNavigateLogin={() => setAuthView('login')} />"
)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_html)

print('SUCCESS: Updated index.html with all 514 Indonesian regencies & dynamic kecamatan!')
