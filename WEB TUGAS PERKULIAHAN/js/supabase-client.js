/* Supabase client + data/file persistence for Portal Tugas Perkuliahan */
(() => {
  const cfg = window.SUPABASE_CONFIG || {};
  const configured = cfg.url && cfg.publishableKey &&
    !cfg.url.includes('PASTE_') && !cfg.publishableKey.includes('PASTE_');

  if (!window.supabase || !configured) {
    console.warn('Supabase belum dikonfigurasi. Isi js/supabase-config.js terlebih dahulu.');
    window.SupabaseStore = {
      isReady: () => false,
      loadCourses: async () => null,
      saveCourses: async () => { throw new Error('Supabase belum dikonfigurasi.'); },
      uploadFile: async () => { throw new Error('Supabase belum dikonfigurasi.'); },
      downloadFile: async () => { throw new Error('Supabase belum dikonfigurasi.'); },
      deleteFile: async () => false
    };
    return;
  }

  const client = window.supabase.createClient(cfg.url, cfg.publishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  window.supabaseClient = client;

  const currentUserId = async () => {
    const { data, error } = await client.auth.getUser();
    if (error) throw error;
    if (!data.user) throw new Error('Sesi login tidak ditemukan.');
    return data.user.id;
  };

  window.SupabaseStore = {
    isReady: () => true,
    client,

    async loadCourses() {
      const userId = await currentUserId();
      const { data, error } = await client
        .from('portal_data')
        .select('courses')
        .eq('user_id', userId)
        .maybeSingle();
      if (error) throw error;
      return data ? data.courses : null;
    },

    async saveCourses(courses) {
      const userId = await currentUserId();
      const { error } = await client.from('portal_data').upsert({
        user_id: userId,
        courses,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
      if (error) throw error;
      return true;
    },

    async uploadFile(id, file) {
      const userId = await currentUserId();
      const path = `${userId}/${id}`;
      const { error } = await client.storage.from('portal-documents').upload(path, file, {
        upsert: true,
        contentType: file.type || 'application/octet-stream'
      });
      if (error) throw error;
      return { id, path, name: file.name, size: file.size, type: file.type || 'application/octet-stream' };
    },

    async downloadFile(idOrPath) {
      const userId = await currentUserId();
      const path = String(idOrPath).includes('/') ? idOrPath : `${userId}/${idOrPath}`;
      const { data, error } = await client.storage.from('portal-documents').download(path);
      if (error) throw error;
      return data;
    },

    async deleteFile(idOrPath) {
      const userId = await currentUserId();
      const path = String(idOrPath).includes('/') ? idOrPath : `${userId}/${idOrPath}`;
      const { error } = await client.storage.from('portal-documents').remove([path]);
      if (error) throw error;
      return true;
    }
  };
})();
