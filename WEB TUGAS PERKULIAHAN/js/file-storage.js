/**
 * file-storage.js
 * Modul Penyimpanan Dokumen Berbasis Browser (IndexedDB API)
 * Digunakan untuk menyimpan file dokumen tugas dan materi (PDF, Word, PPT, ZIP, dll.)
 * secara lokal di harddisk laptop tanpa memerlukan server database eksternal.
 */

const FileStorage = {
  async saveFile(id, file) {
    if (!window.SupabaseStore || !window.SupabaseStore.isReady()) {
      throw new Error('Supabase belum dikonfigurasi. File belum diunggah.');
    }
    return window.SupabaseStore.uploadFile(id, file);
  },

  async getFile(id) {
    if (!window.SupabaseStore || !window.SupabaseStore.isReady()) {
      throw new Error('Supabase belum dikonfigurasi.');
    }
    const blob = await window.SupabaseStore.downloadFile(id);
    return { id, name: id, size: blob.size, type: blob.type, blob };
  },

  async deleteFile(id) {
    if (!id || !window.SupabaseStore || !window.SupabaseStore.isReady()) return false;
    try { return await window.SupabaseStore.deleteFile(id); }
    catch (error) { console.warn('Gagal menghapus file dari Supabase:', error); return false; }
  },

  async downloadFile(id, customName) {
    const record = await this.getFile(id);
    const url = URL.createObjectURL(record.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = customName || record.name || 'dokumen';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
};

// Helper format ukuran file yang mudah dibaca manusia
function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

// Helper ikon dokumen berdasarkan ekstensi
function getFileIcon(filename) {
  if (!filename) return '📄';
  const ext = filename.split('.').pop().toLowerCase();
  switch (ext) {
    case 'pdf':
      return '📕';
    case 'doc':
    case 'docx':
      return '📘';
    case 'xls':
    case 'xlsx':
    case 'csv':
      return '📗';
    case 'ppt':
    case 'pptx':
      return '📙';
    case 'zip':
    case 'rar':
    case '7z':
    case 'tar':
      return '📦';
    case 'png':
    case 'jpg':
    case 'jpeg':
    case 'gif':
      return '🖼️';
    case 'txt':
    case 'md':
      return '📝';
    default:
      return '📄';
  }
}
