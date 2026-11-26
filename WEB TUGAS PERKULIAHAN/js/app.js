/**
 * app.js
 * Logika interaksi dan manajemen state untuk Portal Tugas Perkuliahan
 * Salwa Della Amalia - Teknik Informatika
 */

document.addEventListener('DOMContentLoaded', () => {
  // State Aplikasi
  let courses = loadData();
  let currentCourseId = null;
  let activeDayFilter = 'all';
  let searchQuery = '';
  let pendingDeleteAction = null;
  let activePortalNavMode = 'all'; // 'all' | 'pending' | 'today'
  let portalScheduleDay = 'Senin';

  // Authentication & Session
  const AUTH_SESSION_KEY = 'portal_academic_session';
  const DEFAULT_STUDENT = {
    nim: '240511150',
    name: 'Salwa Della Amalia',
    role: 'S1 Teknik Informatika • NIM: 240511150',
    avatar: 'SA',
  };
  let currentStudent = null;

  // DOM Elements - Auth & Header
  const viewLogin = document.getElementById('view-login');
  const appSubHeader = document.getElementById('app-sub-header');
  const headerUserBadge = document.getElementById('header-user-badge');
  const headerUserAvatar = document.getElementById('header-user-avatar');
  const headerUserName = document.getElementById('header-user-name');
  const headerUserRole = document.getElementById('header-user-role');
  const headerGuestBadge = document.getElementById('header-guest-badge');
  const btnLogout = document.getElementById('btn-logout');

  // DOM Elements - Login Form
  const formStudentLogin = document.getElementById('form-student-login');
  const inputLoginNim = document.getElementById('input-login-nim');
  const inputLoginPassword = document.getElementById('input-login-password');
  const btnTogglePassword = document.getElementById('btn-toggle-password');
  const checkRememberMe = document.getElementById('check-remember-me');
  const loginErrorMsg = document.getElementById('login-error-msg');
  const loginErrorText = document.getElementById('login-error-text');
  const btnForgotPassword = document.getElementById('btn-forgot-password');

  // DOM Elements - Navigation & Views
  const viewDashboard = document.getElementById('view-dashboard');
  const viewCourseDetail = document.getElementById('view-course-detail');
  const coursesGrid = document.getElementById('courses-grid');
  const brandHomeBtn = document.getElementById('brand-home-btn');
  const btnBackDashboard = document.getElementById('btn-back-dashboard');
  const btnResetDemo = document.getElementById('btn-reset-demo');

  // DOM Elements - Search & Filters
  const inputSearchMK = document.getElementById('input-search-mk');
  const dayFiltersContainer = document.getElementById('day-filters');

  // DOM Elements - Stats
  const statTotalMK = document.getElementById('stat-total-mk');
  const statTotalPertemuan = document.getElementById('stat-total-pertemuan');
  const statPendingTasks = document.getElementById('stat-pending-tasks');

  // DOM Elements - Sidebar Mahasiswa & Hero Banner
  const sidebarUserAvatar = document.getElementById('sidebar-user-avatar');
  const sidebarUserName = document.getElementById('sidebar-user-name');
  const sidebarUserNim = document.getElementById('sidebar-user-nim');
  const heroUserName = document.getElementById('hero-user-name');
  const heroStatCourses = document.getElementById('hero-stat-courses');
  const heroStatMeetings = document.getElementById('hero-stat-meetings');
  const heroStatTasks = document.getElementById('hero-stat-tasks');
  const sideBadgeTotalMK = document.getElementById('side-badge-total-mk');
  const sideBadgePendingTasks = document.getElementById('side-badge-pending-tasks');
  const sideBadgeToday = document.getElementById('side-badge-today');
  const sidebarUpcomingTasksList = document.getElementById('sidebar-upcoming-tasks-list');
  const sidebarScheduleTabs = document.getElementById('sidebar-schedule-tabs');
  const sidebarScheduleList = document.getElementById('sidebar-schedule-list');
  const btnSideGuide = document.getElementById('btn-side-guide');
  const btnSideReset = document.getElementById('btn-side-reset');
  const sideNavAll = document.getElementById('side-nav-all');
  const sideNavPending = document.getElementById('side-nav-pending');
  const sideNavToday = document.getElementById('side-nav-today');
  const sideNavCalendar = document.getElementById('side-nav-calendar');

  // State Filter Khusus Sidebar
  let filterOnlyPending = false;
  let selectedScheduleDay = 'Senin';

  // State Interaktif Tambahan
  let favCourses = JSON.parse(localStorage.getItem('portal_fav_courses') || '[]');
  let soundEnabled = localStorage.getItem('portal_sound_enabled') !== 'false';
  let currentTheme = localStorage.getItem('portal_theme_nuance') || 'ruby-royale';
  let pomodoroInterval = null;
  let pomodoroSeconds = 25 * 60;
  let pomodoroTotal = 25 * 60;
  let pomodoroIsRunning = false;
  let pomodoroMode = 'focus';

  // DOM Elements - Course Detail View
  const breadcrumbCurrentMK = document.getElementById('breadcrumb-current-mk');
  const detailCode = document.getElementById('detail-code');
  const detailDayTime = document.getElementById('detail-day-time');
  const detailRoom = document.getElementById('detail-room');
  const detailFaculty = document.getElementById('detail-faculty');
  const detailCourseName = document.getElementById('detail-course-name');
  const badgeMeetingCount = document.getElementById('badge-meeting-count');
  const meetingsContainer = document.getElementById('meetings-container');
  const btnOpenAddMeeting = document.getElementById('btn-open-add-meeting');

  // DOM Elements - Modals & Forms
  const modalAddMeeting = document.getElementById('modal-add-meeting');
  const formAddMeeting = document.getElementById('form-add-meeting');
  const editMeetingId = document.getElementById('edit-meeting-id');
  const modalMeetingTitle = document.getElementById('modal-meeting-title');
  const btnSubmitMeeting = document.getElementById('btn-submit-meeting');
  const inputMeetingNumber = document.getElementById('input-meeting-number');
  const inputMeetingTitle = document.getElementById('input-meeting-title');
  const inputMeetingDate = document.getElementById('input-meeting-date');

  const modalAddMaterial = document.getElementById('modal-add-material');
  const formAddMaterial = document.getElementById('form-add-material');
  const targetMeetingIdMaterial = document.getElementById('target-meeting-id-material');
  const editItemIdMaterial = document.getElementById('edit-item-id-material');
  const modalMaterialTitle = document.getElementById('modal-material-title');
  const btnSubmitMaterial = document.getElementById('btn-submit-material');
  const inputMaterialTitle = document.getElementById('input-material-title');
  const inputMaterialNote = document.getElementById('input-material-note');
  const inputMaterialLink = document.getElementById('input-material-link');

  const modalAddTaskIndiv = document.getElementById('modal-add-task-indiv');
  const formAddTaskIndiv = document.getElementById('form-add-task-indiv');
  const targetMeetingIdTaskIndiv = document.getElementById('target-meeting-id-task-indiv');
  const editItemIdTaskIndiv = document.getElementById('edit-item-id-task-indiv');
  const modalTaskIndivTitle = document.getElementById('modal-task-indiv-title');
  const btnSubmitTaskIndiv = document.getElementById('btn-submit-task-indiv');
  const inputTaskIndivTitle = document.getElementById('input-task-indiv-title');
  const inputTaskIndivDesc = document.getElementById('input-task-indiv-desc');
  const inputTaskIndivDeadline = document.getElementById('input-task-indiv-deadline');

  const modalAddTaskGroup = document.getElementById('modal-add-task-group');
  const formAddTaskGroup = document.getElementById('form-add-task-group');
  const targetMeetingIdTaskGroup = document.getElementById('target-meeting-id-task-group');
  const editItemIdTaskGroup = document.getElementById('edit-item-id-task-group');
  const modalTaskGroupTitle = document.getElementById('modal-task-group-title');
  const btnSubmitTaskGroup = document.getElementById('btn-submit-task-group');
  const inputTaskGroupTitle = document.getElementById('input-task-group-title');
  const inputTaskGroupDesc = document.getElementById('input-task-group-desc');
  const inputTaskGroupDeadline = document.getElementById('input-task-group-deadline');

  const modalConfirmDelete = document.getElementById('modal-confirm-delete');
  const deleteConfirmMessage = document.getElementById('delete-confirm-message');
  const btnExecuteDelete = document.getElementById('btn-execute-delete');
  const toastContainer = document.getElementById('toast-container');

  // DOM Elements - Notification Center & Alert Banner
  const notifWrapper = document.getElementById('notif-wrapper');
  const btnNotifBell = document.getElementById('btn-notif-bell');
  const notifBadgeCounter = document.getElementById('notif-badge-counter');
  const notifDropdown = document.getElementById('notif-dropdown');
  const notifBackdrop = document.getElementById('notif-backdrop');
  const btnCloseNotif = document.getElementById('btn-close-notif');
  const btnCloseNotifFooter = document.getElementById('btn-close-notif-footer');
  const notifHeaderSummary = document.getElementById('notif-header-summary');
  const notifFilterTabs = document.getElementById('notif-filter-tabs');
  const notifListBody = document.getElementById('notif-list-body');
  const btnEnableBrowserNotif = document.getElementById('btn-enable-browser-notif');
  const labelBrowserNotif = document.getElementById('label-browser-notif');

  function openNotifDropdown() {
    if (!notifDropdown) return;
    renderNotificationCenter();
    notifDropdown.classList.remove('hidden');
    notifDropdown.style.display = 'flex';
    if (notifBackdrop) {
      notifBackdrop.classList.remove('hidden');
      notifBackdrop.style.display = 'block';
    }
  }

  function closeNotifDropdown() {
    if (!notifDropdown) return;
    notifDropdown.classList.add('hidden');
    notifDropdown.style.display = 'none';
    if (notifBackdrop) {
      notifBackdrop.classList.add('hidden');
      notifBackdrop.style.display = 'none';
    }
  }

  function toggleNotifDropdown() {
    if (!notifDropdown) return;
    const isCurrentlyHidden = notifDropdown.classList.contains('hidden') ||
      notifDropdown.style.display === 'none' ||
      window.getComputedStyle(notifDropdown).display === 'none';
    if (isCurrentlyHidden) {
      openNotifDropdown();
    } else {
      closeNotifDropdown();
    }
  }

  // Expose to window for inline onclick handlers & console accessibility
  window.openNotifDropdown = openNotifDropdown;
  window.closeNotifDropdown = closeNotifDropdown;
  window.toggleNotifDropdown = toggleNotifDropdown;

  const dashboardDeadlineAlert = document.getElementById('dashboard-deadline-alert');
  const alertBannerIcon = document.getElementById('alert-banner-icon');
  const alertBannerTitle = document.getElementById('alert-banner-title');
  const alertBannerDesc = document.getElementById('alert-banner-desc');
  const btnBannerViewAgenda = document.getElementById('btn-banner-view-agenda');
  const btnBannerDismiss = document.getElementById('btn-banner-dismiss');

  // DOM Elements - Agenda Widget Updates & Filters
  const sidebarUrgentTag = document.getElementById('sidebar-urgent-tag');
  const sidebarAgendaTabs = document.getElementById('sidebar-agenda-tabs');
  let activeAgendaTab = 'all'; // 'all', 'approaching', 'overdue', 'completed'
  let activeNotifTab = 'all';   // 'all', 'overdue', 'approaching'
  let deadlineBannerDismissed = false;
  let hasCheckedDeadlinesToast = false;

  // DOM Elements - Submission Modal (Modal 6)
  const modalSubmitTask = document.getElementById('modal-submit-task');
  const formSubmitTask = document.getElementById('form-submit-task');
  const submitTaskCourseId = document.getElementById('submit-task-course-id');
  const submitTaskMeetingId = document.getElementById('submit-task-meeting-id');
  const submitTaskId = document.getElementById('submit-task-id');
  const submitTaskType = document.getElementById('submit-task-type');
  const submitTaskSummary = document.getElementById('submit-task-summary');
  const submitTaskNote = document.getElementById('submit-task-note');
  const inputSubmitTaskFile = document.getElementById('input-submit-task-file');
  const submitTaskFileInfo = document.getElementById('submit-task-file-info');
  const submitTaskFileName = document.getElementById('submit-task-file-name');
  const submitTaskFileSize = document.getElementById('submit-task-file-size');
  const btnRemoveSubmitTaskFile = document.getElementById('btn-remove-submit-task-file');
  const checkConfirmSubmission = document.getElementById('check-confirm-submission');
  let selectedSubmitTaskFile = null;

  // File Upload Elements - Meeting Session
  const inputMeetingFile = document.getElementById('input-meeting-file');
  const fileInfoMeeting = document.getElementById('file-info-meeting');
  const fileNameMeeting = document.getElementById('file-name-meeting');
  const fileSizeMeeting = document.getElementById('file-size-meeting');
  const btnRemoveMeetingFile = document.getElementById('btn-remove-meeting-file');
  const inputMeetingLink = document.getElementById('input-meeting-link');

  // File Upload Elements - Material
  const inputMaterialFile = document.getElementById('input-material-file');
  const fileInfoMaterial = document.getElementById('file-info-material');
  const fileNameMaterial = document.getElementById('file-name-material');
  const fileSizeMaterial = document.getElementById('file-size-material');
  const btnRemoveMaterialFile = document.getElementById('btn-remove-material-file');

  // File Upload Elements - Task Indiv
  const inputTaskIndivFile = document.getElementById('input-task-indiv-file');
  const fileInfoTaskIndiv = document.getElementById('file-info-task-indiv');
  const fileNameTaskIndiv = document.getElementById('file-name-task-indiv');
  const fileSizeTaskIndiv = document.getElementById('file-size-task-indiv');
  const btnRemoveTaskIndivFile = document.getElementById('btn-remove-task-indiv-file');
  const inputTaskIndivLink = document.getElementById('input-task-indiv-link');

  // File Upload Elements - Task Group
  const inputTaskGroupFile = document.getElementById('input-task-group-file');
  const fileInfoTaskGroup = document.getElementById('file-info-task-group');
  const fileNameTaskGroup = document.getElementById('file-name-task-group');
  const fileSizeTaskGroup = document.getElementById('file-size-task-group');
  const btnRemoveTaskGroupFile = document.getElementById('btn-remove-task-group-file');
  const inputTaskGroupLink = document.getElementById('input-task-group-link');

  // State: File Sementara Saat Modal Dibuka
  let selectedMeetingFile = null;
  let selectedMaterialFile = null;
  let selectedTaskIndivFile = null;
  let selectedTaskGroupFile = null;

  let removeExistingMeetingFile = false;
  let removeExistingMaterialFile = false;
  let removeExistingTaskIndivFile = false;
  let removeExistingTaskGroupFile = false;

  // Setup file upload interactions
  function initFileUpload(fileInput, infoBox, nameEl, sizeEl, removeBtn, onSelect, onClear) {
    if (!fileInput) return;
    fileInput.addEventListener('change', () => {
      if (fileInput.files && fileInput.files[0]) {
        const file = fileInput.files[0];
        nameEl.textContent = file.name;
        sizeEl.textContent = formatFileSize(file.size);
        infoBox.classList.remove('hidden');
        onSelect(file);
      }
    });

    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        fileInput.value = '';
        infoBox.classList.add('hidden');
        nameEl.textContent = '';
        sizeEl.textContent = '';
        onClear();
      });
    }
  }

  function clearFileUpload(fileInput, infoBox, nameEl, sizeEl) {
    if (fileInput) fileInput.value = '';
    if (infoBox) infoBox.classList.add('hidden');
    if (nameEl) nameEl.textContent = '';
    if (sizeEl) sizeEl.textContent = '';
  }

  function showExistingFileInUpload(infoBox, nameEl, sizeEl, fileMeta) {
    if (!infoBox || !fileMeta) return;
    if (nameEl) nameEl.textContent = fileMeta.name;
    if (sizeEl) sizeEl.textContent = `${formatFileSize(fileMeta.size)} (File Tersimpan)`;
    infoBox.classList.remove('hidden');
  }

  initFileUpload(
    inputMeetingFile, fileInfoMeeting, fileNameMeeting, fileSizeMeeting, btnRemoveMeetingFile,
    (file) => { selectedMeetingFile = file; removeExistingMeetingFile = false; },
    () => { selectedMeetingFile = null; removeExistingMeetingFile = true; }
  );

  initFileUpload(
    inputMaterialFile, fileInfoMaterial, fileNameMaterial, fileSizeMaterial, btnRemoveMaterialFile,
    (file) => { selectedMaterialFile = file; removeExistingMaterialFile = false; },
    () => { selectedMaterialFile = null; removeExistingMaterialFile = true; }
  );

  initFileUpload(
    inputTaskIndivFile, fileInfoTaskIndiv, fileNameTaskIndiv, fileSizeTaskIndiv, btnRemoveTaskIndivFile,
    (file) => { selectedTaskIndivFile = file; removeExistingTaskIndivFile = false; },
    () => { selectedTaskIndivFile = null; removeExistingTaskIndivFile = true; }
  );

  initFileUpload(
    inputTaskGroupFile, fileInfoTaskGroup, fileNameTaskGroup, fileSizeTaskGroup, btnRemoveTaskGroupFile,
    (file) => { selectedTaskGroupFile = file; removeExistingTaskGroupFile = false; },
    () => { selectedTaskGroupFile = null; removeExistingTaskGroupFile = true; }
  );

  initFileUpload(
    inputSubmitTaskFile, submitTaskFileInfo, submitTaskFileName, submitTaskFileSize, btnRemoveSubmitTaskFile,
    (file) => { selectedSubmitTaskFile = file; },
    () => { selectedSubmitTaskFile = null; }
  );

  // =========================================================================
  // HELPER FUNCTIONS (MODAL, TOAST, UTILS)
  // =========================================================================

  function openModal(modalEl) {
    if (modalEl) modalEl.classList.add('active');
  }

  function closeModal(modalEl) {
    if (modalEl) modalEl.classList.remove('active');
  }

  // Handle all close buttons
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-close-modal');
      closeModal(document.getElementById(modalId));
    });
  });

  // Close modal on click outside dialog
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // Close modal & notification dropdown on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNotifDropdown();
      document.querySelectorAll('.modal-overlay.active').forEach(overlay => {
        closeModal(overlay);
      });
    }
  });

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✅' : (type === 'danger' ? '🗑️' : 'ℹ️');
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  function formatDate(dateStr) {
    if (!dateStr) return 'Tanpa tanggal';
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const year = parts[0];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        const month = monthNames[parseInt(parts[1], 10) - 1] || parts[1];
        const day = parseInt(parts[2], 10);
        return `${day} ${month} ${year}`;
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  }

  function formatDateWithDay(dateStr) {
    if (!dateStr) return 'Tanpa tanggal';
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const monthIdx = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        const dateObj = new Date(year, monthIdx, day);
        const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        const dayName = dayNames[dateObj.getDay()] || '';
        const monthName = monthNames[monthIdx] || parts[1];
        return `${dayName}, ${day} ${monthName} ${year}`;
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  }

  function formatDateTime(isoStr) {
    if (!isoStr) return '';
    try {
      const d = new Date(isoStr);
      if (isNaN(d.getTime())) return '';
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const day = d.getDate();
      const month = monthNames[d.getMonth()];
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, '0');
      const mins = String(d.getMinutes()).padStart(2, '0');
      return `${day} ${month} ${year}, ${hours}:${mins} WIB`;
    } catch {
      return '';
    }
  }

  function updateGlobalStats() {
    let totalMeetings = 0;
    let pendingTasks = 0;
    let completedTasks = 0;

    courses.forEach(c => {
      totalMeetings += (c.meetings ? c.meetings.length : 0);
      if (c.meetings) {
        c.meetings.forEach(m => {
          if (m.individualTasks) {
            pendingTasks += m.individualTasks.filter(t => !t.completed).length;
            completedTasks += m.individualTasks.filter(t => t.completed).length;
          }
          if (m.groupTasks) {
            pendingTasks += m.groupTasks.filter(t => !t.completed).length;
            completedTasks += m.groupTasks.filter(t => t.completed).length;
          }
        });
      }
    });

    if (statTotalMK) statTotalMK.textContent = courses.length;
    if (statTotalPertemuan) statTotalPertemuan.textContent = totalMeetings;
    if (statPendingTasks) statPendingTasks.textContent = pendingTasks;

    // Sinkronisasi Hero Banner
    if (heroStatCourses) heroStatCourses.textContent = courses.length;
    if (heroStatMeetings) heroStatMeetings.textContent = totalMeetings;
    if (heroStatTasks) heroStatTasks.textContent = pendingTasks;

    // Sinkronisasi Badge Sidebar & Mini Dock
    if (sideBadgeTotalMK) sideBadgeTotalMK.textContent = courses.length;
    if (sideBadgePendingTasks) sideBadgePendingTasks.textContent = pendingTasks;
    const dockBadgeMk = document.getElementById('dock-badge-mk');
    const dockBadgePending = document.getElementById('dock-badge-pending');
    if (dockBadgeMk) dockBadgeMk.textContent = courses.length;
    if (dockBadgePending) dockBadgePending.textContent = pendingTasks;

    // Label Hari Aktif untuk Sidebar (sesuaikan dengan hari aktif atau tab hari yang dipilih)
    const dayMap = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const currentDayStr = dayMap[new Date().getDay()] || 'Senin';
    const defaultSchedDay = ['Senin', 'Selasa', 'Rabu', 'Kamis'].includes(currentDayStr) ? currentDayStr : 'Senin';
    if (sideBadgeToday) {
      sideBadgeToday.textContent = (activeDayFilter && activeDayFilter !== 'all')
        ? activeDayFilter
        : defaultSchedDay;
    }
  }

  // =========================================================================
  // SMART DEADLINE & NOTIFICATION ENGINE (PRECISION DEADLINE TRACKING)
  // =========================================================================

  function getDeadlineDetails(deadlineStr, completed, completedAt = null) {
    const formattedDeadline = formatDate(deadlineStr);
    const formattedDeadlineFull = formatDateWithDay(deadlineStr);

    let deadlineStart = null;
    let deadlineEnd = null;
    if (deadlineStr && deadlineStr.split('-').length === 3) {
      const parts = deadlineStr.split('-');
      const dYear = parseInt(parts[0], 10);
      const dMonth = parseInt(parts[1], 10) - 1;
      const dDay = parseInt(parts[2], 10);
      deadlineStart = new Date(dYear, dMonth, dDay, 0, 0, 0);
      deadlineEnd = new Date(dYear, dMonth, dDay, 23, 59, 59);
    }

    if (completed) {
      let isLateSubmission = false;
      let lateDays = 0;
      if (deadlineEnd && completedAt) {
        const compDate = new Date(completedAt);
        if (!isNaN(compDate.getTime()) && compDate.getTime() > deadlineEnd.getTime()) {
          isLateSubmission = true;
          lateDays = Math.max(1, Math.round((compDate.getTime() - deadlineEnd.getTime()) / (1000 * 60 * 60 * 24)));
        }
      }
      const completedAtFormatted = formatDateTime(completedAt);

      return {
        status: 'completed',
        icon: '✓',
        label: '✓ Sudah Dikumpulkan',
        cleanLabel: 'Sudah Dikumpulkan',
        shortLabel: '✓ Selesai',
        alertTitle: isLateSubmission ? `Sudah Dikumpulkan (Terlambat ${lateDays} Hari)` : 'Sudah Dikumpulkan (Tepat Waktu)',
        submissionStatusText: isLateSubmission ? `Sudah Dikumpulkan (Terlambat ${lateDays} hari)` : 'Sudah Dikumpulkan',
        badgeClass: 'status-completed',
        urgency: 4,
        diffDays: null,
        overdueDays: 0,
        overdueDetailText: '',
        isLateSubmission,
        lateDays,
        completedAtFormatted,
        formattedDeadline,
        formattedDeadlineFull,
        text: completedAtFormatted
          ? `Tugas telah dikumpulkan pada ${completedAtFormatted}`
          : 'Tugas telah selesai dikumpulkan'
      };
    }

    if (!deadlineStr) {
      return {
        status: 'none',
        icon: '⏰',
        label: '⏰ Tanpa Tenggat',
        cleanLabel: 'Tanpa Tenggat',
        shortLabel: 'Tanpa Tenggat',
        alertTitle: 'Tanpa Tenggat',
        submissionStatusText: 'Belum Dikumpulkan',
        badgeClass: 'status-none',
        urgency: 3.5,
        diffDays: 999,
        overdueDays: 0,
        overdueDetailText: '',
        formattedDeadline: 'Tanpa batas waktu',
        formattedDeadlineFull: 'Tanpa batas waktu',
        text: 'Batas waktu tidak ditentukan'
      };
    }

    if (!deadlineStart) {
      return {
        status: 'upcoming',
        icon: '📅',
        label: `📅 ${formattedDeadline}`,
        cleanLabel: formattedDeadline,
        shortLabel: formattedDeadline,
        alertTitle: 'Tenggat Tugas',
        submissionStatusText: 'Belum Dikumpulkan',
        badgeClass: 'status-upcoming',
        urgency: 3,
        diffDays: 999,
        overdueDays: 0,
        overdueDetailText: '',
        formattedDeadline,
        formattedDeadlineFull,
        text: 'Tenggat: ' + formattedDeadline
      };
    }

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);

    const diffTime = deadlineStart.getTime() - todayStart.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      const overdueDays = Math.abs(diffDays);
      let overdueDetailText = `${overdueDays} hari lalu`;
      if (overdueDays >= 7) {
        const weeks = Math.floor(overdueDays / 7);
        const remDays = overdueDays % 7;
        overdueDetailText = remDays > 0
          ? `${overdueDays} hari (${weeks} minggu ${remDays} hari) lalu`
          : `${overdueDays} hari (${weeks} minggu) lalu`;
      }

      return {
        status: 'overdue',
        icon: '⚠️',
        label: `⚠️ Lewat Tenggat (${overdueDays} hari lalu)`,
        cleanLabel: `Lewat Tenggat (${overdueDays} hari lalu)`,
        shortLabel: `⚠️ Lewat ${overdueDays} Hari`,
        alertTitle: 'Belum Dikumpulkan (Harusnya Sudah Dikumpulkan!)',
        submissionStatusText: 'Belum Dikumpulkan (Harusnya Sudah Dikumpulkan)',
        badgeClass: 'status-overdue',
        urgency: 0, // Prioritas tertinggi
        diffDays: diffDays,
        overdueDays: overdueDays,
        overdueDetailText: overdueDetailText,
        formattedDeadline,
        formattedDeadlineFull,
        text: `Sudah lewat tenggat ${overdueDays} hari lalu (Batas: ${formattedDeadlineFull}, 23:59 WIB — Harusnya sudah dikumpulkan)`
      };
    } else if (diffDays === 0) {
      const remHours = Math.max(0, 23 - now.getHours());
      const remMins = Math.max(0, 59 - now.getMinutes());
      const remTimeText = `Sisa ${remHours} jam ${remMins} menit menuju 23:59 WIB`;
      return {
        status: 'today',
        icon: '🚨',
        label: '🚨 Tenggat Hari Ini!',
        cleanLabel: 'Tenggat Hari Ini!',
        shortLabel: '🚨 Hari Ini',
        alertTitle: 'Tenggat Hari Ini!',
        submissionStatusText: 'Belum Dikumpulkan (Batas Hari Ini!)',
        badgeClass: 'status-today',
        urgency: 1,
        diffDays: 0,
        overdueDays: 0,
        overdueDetailText: '',
        remTimeText,
        formattedDeadline,
        formattedDeadlineFull,
        text: `Batas akhir pengumpulan tugas adalah hari ini (${formattedDeadlineFull}, 23:59 WIB)!`
      };
    } else if (diffDays === 1) {
      return {
        status: 'approaching',
        icon: '⏳',
        label: '⏳ Besok (H-1 Mendekati Deadline)',
        cleanLabel: 'Besok (H-1 Mendekati Deadline)',
        shortLabel: '⏳ Besok (H-1)',
        alertTitle: 'Tenggat Besok!',
        submissionStatusText: 'Belum Dikumpulkan (Tenggat Besok)',
        badgeClass: 'status-approaching',
        urgency: 1.5,
        diffDays: 1,
        overdueDays: 0,
        overdueDetailText: '',
        formattedDeadline,
        formattedDeadlineFull,
        text: `Tenggat besok (${formattedDeadlineFull}, 23:59 WIB), segera selesaikan dan kumpulkan tugas`
      };
    } else if (diffDays <= 3) {
      return {
        status: 'approaching',
        icon: '⚡',
        label: `⚡ H-${diffDays} (Mendekati Deadline)`,
        cleanLabel: `H-${diffDays} (Mendekati Deadline)`,
        shortLabel: `⚡ H-${diffDays}`,
        alertTitle: `${diffDays} Hari Lagi`,
        submissionStatusText: 'Belum Dikumpulkan',
        badgeClass: 'status-approaching',
        urgency: 2,
        diffDays: diffDays,
        overdueDays: 0,
        overdueDetailText: '',
        formattedDeadline,
        formattedDeadlineFull,
        text: `Tersisa ${diffDays} hari lagi sebelum tenggat (${formattedDeadlineFull})`
      };
    } else if (diffDays <= 7) {
      return {
        status: 'approaching',
        icon: '⏳',
        label: `⏳ H-${diffDays} (Mendekati Deadline)`,
        cleanLabel: `H-${diffDays} (Mendekati Deadline)`,
        shortLabel: `⏳ H-${diffDays}`,
        alertTitle: `${diffDays} Hari Lagi`,
        submissionStatusText: 'Belum Dikumpulkan',
        badgeClass: 'status-approaching',
        urgency: 2.5,
        diffDays: diffDays,
        overdueDays: 0,
        overdueDetailText: '',
        formattedDeadline,
        formattedDeadlineFull,
        text: `Tersisa ${diffDays} hari lagi sebelum tenggat (${formattedDeadlineFull})`
      };
    } else {
      return {
        status: 'upcoming',
        icon: '📅',
        label: `📅 ${diffDays} hari lagi`,
        cleanLabel: `${diffDays} hari lagi`,
        shortLabel: `📅 ${diffDays} hari lagi`,
        alertTitle: `${diffDays} Hari Lagi`,
        submissionStatusText: 'Belum Dikumpulkan',
        badgeClass: 'status-upcoming',
        urgency: 3,
        diffDays: diffDays,
        overdueDays: 0,
        overdueDetailText: '',
        formattedDeadline,
        formattedDeadlineFull,
        text: `Tersisa ${diffDays} hari lagi (Tenggat: ${formattedDeadlineFull})`
      };
    }
  }

  function getAllTasks() {
    const list = [];
    courses.forEach(c => {
      if (c.meetings) {
        c.meetings.forEach(m => {
          if (m.individualTasks) {
            m.individualTasks.forEach(t => {
              const deadlineInfo = getDeadlineDetails(t.deadline, t.completed, t.completedAt);
              list.push({
                courseId: c.id,
                courseName: c.name,
                courseCode: c.code,
                courseColor: c.color || 'var(--primary-maroon)',
                meetingId: m.id,
                meetingNumber: m.number,
                meetingTitle: m.title,
                type: 'individual',
                typeLabel: '👤 Individu',
                id: t.id,
                title: t.title,
                desc: t.desc,
                deadline: t.deadline,
                file: t.file,
                completed: !!t.completed,
                completedAt: t.completedAt,
                submissionFile: t.submissionFile,
                submissionNote: t.submissionNote,
                deadlineInfo
              });
            });
          }
          if (m.groupTasks) {
            m.groupTasks.forEach(t => {
              const deadlineInfo = getDeadlineDetails(t.deadline, t.completed, t.completedAt);
              list.push({
                courseId: c.id,
                courseName: c.name,
                courseCode: c.code,
                courseColor: c.color || 'var(--primary-maroon)',
                meetingId: m.id,
                meetingNumber: m.number,
                meetingTitle: m.title,
                type: 'group',
                typeLabel: '👥 Kelompok',
                id: t.id,
                title: t.title,
                desc: t.desc,
                deadline: t.deadline,
                file: t.file,
                completed: !!t.completed,
                completedAt: t.completedAt,
                submissionFile: t.submissionFile,
                submissionNote: t.submissionNote,
                deadlineInfo
              });
            });
          }
        });
      }
    });
    return list;
  }

  function setTaskSubmission(courseId, meetingId, taskId, type, isCompleted, submissionFile = null, submissionNote = '') {
    const course = courses.find(c => c.id === courseId);
    if (!course) return false;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting) return false;

    const taskList = type === 'individual' ? meeting.individualTasks : meeting.groupTasks;
    const task = taskList.find(t => t.id === taskId);
    if (!task) return false;

    task.completed = isCompleted;
    if (isCompleted) {
      if (!task.completedAt) {
        task.completedAt = new Date().toISOString();
      }
      if (submissionFile) task.submissionFile = submissionFile;
      if (submissionNote !== undefined && submissionNote !== '') {
        task.submissionNote = submissionNote;
      }
    } else {
      delete task.completedAt;
      delete task.submissionFile;
      delete task.submissionNote;
    }

    saveData(courses);
    updateGlobalStats();
    renderSidebarTasks();
    renderNotificationCenter();
    renderDashboardAlertBanner();
    if (currentCourseId === courseId) {
      renderMeetings();
    } else {
      renderDashboard();
    }

    if (isCompleted) {
      triggerConfetti();
      playInteractiveSound('complete');
      showToast(`Tugas "${task.title}" berhasil ditandai sudah dikumpulkan! 🎉`, 'success');
    } else {
      playInteractiveSound('pop');
      showToast(`Tugas "${task.title}" dikembalikan ke status belum dikumpulkan.`, 'info');
    }
    return true;
  }

  function openModalSubmitTask(courseId, meetingId, taskId, taskType) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting) return;
    const taskList = taskType === 'individual' ? meeting.individualTasks : meeting.groupTasks;
    const task = taskList.find(t => t.id === taskId);
    if (!task) return;

    if (submitTaskCourseId) submitTaskCourseId.value = courseId;
    if (submitTaskMeetingId) submitTaskMeetingId.value = meetingId;
    if (submitTaskId) submitTaskId.value = taskId;
    if (submitTaskType) submitTaskType.value = taskType;

    const dInfo = getDeadlineDetails(task.deadline, task.completed, task.completedAt);
    const existingDoc = task.submissionFile || task.file;

    if (submitTaskSummary) {
      submitTaskSummary.innerHTML = `
        <div class="summary-meta-row">
          <span class="side-task-course-pill" style="background: ${course.color || 'var(--primary-maroon)'};">
            ${escapeHtml(course.code)} - ${escapeHtml(course.name)}
          </span>
          <span class="deadline-status-badge ${dInfo.badgeClass}">
            ${dInfo.label}
          </span>
        </div>
        <div style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-top: 0.25rem;">
          ${escapeHtml(task.title)}
        </div>
        <div style="font-size: 0.76rem; color: var(--text-muted); line-height: 1.4;">
          Sesi Pertemuan ${meeting.number}: ${escapeHtml(meeting.title)}<br>
          📅 <strong>Batas Tenggat:</strong> ${dInfo.formattedDeadlineFull} (Pukul 23:59 WIB)
        </div>
        ${dInfo.status === 'overdue' ? `
          <div class="side-task-overdue-notice" style="margin-top: 0.4rem;">
            <span>⚠️</span>
            <div>
              <strong>Status: Belum Dikumpulkan (Harusnya Sudah Dikumpulkan!)</strong>
              <div style="font-weight: 500; font-size: 0.7rem; margin-top: 0.1rem;">
                Tugas ini telah melewati batas waktu tenggat ${dInfo.overdueDetailText}. Segera simpan & konfirmasi pengumpulan di bawah.
              </div>
            </div>
          </div>
        ` : (dInfo.status === 'today' ? `
          <div class="side-task-overdue-notice" style="margin-top: 0.4rem; background:#fff7ed; color:#c2410c; border-color:#fdba74;">
            <span>🚨</span>
            <div>
              <strong>Batas Waktu Berakhir Hari Ini!</strong>
              <div style="font-weight: 500; font-size: 0.7rem; margin-top: 0.1rem;">
                ${dInfo.remTimeText}. Segera konfirmasi pengumpulan tugas Anda.
              </div>
            </div>
          </div>
        ` : '')}
        ${existingDoc ? `
          <div style="margin-top: 0.4rem; padding: 0.45rem 0.65rem; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-sm); font-size: 0.75rem; color: #166534; display: flex; align-items: center; gap: 0.4rem;">
            <span>📄</span>
            <span>Dokumen terlampir pada tugas: <strong>${escapeHtml(existingDoc.name)}</strong> (${formatFileSize(existingDoc.size)}) — <em>Siap dikumpulkan</em></span>
          </div>
        ` : ''}
      `;
    }

    if (submitTaskNote) submitTaskNote.value = task.submissionNote || '';
    if (checkConfirmSubmission) checkConfirmSubmission.checked = true;
    clearFileUpload(inputSubmitTaskFile, submitTaskFileInfo, submitTaskFileName, submitTaskFileSize);
    selectedSubmitTaskFile = null;

    openModal(modalSubmitTask);
  }

  function renderNotificationCenter() {
    const allTasks = getAllTasks();
    const pendingAll = allTasks.filter(t => !t.completed);
    const overdue = pendingAll.filter(t => t.deadlineInfo.status === 'overdue');
    const todayTasks = pendingAll.filter(t => t.deadlineInfo.status === 'today');
    const approaching = pendingAll.filter(t => t.deadlineInfo.status === 'approaching');
    const upcomingPending = pendingAll.filter(t => t.deadlineInfo.status !== 'overdue' && t.deadlineInfo.status !== 'today' && t.deadlineInfo.status !== 'approaching');
    const totalPending = pendingAll.length;
    const totalUrgent = overdue.length + todayTasks.length + approaching.length;

    // Update Header Bell Badge Counter (Tampilkan jumlah tugas yang belum selesai)
    if (notifBadgeCounter) {
      if (totalPending > 0) {
        notifBadgeCounter.textContent = totalPending;
        notifBadgeCounter.classList.remove('hidden');
        notifBadgeCounter.style.display = 'flex';
      } else {
        notifBadgeCounter.textContent = '0';
        notifBadgeCounter.classList.add('hidden');
        notifBadgeCounter.style.display = 'none';
      }
    }

    // Update Bell Ringing Indicator
    if (btnNotifBell) {
      if (totalPending > 0) {
        btnNotifBell.classList.add('has-urgent');
      } else {
        btnNotifBell.classList.remove('has-urgent');
      }
    }

    // Update Notification Filter Tabs Text
    if (notifFilterTabs) {
      const tabAll = notifFilterTabs.querySelector('[data-notif-tab="all"]');
      const tabOverdue = notifFilterTabs.querySelector('[data-notif-tab="overdue"]');
      const tabApproaching = notifFilterTabs.querySelector('[data-notif-tab="approaching"]');

      if (tabAll) tabAll.textContent = `Belum Selesai (${totalPending})`;
      if (tabOverdue) tabOverdue.textContent = `⚠️ Lewat Tenggat (${overdue.length})`;
      if (tabApproaching) tabApproaching.textContent = `⏳ Mendekati (${todayTasks.length + approaching.length})`;
    }

    // Update Header Summary Text
    if (notifHeaderSummary) {
      if (overdue.length > 0) {
        notifHeaderSummary.textContent = `${overdue.length} Lewat Tenggat`;
        notifHeaderSummary.style.background = '#fee2e2';
        notifHeaderSummary.style.color = '#b91c1c';
      } else if (totalUrgent > 0) {
        notifHeaderSummary.textContent = `${totalUrgent} Mendekati`;
        notifHeaderSummary.style.background = '#fef3c7';
        notifHeaderSummary.style.color = '#b45309';
      } else if (totalPending > 0) {
        notifHeaderSummary.textContent = `${totalPending} Belum Selesai`;
        notifHeaderSummary.style.background = '#e0f2fe';
        notifHeaderSummary.style.color = '#0369a1';
      } else {
        notifHeaderSummary.textContent = 'Semua Selesai ✓';
        notifHeaderSummary.style.background = '#dcfce7';
        notifHeaderSummary.style.color = '#15803d';
      }
    }

    if (!notifListBody) return;

    // Filter list berdasarkan tab dropdown notifikasi
    let displayList = [];
    if (activeNotifTab === 'overdue') {
      displayList = [...overdue];
    } else if (activeNotifTab === 'approaching') {
      displayList = [...todayTasks, ...approaching];
    } else {
      displayList = [...overdue, ...todayTasks, ...approaching, ...upcomingPending];
    }

    if (displayList.length === 0) {
      notifListBody.innerHTML = `
        <div class="notif-empty">
          <span style="font-size: 1.5rem; display: block; margin-bottom: 0.3rem;">🎉</span>
          <strong style="color: #0f172a; font-size: 0.82rem; display: block;">
            ${activeNotifTab === 'overdue'
              ? 'Tidak Ada Tugas yang Lewat Tenggat!'
              : (activeNotifTab === 'approaching'
                ? 'Tidak Ada Tugas yang Mendekati Deadline!'
                : 'Semua Tugas Sudah Selesai Dikumpulkan!')}
          </strong>
          <p style="margin-top: 0.2rem; font-size: 0.74rem; color: #475569;">
            ${totalPending === 0
              ? 'Tidak ada tugas yang tertunda saat ini.'
              : `Ada ${totalPending} tugas belum selesai pada kategori lainnya.`}
          </p>
        </div>
      `;
      return;
    }

    notifListBody.innerHTML = displayList.map(t => {
      const isOverdue = t.deadlineInfo.status === 'overdue';
      const isToday = t.deadlineInfo.status === 'today';

      let statusNoteText = '';
      if (isOverdue) {
        statusNoteText = `⚠️ Belum dikumpulkan • Lewat ${t.deadlineInfo.overdueDetailText}`;
      } else if (isToday) {
        statusNoteText = `🚨 Berakhir hari ini pukul 23:59 WIB (${t.deadlineInfo.remTimeText})`;
      } else {
        statusNoteText = `⏳ Belum dikumpulkan • ${t.deadlineInfo.cleanLabel}`;
      }

      return `
        <div class="notif-item ${t.deadlineInfo.status}">
          <div class="notif-item-top">
            <span class="notif-item-course" style="background: ${t.courseColor};">
              ${escapeHtml(t.courseCode)} • ${escapeHtml(t.courseName)}
            </span>
            <span class="deadline-status-badge ${t.deadlineInfo.badgeClass}">
              ${t.deadlineInfo.shortLabel}
            </span>
          </div>

          <div class="notif-item-title-row">
            <div class="notif-item-title">${escapeHtml(t.title)}</div>
            <span class="notif-item-chip">${escapeHtml(t.typeLabel)} • P${t.meetingNumber}</span>
          </div>

          <div class="notif-item-meta">
            <span>📅 Batas: <strong>${t.deadlineInfo.formattedDeadlineFull} (23:59 WIB)</strong></span>
          </div>

          <div class="notif-item-alert-line ${isOverdue ? 'is-danger' : (isToday ? 'is-warning' : 'is-normal')}">
            ${statusNoteText}
          </div>

          <div class="notif-item-actions">
            <button type="button" class="btn-notif-sub btn-collect" data-action="quick-submit-task" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-id="${t.id}" data-task-type="${t.type}">
              ✓ Kumpulkan
            </button>
            <button type="button" class="btn-notif-sub btn-upload" data-action="notif-upload-task" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-id="${t.id}" data-task-type="${t.type}">
              📤 Upload File
            </button>
            <button type="button" class="btn-notif-sub btn-open" data-open-task-course="${t.courseId}">
              Buka MK →
            </button>
          </div>
        </div>
      `;
    }).join('');

    notifListBody.querySelectorAll('[data-action="quick-submit-task"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.getAttribute('data-course-id');
        const mId = btn.getAttribute('data-meeting-id');
        const tId = btn.getAttribute('data-task-id');
        const tType = btn.getAttribute('data-task-type');
        setTaskSubmission(cId, mId, tId, tType, true);
      });
    });

    notifListBody.querySelectorAll('[data-action="notif-upload-task"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.getAttribute('data-course-id');
        const mId = btn.getAttribute('data-meeting-id');
        const tId = btn.getAttribute('data-task-id');
        const tType = btn.getAttribute('data-task-type');
        closeNotifDropdown();
        openModalSubmitTask(cId, mId, tId, tType);
      });
    });

    notifListBody.querySelectorAll('[data-open-task-course]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.getAttribute('data-open-task-course');
        closeNotifDropdown();
        openCourse(cId);
      });
    });
  }

  function renderDashboardAlertBanner() {
    if (!dashboardDeadlineAlert) return;
    if (deadlineBannerDismissed) {
      dashboardDeadlineAlert.classList.add('hidden');
      return;
    }

    const allTasks = getAllTasks();
    const overdue = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'overdue');
    const todayTasks = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'today');
    const approaching = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'approaching');

    if (overdue.length > 0) {
      // Sort most overdue or earliest deadline first
      overdue.sort((a, b) => (a.deadline || '').localeCompare(b.deadline || ''));
      const first = overdue[0];
      dashboardDeadlineAlert.classList.remove('hidden');
      if (alertBannerIcon) alertBannerIcon.textContent = '🚨';
      if (alertBannerTitle) {
        alertBannerTitle.textContent = `Peringatan Kritis: ${overdue.length} Tugas Lewat Tenggat & Belum Dikumpulkan!`;
      }
      if (alertBannerDesc) {
        alertBannerDesc.innerHTML = `Tugas <strong>"${escapeHtml(first.title)}"</strong> (${escapeHtml(first.courseName)}) telah melewati batas waktu <strong>${first.deadlineInfo.overdueDetailText}</strong> (Batas: ${first.deadlineInfo.formattedDeadlineFull}, 23:59 WIB) dan <strong>harusnya sudah dikumpulkan</strong>. Harap segera kumpulkan sekarang!`;
      }
    } else if (todayTasks.length > 0 || approaching.length > 0) {
      const urgentCount = todayTasks.length + approaching.length;
      dashboardDeadlineAlert.classList.remove('hidden');
      if (alertBannerIcon) alertBannerIcon.textContent = '⏳';
      if (alertBannerTitle) {
        alertBannerTitle.textContent = `Pemberitahuan: ${urgentCount} Tugas Mendekati Batas Akhir (Deadline)!`;
      }
      if (alertBannerDesc) {
        const first = todayTasks[0] || approaching[0];
        alertBannerDesc.innerHTML = `Tugas <strong>"${escapeHtml(first.title)}"</strong> (${escapeHtml(first.courseName)}) memiliki status <strong>${first.deadlineInfo.cleanLabel}</strong> (Batas: ${first.deadlineInfo.formattedDeadlineFull}, 23:59 WIB). Segera selesaikan dan kumpulkan sebelum tenggat berakhir.`;
      }
    } else {
      dashboardDeadlineAlert.classList.add('hidden');
    }
  }

  function triggerBrowserNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body: body,
          icon: 'favicon.ico'
        });
      } catch (e) {
        console.warn('Browser notification error:', e);
      }
    }
  }

  function checkDeadlinesToastAlert(force = false) {
    if ((hasCheckedDeadlinesToast && !force) || !currentStudent) return;
    hasCheckedDeadlinesToast = true;

    const allTasks = getAllTasks();
    const overdue = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'overdue');
    const todayTasks = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'today');
    const approaching = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'approaching');

    if (overdue.length > 0) {
      setTimeout(() => {
        showToast(`⚠️ Peringatan: Tugas "${overdue[0].title}" lewat tenggat ${overdue[0].deadlineInfo.overdueDetailText} (${overdue[0].deadlineInfo.formattedDeadline}) & belum dikumpulkan!`, 'danger');
      }, 700);
      triggerBrowserNotification('⚠️ Tugas Lewat Tenggat!', `Tugas "${overdue[0].title}" lewat tenggat (${overdue[0].deadlineInfo.overdueDetailText}) dan belum dikumpulkan.`);
    } else if (todayTasks.length > 0) {
      setTimeout(() => {
        showToast(`🚨 Batas Waktu Hari Ini: Tugas "${todayTasks[0].title}" harus dikumpulkan hari ini sebelum 23:59 WIB!`, 'info');
      }, 700);
      triggerBrowserNotification('🚨 Tenggat Hari Ini!', `Tugas "${todayTasks[0].title}" batas akhirnya adalah hari ini pukul 23:59 WIB.`);
    } else if (approaching.length > 0) {
      setTimeout(() => {
        showToast(`⏳ Pengingat: Tugas "${approaching[0].title}" mendekati batas deadline (${approaching[0].deadlineInfo.cleanLabel}).`, 'info');
      }, 700);
      triggerBrowserNotification('⏳ Mendekati Deadline!', `Tugas "${approaching[0].title}" mendekati batas deadline (${approaching[0].deadlineInfo.cleanLabel}).`);
    }
  }

  // =========================================================================
  // SISTEM AUTENTIKASI & SESI MAHASISWA
  // =========================================================================

  function getActiveSession() {
    // Sesi autentikasi dikelola Supabase Auth, bukan kredensial lokal.
    return currentStudent;
  }

  function setSession(studentData, rememberMe) {
    const payload = JSON.stringify(studentData);
    if (rememberMe) {
      localStorage.setItem(AUTH_SESSION_KEY, payload);
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } else {
      sessionStorage.setItem(AUTH_SESSION_KEY, payload);
      localStorage.removeItem(AUTH_SESSION_KEY);
    }
    currentStudent = studentData;
  }

  function clearSession() {
    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    currentStudent = null;
  }

  function applyAuthState() {
    currentStudent = getActiveSession();

    if (currentStudent) {
      // Sinkronisasi data mahasiswa default jika sesi sebelumnya tersimpan
      if (currentStudent.name === DEFAULT_STUDENT.name) {
        currentStudent.nim = DEFAULT_STUDENT.nim;
        currentStudent.role = DEFAULT_STUDENT.role;
      }

      // Sesi Aktif: Mahasiswa sudah login
      if (headerUserBadge) headerUserBadge.classList.remove('hidden');
      if (headerGuestBadge) headerGuestBadge.classList.add('hidden');
      if (notifWrapper) notifWrapper.classList.remove('hidden');
      if (appSubHeader) appSubHeader.classList.remove('hidden');

      if (headerUserName) headerUserName.textContent = currentStudent.name || DEFAULT_STUDENT.name;
      if (headerUserRole) headerUserRole.textContent = currentStudent.role || DEFAULT_STUDENT.role;
      if (headerUserAvatar) headerUserAvatar.textContent = currentStudent.avatar || DEFAULT_STUDENT.avatar;

      // Sinkronisasi Profil Sidebar & Greeting Hero
      const studentName = currentStudent.name || DEFAULT_STUDENT.name;
      const rawNim = String(currentStudent.nim || DEFAULT_STUDENT.nim);
      const cleanNim = rawNim.replace(/^NIM:\s*/i, '').trim();

      if (sidebarUserName) sidebarUserName.textContent = studentName;
      if (sidebarUserNim) sidebarUserNim.textContent = 'NIM: ' + cleanNim;
      if (sidebarUserAvatar) sidebarUserAvatar.textContent = currentStudent.avatar || DEFAULT_STUDENT.avatar;
      if (heroUserName) {
        const firstName = studentName.split(' ')[0];
        heroUserName.textContent = firstName;
      }

      // Alihkan ke dashboard bila sebelumnya di login
      if (viewLogin && viewLogin.classList.contains('active')) {
        showDashboard();
      }
    } else {
      // Belum Login: Mode Tamu
      if (headerUserBadge) headerUserBadge.classList.add('hidden');
      if (headerGuestBadge) headerGuestBadge.classList.remove('hidden');
      if (notifWrapper) notifWrapper.classList.add('hidden');
      closeNotifDropdown();
      if (appSubHeader) appSubHeader.classList.add('hidden');

      showLogin();
    }
  }

  function showLogin() {
    currentCourseId = null;
    if (viewCourseDetail) viewCourseDetail.classList.remove('active');
    if (viewDashboard) viewDashboard.classList.remove('active');
    if (viewLogin) viewLogin.classList.add('active');
    if (loginErrorMsg) loginErrorMsg.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function loginSuccess(studentObj, remember) {
    if (loginErrorMsg) loginErrorMsg.classList.add('hidden');
    setSession(studentObj, remember);
    applyAuthState();
    showToast(`Selamat datang kembali, ${studentObj.name}! 👋`, 'success');
  }

  function showLoginError(msg) {
    if (loginErrorMsg && loginErrorText) {
      loginErrorText.textContent = msg;
      loginErrorMsg.classList.remove('hidden');
    }
  }

  // Login menggunakan Supabase Auth (email + password)
  if (formStudentLogin) {
    formStudentLogin.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (inputLoginNim.value || '').trim();
      const password = (inputLoginPassword.value || '').trim();

      if (!email || !password) {
        showLoginError('Email dan kata sandi wajib diisi.');
        return;
      }
      if (!window.SupabaseStore || !window.SupabaseStore.isReady()) {
        showLoginError('Supabase belum dikonfigurasi. Periksa js/supabase-config.js.');
        return;
      }

      const submitButton = document.getElementById('btn-submit-login');
      if (submitButton) submitButton.disabled = true;
      try {
        const { data, error } = await window.supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const user = data.user;
        const metadata = user.user_metadata || {};
        currentStudent = {
          id: user.id,
          email: user.email,
          nim: metadata.nim || DEFAULT_STUDENT.nim,
          name: metadata.full_name || metadata.name || DEFAULT_STUDENT.name,
          role: `S1 Teknik Informatika • NIM: ${metadata.nim || DEFAULT_STUDENT.nim}`,
          avatar: (metadata.full_name || DEFAULT_STUDENT.name).split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase()
        };

        const remoteCourses = await window.SupabaseStore.loadCourses();
        if (Array.isArray(remoteCourses)) {
          courses = remoteCourses;
        } else {
          // Akun baru dimulai dengan katalog MK tanpa tugas/pertemuan contoh.
          courses = JSON.parse(JSON.stringify(EMPTY_DEFAULT_COURSES));
          await window.SupabaseStore.saveCourses(courses);
        }
        setSession(currentStudent, checkRememberMe ? checkRememberMe.checked : true);
        applyAuthState();
        renderDashboard();
        updateGlobalStats();
        showToast(`Berhasil masuk. Data tersinkron ke Supabase.`, 'success');
      } catch (error) {
        console.error('Login Supabase gagal:', error);
        showLoginError(error.message || 'Login gagal. Periksa email dan kata sandi.');
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  if (btnTogglePassword) {
    btnTogglePassword.addEventListener('click', () => {
      if (!inputLoginPassword) return;
      const isPassword = inputLoginPassword.type === 'password';
      inputLoginPassword.type = isPassword ? 'text' : 'password';
      btnTogglePassword.innerHTML = isPassword
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    });
  }

  if (btnForgotPassword) {
    btnForgotPassword.addEventListener('click', async () => {
      const email = (inputLoginNim.value || '').trim();
      if (!email || !window.SupabaseStore || !window.SupabaseStore.isReady()) {
        showLoginError('Masukkan email akun terlebih dahulu untuk meminta reset kata sandi.');
        return;
      }
      const { error } = await window.supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin
      });
      if (error) showLoginError(error.message);
      else showToast('Tautan reset kata sandi dikirim ke email kamu jika akun terdaftar.', 'success');
    });
  }

  if (btnLogout) {
    btnLogout.addEventListener('click', async () => {
      try {
        if (window.supabaseClient) await window.supabaseClient.auth.signOut();
      } catch (error) { console.error('Logout Supabase:', error); }
      clearSession();
      if (inputLoginPassword) inputLoginPassword.value = '';
      applyAuthState();
      showToast('Anda telah keluar dari akun.', 'info');
    });
  }

  // =========================================================================
  // VIEW SWITCHING
  // =========================================================================

  function showDashboard() {
    if (!currentStudent) {
      showLogin();
      return;
    }
    currentCourseId = null;
    if (viewLogin) viewLogin.classList.remove('active');
    if (viewCourseDetail) viewCourseDetail.classList.remove('active');
    viewDashboard.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderDashboard();
  }

  function openCourse(courseId) {
    if (!currentStudent) {
      showLogin();
      return;
    }
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    currentCourseId = courseId;
    breadcrumbCurrentMK.textContent = course.name;
    detailCode.textContent = course.code;
    detailDayTime.textContent = `${course.day}, ${course.time}`;
    detailRoom.textContent = course.room;
    detailFaculty.textContent = course.faculty;
    detailCourseName.textContent = course.name;

    if (viewLogin) viewLogin.classList.remove('active');
    viewDashboard.classList.remove('active');
    viewCourseDetail.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    renderMeetings();
  }

  // =========================================================================
  // RENDER DASHBOARD (8 MATA KULIAH)
  // =========================================================================

  function renderDashboard() {
    updateGlobalStats();
    renderSidebarTasks();
    renderSidebarSchedule(selectedScheduleDay);
    renderNotificationCenter();
    renderDashboardAlertBanner();
    checkDeadlinesToastAlert();
    updateHeroGreeting();
    updateDayFilterCounts();
    renderPortalNavDirectContent();

    // Filter courses
    const allTasksForCheck = getAllTasks();
    const totalPendingTasksCount = allTasksForCheck.filter(t => !t.completed).length;

    let filtered = courses.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.room.toLowerCase().includes(searchQuery.toLowerCase());
      const matchDay = (activeDayFilter === 'all') || (c.day.toLowerCase() === activeDayFilter.toLowerCase());

      let hasPending = true;
      if (filterOnlyPending && totalPendingTasksCount > 0) {
        let countPending = 0;
        if (c.meetings) {
          c.meetings.forEach(m => {
            if (m.individualTasks) countPending += m.individualTasks.filter(t => !t.completed).length;
            if (m.groupTasks) countPending += m.groupTasks.filter(t => !t.completed).length;
          });
        }
        hasPending = countPending > 0;
      }

      return matchSearch && matchDay && hasPending;
    });

    // Urutkan: Mata kuliah yang disematkan / favorit selalu di urutan paling atas
    filtered.sort((a, b) => {
      const aFav = favCourses.includes(a.id);
      const bFav = favCourses.includes(b.id);
      if (aFav && !bFav) return -1;
      if (!aFav && bFav) return 1;
      return 0;
    });

    // Update Live Search Match Counter & Clear Button
    const btnClearSearch = document.getElementById('btn-clear-search');
    if (btnClearSearch) {
      if (searchQuery.trim().length > 0) {
        btnClearSearch.classList.remove('hidden');
      } else {
        btnClearSearch.classList.add('hidden');
      }
    }

    if (filtered.length === 0) {
      const reasonMsg = filterOnlyPending
        ? 'Tidak ada mata kuliah dengan tugas yang belum selesai.'
        : `Tidak ada jadwal mata kuliah yang cocok dengan kata kunci "${searchQuery}" atau filter hari "${activeDayFilter}".`;

      coursesGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: #fff; border-radius: var(--radius-xl); border: 1px dashed var(--border-subtle);">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🔍</div>
          <h3 style="font-size: 1.15rem; color: var(--text-main); margin-bottom: 0.35rem;">Mata Kuliah Tidak Ditemukan</h3>
          <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem;">${reasonMsg}</p>
          <button type="button" class="btn-side-action" id="btn-reset-filters-empty" style="display: inline-flex; max-width: 240px; margin: 0 auto; padding: 0.5rem 1rem; font-weight:700;">
            🔄 Tampilkan Semua Mata Kuliah
          </button>
        </div>
      `;

      const btnResetF = document.getElementById('btn-reset-filters-empty');
      if (btnResetF) {
        btnResetF.addEventListener('click', () => {
          playInteractiveSound('pop');
          searchQuery = '';
          if (inputSearchMK) inputSearchMK.value = '';
          activeDayFilter = 'all';
          filterOnlyPending = false;
          resetDayFilterButtons();
          renderDashboard();
        });
      }
      return;
    }

    coursesGrid.innerHTML = filtered.map(c => {
      const meetingCount = c.meetings ? c.meetings.length : 0;
      let coursePendingTasks = 0;
      let totalTasks = 0;
      let completedTasks = 0;
      if (c.meetings) {
        c.meetings.forEach(m => {
          if (m.individualTasks) {
            totalTasks += m.individualTasks.length;
            const done = m.individualTasks.filter(t => t.completed).length;
            completedTasks += done;
            coursePendingTasks += (m.individualTasks.length - done);
          }
          if (m.groupTasks) {
            totalTasks += m.groupTasks.length;
            const done = m.groupTasks.filter(t => t.completed).length;
            completedTasks += done;
            coursePendingTasks += (m.groupTasks.length - done);
          }
        });
      }

      const taskPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 100;
      const isFav = favCourses.includes(c.id);

      return `
        <div class="course-card ${isFav ? 'is-favorite' : ''}" data-course-id="${c.id}">
          <button type="button" class="btn-card-fav ${isFav ? 'active' : ''}" data-fav-id="${c.id}" title="${isFav ? 'Hapus dari daftar disematkan' : 'Sematkan ke atas (Favorit)'}">
            ⭐
          </button>
          <div class="course-card-accent" style="background: ${c.color || 'var(--card-accent-gradient)'};"></div>
          <div class="course-card-body">
            <div class="course-meta-top">
              <div style="display: flex; align-items: center; gap: 0.35rem; flex-wrap: wrap;">
                ${isFav ? '<span class="fav-ribbon">⭐ Disematkan</span>' : ''}
                <span class="course-code-badge">${c.code}</span>
              </div>
              <span class="course-faculty">${c.faculty}</span>
            </div>
            
            <h3 class="course-name">${c.name}</h3>
            
            <div class="course-details">
              <div class="detail-row">
                <span>🕒</span>
                <div>${c.day}, ${c.time}</div>
              </div>
              <div class="detail-row">
                <span>📍</span>
                <div>${c.room}</div>
              </div>
            </div>

            <!-- Mini Progress Tugas per MK -->
            <div class="course-task-meter">
              <div class="task-meter-header">
                <span>Progres Tugas:</span>
                <strong>${totalTasks > 0 ? `${completedTasks}/${totalTasks} (${taskPct}%)` : 'Bebas Tugas ✓'}</strong>
              </div>
              <div class="task-meter-bar">
                <div class="task-meter-fill" style="width: ${totalTasks > 0 ? taskPct : 100}%;"></div>
              </div>
            </div>

            <div class="course-stats-preview">
              <span class="stat-chip">📅 ${meetingCount} Pertemuan</span>
              <span class="stat-chip" style="${coursePendingTasks > 0 ? 'color: var(--accent-rose); font-weight:700;' : ''}">
                📝 ${coursePendingTasks} Tugas Aktif
              </span>
            </div>
          </div>

          <div class="course-card-footer">
            <button class="btn-open-course" data-open-id="${c.id}">
              Buka Ruang Kuliah <span>→</span>
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Attach click listeners for card buttons
    coursesGrid.querySelectorAll('[data-open-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        playInteractiveSound('click');
        const id = btn.getAttribute('data-open-id');
        openCourse(id);
      });
    });

    // Attach favorite toggle listeners
    coursesGrid.querySelectorAll('[data-fav-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-fav-id');
        toggleFavoriteCourse(id);
      });
    });
  }

  // =========================================================================
  // RENDER WIDGET SIDEBAR: TUGAS MENDATANG & JADWAL CEPAT
  // =========================================================================

  function renderSidebarTasks() {
    renderAcademicCalendar();
    if (!sidebarUpcomingTasksList) return;

    const allTasks = getAllTasks();
    const overdueTasks = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'overdue');
    const todayTasks = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'today');
    const approachingTasks = allTasks.filter(t => !t.completed && t.deadlineInfo.status === 'approaching');
    const pendingTasks = allTasks.filter(t => !t.completed);
    const completedTasks = allTasks.filter(t => t.completed);

    // Update Widget Urgent Tag
    if (sidebarUrgentTag) {
      if (overdueTasks.length > 0) {
        sidebarUrgentTag.textContent = `⚠️ ${overdueTasks.length} Lewat Tenggat`;
        sidebarUrgentTag.style.background = '#fee2e2';
        sidebarUrgentTag.style.color = '#b91c1c';
        sidebarUrgentTag.style.borderColor = '#fca5a5';
        sidebarUrgentTag.classList.remove('hidden');
      } else if (todayTasks.length > 0) {
        sidebarUrgentTag.textContent = `🚨 ${todayTasks.length} Hari Ini`;
        sidebarUrgentTag.style.background = '#ffedd5';
        sidebarUrgentTag.style.color = '#c2410c';
        sidebarUrgentTag.style.borderColor = '#fdba74';
        sidebarUrgentTag.classList.remove('hidden');
      } else if (approachingTasks.length > 0) {
        sidebarUrgentTag.textContent = `⏳ ${approachingTasks.length} Mendekati`;
        sidebarUrgentTag.style.background = '#fef3c7';
        sidebarUrgentTag.style.color = '#b45309';
        sidebarUrgentTag.style.borderColor = '#fcd34d';
        sidebarUrgentTag.classList.remove('hidden');
      } else {
        sidebarUrgentTag.classList.add('hidden');
      }
    }

    // Update Tab Labels in Agenda Widget
    if (sidebarAgendaTabs) {
      const tabAll = sidebarAgendaTabs.querySelector('[data-agenda-tab="all"]');
      const tabApp = sidebarAgendaTabs.querySelector('[data-agenda-tab="approaching"]');
      const tabOver = sidebarAgendaTabs.querySelector('[data-agenda-tab="overdue"]');
      const tabComp = sidebarAgendaTabs.querySelector('[data-agenda-tab="completed"]');

      if (tabAll) tabAll.textContent = `Semua (${pendingTasks.length})`;
      if (tabApp) tabApp.textContent = `⏳ Mendekati (${todayTasks.length + approachingTasks.length})`;
      if (tabOver) tabOver.textContent = `⚠️ Lewat Tenggat (${overdueTasks.length})`;
      if (tabComp) tabComp.textContent = `✓ Dikumpulkan (${completedTasks.length})`;
    }

    // Filter Tasks Sesuai Tab yang Dipilih
    let displayTasks = [];
    if (activeAgendaTab === 'overdue') {
      displayTasks = [...overdueTasks];
      displayTasks.sort((a, b) => (a.deadline || '').localeCompare(b.deadline || ''));
    } else if (activeAgendaTab === 'approaching') {
      displayTasks = [...todayTasks, ...approachingTasks];
      displayTasks.sort((a, b) => (a.deadline || '').localeCompare(b.deadline || ''));
    } else if (activeAgendaTab === 'completed') {
      displayTasks = [...completedTasks];
      displayTasks.sort((a, b) => (b.completedAt || b.deadline || '').localeCompare(a.completedAt || a.deadline || ''));
    } else {
      // Tab 'all' (Semua Tugas Aktif / Belum Selesai)
      // Prioritas urutan: Overdue (0) -> Hari ini (1) -> Mendekati (1.5-2) -> Mendatang (3), lalu deadline terdekat
      displayTasks = [...pendingTasks];
      displayTasks.sort((a, b) => {
        if (a.deadlineInfo.urgency !== b.deadlineInfo.urgency) {
          return a.deadlineInfo.urgency - b.deadlineInfo.urgency;
        }
        return (a.deadline || '9999').localeCompare(b.deadline || '9999');
      });
    }

    if (displayTasks.length === 0) {
      let emptyTitle = 'Semua Tugas Selesai!';
      let emptyMsg = 'Tidak ada tugas yang menunggu pengerjaan.';
      let emptyIcon = '🎉';

      if (activeAgendaTab === 'overdue') {
        emptyIcon = '✨';
        emptyTitle = 'Bebas Keterlambatan!';
        emptyMsg = 'Tidak ada tugas yang terlewat dari batas tenggat waktu.';
      } else if (activeAgendaTab === 'approaching') {
        emptyIcon = '🏖️';
        emptyTitle = 'Jadwal Masih Lengang!';
        emptyMsg = 'Tidak ada tugas yang mendekati deadline dalam waktu 3 hari ke depan.';
      } else if (activeAgendaTab === 'completed') {
        emptyIcon = '📋';
        emptyTitle = 'Belum Ada Tugas Dikumpulkan';
        emptyMsg = 'Selesaikan dan kumpulkan tugas Anda untuk melihat riwayat di sini.';
      }

      sidebarUpcomingTasksList.innerHTML = `
        <div class="side-task-empty">
          <span style="font-size: 1.4rem; display: block; margin-bottom: 0.25rem;">${emptyIcon}</span>
          <strong style="color: var(--text-main); font-size: 0.85rem;">${emptyTitle}</strong>
          <p style="font-size: 0.725rem; color: var(--text-muted); margin-top: 0.2rem;">${emptyMsg}</p>
        </div>
      `;
      return;
    }

    // Batasi 6 tugas teratas jika di tab 'all' atau 'completed' agar sidebar tetap proporsional
    const renderList = (activeAgendaTab === 'all' || activeAgendaTab === 'completed') ? displayTasks.slice(0, 6) : displayTasks;

    sidebarUpcomingTasksList.innerHTML = renderList.map(t => {
      const isOverdue = t.deadlineInfo.status === 'overdue';
      const isToday = t.deadlineInfo.status === 'today';
      const isCompleted = t.completed;

      return `
        <div class="side-task-card is-${t.deadlineInfo.status}" id="side-task-${t.id}">
          <div class="side-task-header">
            <span class="side-task-course-pill" style="background: ${t.courseColor};">
              ${escapeHtml(t.courseCode)}
            </span>
            <span class="side-task-type-pill">${t.typeLabel}</span>
          </div>

          <div class="side-task-title" title="${escapeHtml(t.title)}">${escapeHtml(t.title)}</div>

          <div class="side-task-status-row">
            <span class="deadline-status-badge ${t.deadlineInfo.badgeClass}">
              ${t.deadlineInfo.shortLabel}
            </span>
            <span class="side-task-deadline">
              <span>📅</span>
              <span>${formatDate(t.deadline)}</span>
            </span>
          </div>

          ${isOverdue ? `
            <div class="side-task-overdue-notice">
              <span>⚠️</span>
              <div>
                <div>Belum Dikumpulkan (Harusnya Sudah Dikumpulkan!)</div>
                <div style="font-weight: 500; font-size: 0.66rem; opacity: 0.9; margin-top: 1px;">
                  Lewat ${t.deadlineInfo.overdueDetailText} • Tenggat: ${t.deadlineInfo.formattedDeadlineFull}
                </div>
              </div>
            </div>
          ` : (isToday ? `
            <div class="side-task-overdue-notice" style="background:#fff7ed;color:#c2410c;border-color:#fdba74;">
              <span>🚨</span>
              <div>
                <div>Tenggat Berakhir Hari Ini (23:59 WIB)!</div>
                <div style="font-weight: 500; font-size: 0.66rem; opacity: 0.9; margin-top: 1px;">
                  ${t.deadlineInfo.remTimeText} — segera kumpulkan!
                </div>
              </div>
            </div>
          ` : '')}

          <div class="side-task-actions">
            <div class="side-task-actions-left">
              ${!isCompleted ? `
                <button type="button" class="btn-task-quick-submit" data-action="quick-submit-task" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-id="${t.id}" data-task-type="${t.type}" title="Klik untuk langsung menandai tugas ini sudah dikumpulkan">
                  <span>✓</span> Kumpulkan
                </button>
                <button type="button" class="btn-task-quick-upload" data-action="open-modal-submit-task" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-id="${t.id}" data-task-type="${t.type}" title="Buka form pengumpulan & lampirkan dokumen">
                  <span>📤</span> Form
                </button>
              ` : `
                <span class="deadline-status-badge status-completed">✓ Dikumpulkan</span>
                <button type="button" class="btn-task-quick-unsubmit" data-action="quick-unsubmit-task" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-id="${t.id}" data-task-type="${t.type}" title="Batalkan status pengumpulan">
                  Batalkan
                </button>
              `}
            </div>

            <button type="button" class="btn-task-link-open" data-open-task-course="${t.courseId}" title="Buka ruang kuliah ${escapeHtml(t.courseName)}">
              Buka →
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Event Listeners pada kartu agenda
    sidebarUpcomingTasksList.querySelectorAll('[data-action="quick-submit-task"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.getAttribute('data-course-id');
        const mId = btn.getAttribute('data-meeting-id');
        const tId = btn.getAttribute('data-task-id');
        const tType = btn.getAttribute('data-task-type');
        setTaskSubmission(cId, mId, tId, tType, true);
      });
    });

    sidebarUpcomingTasksList.querySelectorAll('[data-action="quick-unsubmit-task"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.getAttribute('data-course-id');
        const mId = btn.getAttribute('data-meeting-id');
        const tId = btn.getAttribute('data-task-id');
        const tType = btn.getAttribute('data-task-type');
        setTaskSubmission(cId, mId, tId, tType, false);
      });
    });

    sidebarUpcomingTasksList.querySelectorAll('[data-action="open-modal-submit-task"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.getAttribute('data-course-id');
        const mId = btn.getAttribute('data-meeting-id');
        const tId = btn.getAttribute('data-task-id');
        const tType = btn.getAttribute('data-task-type');
        openModalSubmitTask(cId, mId, tId, tType);
      });
    });

    sidebarUpcomingTasksList.querySelectorAll('[data-open-task-course]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.getAttribute('data-open-task-course');
        openCourse(cId);
      });
    });
  }

  function renderSidebarSchedule(dayName = 'Senin') {
    if (!sidebarScheduleList) return;

    const dayCourses = courses.filter(c => c.day.toLowerCase() === dayName.toLowerCase());

    if (dayCourses.length === 0) {
      sidebarScheduleList.innerHTML = `
        <div class="sched-mini-empty">
          Tidak ada perkuliahan pada hari ${dayName}.
        </div>
      `;
      return;
    }

    sidebarScheduleList.innerHTML = dayCourses.map(c => {
      const timeStart = c.time ? c.time.split(' s/d ')[0] : '';
      return `
        <div class="sched-mini-item" data-open-sched-course="${c.id}" style="border-left-color: ${c.color || 'var(--primary-maroon)'};" title="Buka ${escapeHtml(c.name)}">
          <div class="sched-mini-top">
            <span class="sched-mini-code" style="color: ${c.color || 'var(--primary-maroon)'};">${escapeHtml(c.code)}</span>
            <span class="sched-mini-time">🕒 ${escapeHtml(timeStart)}</span>
          </div>
          <div class="sched-mini-name">${escapeHtml(c.name)}</div>
          <div class="sched-mini-room">📍 ${escapeHtml(c.room)}</div>
        </div>
      `;
    }).join('');

    sidebarScheduleList.querySelectorAll('[data-open-sched-course]').forEach(el => {
      el.addEventListener('click', () => {
        const cId = el.getAttribute('data-open-sched-course');
        openCourse(cId);
      });
    });
  }

  // =========================================================================
  // RENDER MEETINGS (PERTEMUAN, MATERI, TUGAS INDIVIDU & KELOMPOK)
  // =========================================================================

  function renderMeetings() {
    updateGlobalStats();
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;

    const meetings = course.meetings || [];
    badgeMeetingCount.textContent = `${meetings.length} Pertemuan`;

    if (meetings.length === 0) {
      meetingsContainer.innerHTML = `
        <div class="empty-meetings-view">
          <div class="empty-icon">📂</div>
          <h3>Belum Ada Sesi Pertemuan</h3>
          <p>Mata kuliah ini belum memiliki sesi pertemuan. Klik tombol "+ Tambah Pertemuan Baru" untuk mulai menambahkan Pertemuan 1 beserta materi dan tugasnya.</p>
          <button class="btn-primary" id="btn-empty-add-meeting">
            <span>+</span> Tambah Pertemuan Pertama
          </button>
        </div>
      `;

      document.getElementById('btn-empty-add-meeting').addEventListener('click', () => {
        openAddMeetingModal();
      });
      return;
    }

    // Sort meetings by number ascending
    meetings.sort((a, b) => (a.number || 0) - (b.number || 0));

    meetingsContainer.innerHTML = meetings.map(m => {
      const materials = m.materials || [];
      const indivTasks = m.individualTasks || [];
      const groupTasks = m.groupTasks || [];

      // Render Materials HTML
      const materialsHtml = materials.length > 0 ? `
        <div class="item-list">
          ${materials.map(mat => `
            <div class="item-card">
              <div class="item-top">
                <div class="item-title-wrapper">
                  <span style="font-size: 1rem;">📄</span>
                  <div class="item-title">${escapeHtml(mat.title)}</div>
                </div>
                <div class="item-card-actions">
                  <button type="button" class="item-btn-edit" title="Edit Materi" data-action="edit-material" data-meeting-id="${m.id}" data-item-id="${mat.id}">
                    ✏️ Edit
                  </button>
                  <button type="button" class="item-btn-delete" title="Hapus Materi" data-action="delete-material" data-meeting-id="${m.id}" data-item-id="${mat.id}" data-item-name="${escapeHtml(mat.title)}">
                    🗑️
                  </button>
                </div>
              </div>
              ${mat.note ? `<div class="item-desc">${escapeHtml(mat.note)}</div>` : ''}
              ${mat.file ? `
                <div class="doc-attachment-card">
                  <div class="doc-info">
                    <span class="doc-icon">${getFileIcon(mat.file.name)}</span>
                    <div class="doc-text">
                      <span class="doc-name" title="${escapeHtml(mat.file.name)}">${escapeHtml(mat.file.name)}</span>
                      <span class="doc-size">${formatFileSize(mat.file.size)}</span>
                    </div>
                  </div>
                  <button class="btn-download-doc" data-action="download-file" data-file-id="${mat.file.id}" data-file-name="${escapeHtml(mat.file.name)}" title="Unduh Dokumen Materi">
                    📥 Unduh
                  </button>
                </div>
              ` : ''}
              ${mat.link ? `<a href="${escapeHtml(mat.link)}" target="_blank" rel="noopener noreferrer" class="item-link">🔗 Buka Tautan Materi</a>` : ''}
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="empty-box-state">
          <span>📭 Belum ada materi</span>
          <p>Klik "+ Materi" untuk mengunggah bahan ajar atau slide.</p>
        </div>
      `;

      // Helper Render Kartu Tugas (Individu & Kelompok) dengan Peringatan Tenggat Presisi
      function renderTaskItemCard(t, taskType) {
        const dInfo = getDeadlineDetails(t.deadline, t.completed, t.completedAt);
        const isIndiv = taskType === 'individual';
        const toggleAction = isIndiv ? 'toggle-task-indiv' : 'toggle-task-group';
        const editAction = isIndiv ? 'edit-task-indiv' : 'edit-task-group';
        const editTitle = isIndiv ? 'Edit Tugas Individu' : 'Edit Tugas Kelompok';
        const deleteAction = isIndiv ? 'delete-task-indiv' : 'delete-task-group';
        const deleteTitle = isIndiv ? 'Hapus Tugas Individu' : 'Hapus Tugas Kelompok';
        const downloadTitle = isIndiv ? 'Unduh Dokumen Tugas' : 'Unduh Dokumen Tugas Kelompok';
        const cardStateClass = t.completed
          ? 'completed'
          : (dInfo.status === 'overdue'
            ? 'is-card-overdue'
            : (dInfo.status === 'today'
              ? 'is-card-today'
              : (dInfo.status === 'approaching' ? 'is-card-approaching' : '')));

        return `
          <div class="item-card ${cardStateClass}">
            <div class="item-top">
              <div class="item-title-wrapper">
                <input type="checkbox" class="item-checkbox" data-action="${toggleAction}" data-meeting-id="${m.id}" data-task-id="${t.id}" ${t.completed ? 'checked' : ''} title="Tandai selesai / sudah dikumpulkan">
                <div class="item-title">${escapeHtml(t.title)}</div>
              </div>
              <div class="item-card-actions">
                <button type="button" class="item-btn-edit" title="${editTitle}" data-action="${editAction}" data-meeting-id="${m.id}" data-item-id="${t.id}">
                  ✏️ Edit
                </button>
                <button type="button" class="item-btn-delete" title="${deleteTitle}" data-action="${deleteAction}" data-meeting-id="${m.id}" data-item-id="${t.id}" data-item-name="${escapeHtml(t.title)}">
                  🗑️
                </button>
              </div>
            </div>
            ${t.desc ? `<div class="item-desc">${escapeHtml(t.desc)}</div>` : ''}
            ${t.file ? `
              <div class="doc-attachment-card task-attachment-box">
                <div class="doc-info">
                  <span class="doc-icon">${getFileIcon(t.file.name)}</span>
                  <div class="doc-text">
                    <span class="doc-name" title="${escapeHtml(t.file.name)}">${escapeHtml(t.file.name)}</span>
                    <span class="doc-size">${formatFileSize(t.file.size)}</span>
                  </div>
                </div>
                <button class="btn-download-doc" data-action="download-file" data-file-id="${t.file.id}" data-file-name="${escapeHtml(t.file.name)}" title="${downloadTitle}">
                  📥 Unduh File
                </button>
              </div>
            ` : ''}
            ${t.link ? `<a href="${escapeHtml(t.link)}" target="_blank" rel="noopener noreferrer" class="item-link">🔗 Tautan Dokumen / Drive</a>` : ''}
            ${t.completed && (t.submissionFile || t.submissionNote) ? `
              <div class="task-submission-proof">
                <div class="proof-header">
                  <span>📤 Bukti Pengumpulan Tugas</span>
                  ${dInfo.completedAtFormatted ? `<span class="proof-time">${dInfo.completedAtFormatted}</span>` : ''}
                </div>
                ${t.submissionNote ? `<div class="proof-note">💬 ${escapeHtml(t.submissionNote)}</div>` : ''}
                ${t.submissionFile ? `
                  <div class="doc-attachment-card proof-doc-card">
                    <div class="doc-info">
                      <span class="doc-icon">${getFileIcon(t.submissionFile.name)}</span>
                      <div class="doc-text">
                        <span class="doc-name" title="${escapeHtml(t.submissionFile.name)}">${escapeHtml(t.submissionFile.name)}</span>
                        <span class="doc-size">${formatFileSize(t.submissionFile.size)} • File Hasil Pengumpulan</span>
                      </div>
                    </div>
                    <button class="btn-download-doc" data-action="download-file" data-file-id="${t.submissionFile.id}" data-file-name="${escapeHtml(t.submissionFile.name)}" title="Unduh Bukti Pengumpulan">
                      📥 Unduh Bukti
                    </button>
                  </div>
                ` : ''}
              </div>
            ` : ''}

            <div class="item-meta is-meta-${dInfo.status}">
              <div class="item-meta-left">
                <div class="meta-badge-row">
                  <span class="deadline-tag ${dInfo.status}" title="${escapeHtml(dInfo.text)}">
                    ${dInfo.label}
                  </span>
                  <span class="submission-status-pill ${t.completed ? 'is-submitted' : (dInfo.status === 'overdue' ? 'is-overdue-unsubmitted' : (dInfo.status === 'today' ? 'is-today-unsubmitted' : 'is-unsubmitted'))}">
                    ${t.completed
            ? (dInfo.isLateSubmission ? `✓ Dikumpulkan (Terlambat ${dInfo.lateDays} Hari)` : '✓ Sudah Dikumpulkan')
            : (dInfo.status === 'overdue' ? 'Belum Dikumpulkan (Harusnya Sudah Dikumpulkan)' : 'Belum Dikumpulkan')}
                  </span>
                </div>
                <div class="meta-precision-detail">
                  ${!t.completed && dInfo.status === 'overdue' ? `
                    <span>📅 <strong>Batas Tenggat:</strong> ${dInfo.formattedDeadlineFull} (23:59 WIB) • Terlewat ${dInfo.overdueDetailText}</span>
                  ` : (!t.completed && dInfo.status === 'today' ? `
                    <span>📅 <strong>Batas Hari Ini:</strong> ${dInfo.formattedDeadlineFull} • ${dInfo.remTimeText}</span>
                  ` : (t.completed ? `
                    <span>📅 Tenggat: ${dInfo.formattedDeadline}${dInfo.completedAtFormatted ? ` • Dikumpulkan: <strong>${dInfo.completedAtFormatted}</strong>` : ''}</span>
                  ` : `
                    <span>📅 <strong>Batas Tenggat:</strong> ${dInfo.formattedDeadlineFull} (23:59 WIB)</span>
                  `))}
                </div>
              </div>

              <div class="item-meta-right">
                ${!t.completed ? `
                  <button type="button" class="btn-item-submit-action ${dInfo.status === 'overdue' ? 'is-overdue-btn' : ''}" data-action="open-modal-submit-task" data-course-id="${currentCourseId}" data-meeting-id="${m.id}" data-task-id="${t.id}" data-task-type="${taskType}">
                    <span>✓</span>
                    <span>Kumpulkan Tugas</span>
                  </button>
                ` : `
                  <button type="button" class="btn-item-edit-submission" data-action="open-modal-submit-task" data-course-id="${currentCourseId}" data-meeting-id="${m.id}" data-task-id="${t.id}" data-task-type="${taskType}" title="Lihat atau perbarui detail pengumpulan">
                    <span>📝</span>
                    <span>Detail</span>
                  </button>
                `}
              </div>
            </div>
          </div>
        `;
      }

      // Render Individual Tasks HTML
      const indivTasksHtml = indivTasks.length > 0 ? `
        <div class="item-list">
          ${indivTasks.map(t => renderTaskItemCard(t, 'individual')).join('')}
        </div>
      ` : `
        <div class="empty-box-state">
          <span>✨ Tidak ada tugas individu</span>
        </div>
      `;

      // Render Group Tasks HTML
      const groupTasksHtml = groupTasks.length > 0 ? `
        <div class="item-list">
          ${groupTasks.map(t => renderTaskItemCard(t, 'group')).join('')}
        </div>
      ` : `
        <div class="empty-box-state">
          <span>👥 Tidak ada tugas kelompok</span>
        </div>
      `;

      return `
        <div class="meeting-card" id="meeting-${m.id}">
          <div class="meeting-header">
            <div class="meeting-title-box">
              <div class="meeting-num-badge">P${m.number}</div>
              <div class="meeting-header-text">
                <h3>Pertemuan ${m.number}: ${escapeHtml(m.title)}</h3>
                <div class="meeting-date">🗓️ ${formatDate(m.date)}</div>
                ${m.file ? `
                  <div class="meeting-doc-pill">
                    <span class="pill-icon">${getFileIcon(m.file.name)}</span>
                    <span class="pill-name" title="${escapeHtml(m.file.name)}">${escapeHtml(m.file.name)}</span>
                    <button type="button" class="btn-download-pill" data-action="download-file" data-file-id="${m.file.id}" data-file-name="${escapeHtml(m.file.name)}" title="Unduh Dokumen Sesi">
                      📥 Unduh
                    </button>
                  </div>
                ` : ''}
              </div>
            </div>

            <div class="meeting-actions">
              <button class="btn-edit-outline" data-action="edit-meeting" data-meeting-id="${m.id}" title="Edit informasi sesi pertemuan">
                <span>✏️</span> Edit Pertemuan
              </button>
              <button class="btn-danger-outline" data-action="delete-meeting" data-meeting-id="${m.id}" data-meeting-name="Pertemuan ${m.number}: ${escapeHtml(m.title)}">
                <span>🗑️</span> Hapus Pertemuan
              </button>
            </div>
          </div>

          <div class="meeting-content">
            <!-- SECTION MATERI -->
            <div class="section-box">
              <div class="section-header">
                <div class="section-title">
                  <span>📖</span> Materi Perkuliahan
                </div>
                <button class="btn-add-item" data-action="open-add-material" data-meeting-id="${m.id}">
                  <span>+</span> Materi
                </button>
              </div>
              ${materialsHtml}
            </div>

            <!-- SECTION TUGAS (INDIVIDU & KELOMPOK) -->
            <div class="section-box">
              <div class="section-header">
                <div class="section-title">
                  <span>📝</span> Tugas Perkuliahan
                </div>
              </div>

              <!-- Subsection: Tugas Individu -->
              <div class="task-subsection">
                <div class="task-subsection-header">
                  <span class="task-type-badge individu">👤 Tugas Individu</span>
                  <button class="btn-add-item" data-action="open-add-task-indiv" data-meeting-id="${m.id}">
                    <span>+</span> Tugas Individu
                  </button>
                </div>
                ${indivTasksHtml}
              </div>

              <!-- Subsection: Tugas Kelompok -->
              <div class="task-subsection" style="margin-top: 0.5rem; padding-top: 0.75rem; border-top: 1px dashed var(--border-subtle);">
                <div class="task-subsection-header">
                  <span class="task-type-badge kelompok">👥 Tugas Kelompok</span>
                  <button class="btn-add-item" data-action="open-add-task-group" data-meeting-id="${m.id}">
                    <span>+</span> Tugas Kelompok
                  </button>
                </div>
                ${groupTasksHtml}
              </div>

            </div>
          </div>
        </div>
      `;
    }).join('');

    attachMeetingEvents();
  }

  // =========================================================================
  // ATTACH DYNAMIC EVENTS INSIDE MEETINGS
  // =========================================================================

  function attachMeetingEvents() {
    // 1. Delete Meeting
    meetingsContainer.querySelectorAll('[data-action="delete-meeting"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        const meetingName = btn.getAttribute('data-meeting-name');
        requestDeleteConfirmation(
          `Apakah Anda yakin ingin menghapus <strong>"${meetingName}"</strong>? Seluruh materi dan tugas di dalam pertemuan ini juga akan ikut terhapus.`,
          () => executeDeleteMeeting(meetingId)
        );
      });
    });

    // 1b. Edit Meeting
    meetingsContainer.querySelectorAll('[data-action="edit-meeting"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        openEditMeetingModal(meetingId);
      });
    });

    // 2. Open Add Material Modal
    meetingsContainer.querySelectorAll('[data-action="open-add-material"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        targetMeetingIdMaterial.value = meetingId;
        if (editItemIdMaterial) editItemIdMaterial.value = '';
        if (modalMaterialTitle) modalMaterialTitle.textContent = '📖 Tambah Materi Perkuliahan';
        if (btnSubmitMaterial) btnSubmitMaterial.textContent = 'Simpan Materi';
        formAddMaterial.reset();
        clearFileUpload(inputMaterialFile, fileInfoMaterial, fileNameMaterial, fileSizeMaterial);
        selectedMaterialFile = null;
        removeExistingMaterialFile = false;
        openModal(modalAddMaterial);
        inputMaterialTitle.focus();
      });
    });

    // 2b. Open Edit Material Modal
    meetingsContainer.querySelectorAll('[data-action="edit-material"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        const itemId = btn.getAttribute('data-item-id');
        openEditMaterialModal(meetingId, itemId);
      });
    });

    // 3. Delete Material
    meetingsContainer.querySelectorAll('[data-action="delete-material"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        const itemId = btn.getAttribute('data-item-id');
        const itemName = btn.getAttribute('data-item-name');
        requestDeleteConfirmation(
          `Hapus materi kuliah: <strong>"${itemName}"</strong>?`,
          () => executeDeleteMaterial(meetingId, itemId)
        );
      });
    });

    // 4. Open Add Individual Task Modal
    meetingsContainer.querySelectorAll('[data-action="open-add-task-indiv"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        targetMeetingIdTaskIndiv.value = meetingId;
        if (editItemIdTaskIndiv) editItemIdTaskIndiv.value = '';
        if (modalTaskIndivTitle) modalTaskIndivTitle.textContent = '👤 Tambah Tugas Individu';
        if (btnSubmitTaskIndiv) btnSubmitTaskIndiv.textContent = 'Simpan Tugas Individu';
        formAddTaskIndiv.reset();
        clearFileUpload(inputTaskIndivFile, fileInfoTaskIndiv, fileNameTaskIndiv, fileSizeTaskIndiv);
        selectedTaskIndivFile = null;
        removeExistingTaskIndivFile = false;
        // default deadline 7 days from now
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        inputTaskIndivDeadline.value = nextWeek.toISOString().split('T')[0];
        openModal(modalAddTaskIndiv);
        inputTaskIndivTitle.focus();
      });
    });

    // 4b. Open Edit Individual Task Modal
    meetingsContainer.querySelectorAll('[data-action="edit-task-indiv"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        const itemId = btn.getAttribute('data-item-id');
        openEditTaskIndivModal(meetingId, itemId);
      });
    });

    // 5. Delete Individual Task
    meetingsContainer.querySelectorAll('[data-action="delete-task-indiv"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        const itemId = btn.getAttribute('data-item-id');
        const itemName = btn.getAttribute('data-item-name');
        requestDeleteConfirmation(
          `Hapus tugas individu: <strong>"${itemName}"</strong>?`,
          () => executeDeleteTaskIndiv(meetingId, itemId)
        );
      });
    });

    // 6. Toggle Individual Task Checkbox
    meetingsContainer.querySelectorAll('[data-action="toggle-task-indiv"]').forEach(cb => {
      cb.addEventListener('change', () => {
        const meetingId = cb.getAttribute('data-meeting-id');
        const taskId = cb.getAttribute('data-task-id');
        toggleTaskCompletion('individual', meetingId, taskId, cb.checked);
      });
    });

    // 7. Open Add Group Task Modal
    meetingsContainer.querySelectorAll('[data-action="open-add-task-group"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        targetMeetingIdTaskGroup.value = meetingId;
        if (editItemIdTaskGroup) editItemIdTaskGroup.value = '';
        if (modalTaskGroupTitle) modalTaskGroupTitle.textContent = '👥 Tambah Tugas Kelompok';
        if (btnSubmitTaskGroup) btnSubmitTaskGroup.textContent = 'Simpan Tugas Kelompok';
        formAddTaskGroup.reset();
        clearFileUpload(inputTaskGroupFile, fileInfoTaskGroup, fileNameTaskGroup, fileSizeTaskGroup);
        selectedTaskGroupFile = null;
        removeExistingTaskGroupFile = false;
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 14);
        inputTaskGroupDeadline.value = nextWeek.toISOString().split('T')[0];
        openModal(modalAddTaskGroup);
        inputTaskGroupTitle.focus();
      });
    });

    // 7b. Open Edit Group Task Modal
    meetingsContainer.querySelectorAll('[data-action="edit-task-group"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        const itemId = btn.getAttribute('data-item-id');
        openEditTaskGroupModal(meetingId, itemId);
      });
    });

    // 8. Delete Group Task
    meetingsContainer.querySelectorAll('[data-action="delete-task-group"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const meetingId = btn.getAttribute('data-meeting-id');
        const itemId = btn.getAttribute('data-item-id');
        const itemName = btn.getAttribute('data-item-name');
        requestDeleteConfirmation(
          `Hapus tugas kelompok: <strong>"${itemName}"</strong>?`,
          () => executeDeleteTaskGroup(meetingId, itemId)
        );
      });
    });

    // 9. Toggle Group Task Checkbox
    meetingsContainer.querySelectorAll('[data-action="toggle-task-group"]').forEach(cb => {
      cb.addEventListener('change', () => {
        const meetingId = cb.getAttribute('data-meeting-id');
        const taskId = cb.getAttribute('data-task-id');
        toggleTaskCompletion('group', meetingId, taskId, cb.checked);
      });
    });

    // 9b. Open Modal Submit Task from Course Detail View
    meetingsContainer.querySelectorAll('[data-action="open-modal-submit-task"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.getAttribute('data-course-id');
        const mId = btn.getAttribute('data-meeting-id');
        const tId = btn.getAttribute('data-task-id');
        const tType = btn.getAttribute('data-task-type');
        openModalSubmitTask(cId, mId, tId, tType);
      });
    });

    // 10. Download Attached Document (IndexedDB)
    meetingsContainer.querySelectorAll('[data-action="download-file"]').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const fileId = btn.getAttribute('data-file-id');
        const fileName = btn.getAttribute('data-file-name');
        try {
          showToast('Mengunduh dokumen...', 'info');
          await FileStorage.downloadFile(fileId, fileName);
        } catch (err) {
          console.error(err);
          showToast('Gagal mengunduh: ' + err.message, 'danger');
        }
      });
    });
  }

  // =========================================================================
  // CRUD EXECUTION HANDLERS
  // =========================================================================

  function openAddMeetingModal() {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;

    formAddMeeting.reset();
    if (editMeetingId) editMeetingId.value = '';
    if (modalMeetingTitle) modalMeetingTitle.textContent = '📅 Tambah Sesi Pertemuan Baru';
    if (btnSubmitMeeting) btnSubmitMeeting.textContent = 'Simpan Pertemuan';
    clearFileUpload(inputMeetingFile, fileInfoMeeting, fileNameMeeting, fileSizeMeeting);
    selectedMeetingFile = null;
    removeExistingMeetingFile = false;
    if (inputMeetingLink) inputMeetingLink.value = '';

    const nextNum = (course.meetings ? course.meetings.length : 0) + 1;
    inputMeetingNumber.value = nextNum;
    inputMeetingDate.value = new Date().toISOString().split('T')[0];
    openModal(modalAddMeeting);
    inputMeetingTitle.focus();
  }

  function openEditMeetingModal(meetingId) {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course || !course.meetings) return;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting) return;

    formAddMeeting.reset();
    if (editMeetingId) editMeetingId.value = meeting.id;
    if (modalMeetingTitle) modalMeetingTitle.textContent = '✏️ Edit Sesi Pertemuan';
    if (btnSubmitMeeting) btnSubmitMeeting.textContent = 'Simpan Perubahan';
    clearFileUpload(inputMeetingFile, fileInfoMeeting, fileNameMeeting, fileSizeMeeting);
    selectedMeetingFile = null;
    removeExistingMeetingFile = false;

    inputMeetingNumber.value = meeting.number || 1;
    inputMeetingTitle.value = meeting.title || '';
    inputMeetingDate.value = meeting.date || new Date().toISOString().split('T')[0];
    if (inputMeetingLink) inputMeetingLink.value = meeting.link || '';
    if (meeting.file) {
      showExistingFileInUpload(fileInfoMeeting, fileNameMeeting, fileSizeMeeting, meeting.file);
    }

    openModal(modalAddMeeting);
    inputMeetingTitle.focus();
  }

  function openEditMaterialModal(meetingId, materialId) {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course || !course.meetings) return;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting || !meeting.materials) return;
    const mat = meeting.materials.find(item => item.id === materialId);
    if (!mat) return;

    formAddMaterial.reset();
    targetMeetingIdMaterial.value = meetingId;
    if (editItemIdMaterial) editItemIdMaterial.value = mat.id;
    if (modalMaterialTitle) modalMaterialTitle.textContent = '✏️ Edit Materi Perkuliahan';
    if (btnSubmitMaterial) btnSubmitMaterial.textContent = 'Simpan Perubahan';
    clearFileUpload(inputMaterialFile, fileInfoMaterial, fileNameMaterial, fileSizeMaterial);
    selectedMaterialFile = null;
    removeExistingMaterialFile = false;

    inputMaterialTitle.value = mat.title || '';
    inputMaterialNote.value = mat.note || '';
    if (inputMaterialLink) inputMaterialLink.value = mat.link || '';
    if (mat.file) {
      showExistingFileInUpload(fileInfoMaterial, fileNameMaterial, fileSizeMaterial, mat.file);
    }

    openModal(modalAddMaterial);
    inputMaterialTitle.focus();
  }

  function openEditTaskIndivModal(meetingId, taskId) {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course || !course.meetings) return;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting || !meeting.individualTasks) return;
    const task = meeting.individualTasks.find(t => t.id === taskId);
    if (!task) return;

    formAddTaskIndiv.reset();
    targetMeetingIdTaskIndiv.value = meetingId;
    if (editItemIdTaskIndiv) editItemIdTaskIndiv.value = task.id;
    if (modalTaskIndivTitle) modalTaskIndivTitle.textContent = '✏️ Edit Tugas Individu';
    if (btnSubmitTaskIndiv) btnSubmitTaskIndiv.textContent = 'Simpan Perubahan';
    clearFileUpload(inputTaskIndivFile, fileInfoTaskIndiv, fileNameTaskIndiv, fileSizeTaskIndiv);
    selectedTaskIndivFile = null;
    removeExistingTaskIndivFile = false;

    inputTaskIndivTitle.value = task.title || '';
    inputTaskIndivDesc.value = task.desc || '';
    inputTaskIndivDeadline.value = task.deadline || '';
    if (inputTaskIndivLink) inputTaskIndivLink.value = task.link || '';
    if (task.file) {
      showExistingFileInUpload(fileInfoTaskIndiv, fileNameTaskIndiv, fileSizeTaskIndiv, task.file);
    }

    openModal(modalAddTaskIndiv);
    inputTaskIndivTitle.focus();
  }

  function openEditTaskGroupModal(meetingId, taskId) {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course || !course.meetings) return;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting || !meeting.groupTasks) return;
    const task = meeting.groupTasks.find(t => t.id === taskId);
    if (!task) return;

    formAddTaskGroup.reset();
    targetMeetingIdTaskGroup.value = meetingId;
    if (editItemIdTaskGroup) editItemIdTaskGroup.value = task.id;
    if (modalTaskGroupTitle) modalTaskGroupTitle.textContent = '✏️ Edit Tugas Kelompok';
    if (btnSubmitTaskGroup) btnSubmitTaskGroup.textContent = 'Simpan Perubahan';
    clearFileUpload(inputTaskGroupFile, fileInfoTaskGroup, fileNameTaskGroup, fileSizeTaskGroup);
    selectedTaskGroupFile = null;
    removeExistingTaskGroupFile = false;

    inputTaskGroupTitle.value = task.title || '';
    inputTaskGroupDesc.value = task.desc || '';
    inputTaskGroupDeadline.value = task.deadline || '';
    if (inputTaskGroupLink) inputTaskGroupLink.value = task.link || '';
    if (task.file) {
      showExistingFileInUpload(fileInfoTaskGroup, fileNameTaskGroup, fileSizeTaskGroup, task.file);
    }

    openModal(modalAddTaskGroup);
    inputTaskGroupTitle.focus();
  }

  btnOpenAddMeeting.addEventListener('click', openAddMeetingModal);

  // Form Submit: Tambah / Edit Pertemuan (Async with IndexedDB)
  formAddMeeting.addEventListener('submit', async (e) => {
    e.preventDefault();
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;

    if (!course.meetings) course.meetings = [];

    const editingId = editMeetingId ? editMeetingId.value.trim() : '';
    const meetingLinkVal = inputMeetingLink ? inputMeetingLink.value.trim() : '';

    if (editingId) {
      const existingMeeting = course.meetings.find(m => m.id === editingId);
      if (!existingMeeting) return;

      let fileMeta = existingMeeting.file || null;
      if (removeExistingMeetingFile && fileMeta && fileMeta.id) {
        FileStorage.deleteFile(fileMeta.id);
        fileMeta = null;
      }
      if (selectedMeetingFile) {
        if (fileMeta && fileMeta.id) {
          FileStorage.deleteFile(fileMeta.id);
        }
        const fileId = 'file-' + Date.now();
        try {
          await FileStorage.saveFile(fileId, selectedMeetingFile);
          fileMeta = {
            id: fileId,
            name: selectedMeetingFile.name,
            size: selectedMeetingFile.size,
            type: selectedMeetingFile.type
          };
        } catch (err) {
          console.error('Gagal menyimpan file sesi pertemuan:', err);
        }
      }

      existingMeeting.number = parseInt(inputMeetingNumber.value, 10) || existingMeeting.number;
      existingMeeting.title = inputMeetingTitle.value.trim();
      existingMeeting.date = inputMeetingDate.value || existingMeeting.date;
      existingMeeting.file = fileMeta;
      existingMeeting.link = meetingLinkVal;

      saveData(courses);
      clearFileUpload(inputMeetingFile, fileInfoMeeting, fileNameMeeting, fileSizeMeeting);
      selectedMeetingFile = null;
      removeExistingMeetingFile = false;
      editMeetingId.value = '';
      closeModal(modalAddMeeting);
      renderMeetings();
      renderSidebarTasks();
      renderNotificationCenter();
      showToast(`Perubahan Pertemuan ${existingMeeting.number} berhasil disimpan!`, 'success');
      return;
    }

    let fileMeta = null;
    if (selectedMeetingFile) {
      const fileId = 'file-' + Date.now();
      try {
        await FileStorage.saveFile(fileId, selectedMeetingFile);
        fileMeta = {
          id: fileId,
          name: selectedMeetingFile.name,
          size: selectedMeetingFile.size,
          type: selectedMeetingFile.type
        };
      } catch (err) {
        console.error('Gagal menyimpan file sesi pertemuan:', err);
      }
    }

    const newMeeting = {
      id: 'meet-' + Date.now(),
      number: parseInt(inputMeetingNumber.value, 10) || (course.meetings.length + 1),
      title: inputMeetingTitle.value.trim(),
      date: inputMeetingDate.value || new Date().toISOString().split('T')[0],
      file: fileMeta,
      link: meetingLinkVal,
      materials: [],
      individualTasks: [],
      groupTasks: []
    };

    // Jika pengguna melampirkan file atau link, sertakan juga di daftar materi
    if (fileMeta || meetingLinkVal) {
      newMeeting.materials.push({
        id: 'mat-' + Date.now(),
        title: fileMeta ? fileMeta.name : `Bahan / Slide Sesi Pertemuan ${newMeeting.number}`,
        note: `Dokumen utama sesi Pertemuan ${newMeeting.number}: ${newMeeting.title}`,
        file: fileMeta,
        link: meetingLinkVal
      });
    }

    course.meetings.push(newMeeting);
    saveData(courses);
    clearFileUpload(inputMeetingFile, fileInfoMeeting, fileNameMeeting, fileSizeMeeting);
    selectedMeetingFile = null;
    removeExistingMeetingFile = false;
    closeModal(modalAddMeeting);
    renderMeetings();
    showToast(`Pertemuan ${newMeeting.number} beserta dokumen berhasil ditambahkan!`, 'success');
  });

  // Execute Delete Meeting (beserta file di dalamnya)
  function executeDeleteMeeting(meetingId) {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course || !course.meetings) return;

    const meeting = course.meetings.find(m => m.id === meetingId);
    if (meeting) {
      if (meeting.file && meeting.file.id) {
        FileStorage.deleteFile(meeting.file.id);
      }
      if (meeting.materials) {
        meeting.materials.forEach(mat => { if (mat.file && mat.file.id) FileStorage.deleteFile(mat.file.id); });
      }
      if (meeting.individualTasks) {
        meeting.individualTasks.forEach(t => { if (t.file && t.file.id) FileStorage.deleteFile(t.file.id); });
      }
      if (meeting.groupTasks) {
        meeting.groupTasks.forEach(t => { if (t.file && t.file.id) FileStorage.deleteFile(t.file.id); });
      }
    }

    course.meetings = course.meetings.filter(m => m.id !== meetingId);
    saveData(courses);
    renderMeetings();
    updateGlobalStats();
    renderSidebarTasks();
    renderNotificationCenter();
    renderDashboardAlertBanner();
    showToast('Pertemuan berhasil dihapus.', 'danger');
  }

  // Form Submit: Tambah / Edit Materi (Async with IndexedDB)
  formAddMaterial.addEventListener('submit', async (e) => {
    e.preventDefault();
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;

    const meetingId = targetMeetingIdMaterial.value;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting) return;

    if (!meeting.materials) meeting.materials = [];

    const editingMatId = editItemIdMaterial ? editItemIdMaterial.value.trim() : '';

    if (editingMatId) {
      const existingMat = meeting.materials.find(m => m.id === editingMatId);
      if (!existingMat) return;

      let fileMeta = existingMat.file || null;
      if (removeExistingMaterialFile && fileMeta && fileMeta.id) {
        FileStorage.deleteFile(fileMeta.id);
        fileMeta = null;
      }
      if (selectedMaterialFile) {
        if (fileMeta && fileMeta.id) {
          FileStorage.deleteFile(fileMeta.id);
        }
        const fileId = 'file-' + Date.now();
        try {
          await FileStorage.saveFile(fileId, selectedMaterialFile);
          fileMeta = {
            id: fileId,
            name: selectedMaterialFile.name,
            size: selectedMaterialFile.size,
            type: selectedMaterialFile.type
          };
        } catch (err) {
          console.error('Gagal menyimpan file:', err);
        }
      }

      existingMat.title = inputMaterialTitle.value.trim();
      existingMat.note = inputMaterialNote.value.trim();
      existingMat.link = inputMaterialLink.value.trim();
      existingMat.file = fileMeta;

      saveData(courses);
      clearFileUpload(inputMaterialFile, fileInfoMaterial, fileNameMaterial, fileSizeMaterial);
      selectedMaterialFile = null;
      removeExistingMaterialFile = false;
      editItemIdMaterial.value = '';
      closeModal(modalAddMaterial);
      renderMeetings();
      showToast('Perubahan materi perkuliahan berhasil disimpan!', 'success');
      return;
    }

    let fileMeta = null;
    if (selectedMaterialFile) {
      const fileId = 'file-' + Date.now();
      try {
        await FileStorage.saveFile(fileId, selectedMaterialFile);
        fileMeta = {
          id: fileId,
          name: selectedMaterialFile.name,
          size: selectedMaterialFile.size,
          type: selectedMaterialFile.type
        };
      } catch (err) {
        console.error('Gagal menyimpan file:', err);
      }
    }

    const newMaterial = {
      id: 'mat-' + Date.now(),
      title: inputMaterialTitle.value.trim(),
      note: inputMaterialNote.value.trim(),
      link: inputMaterialLink.value.trim(),
      file: fileMeta
    };

    meeting.materials.push(newMaterial);
    saveData(courses);
    clearFileUpload(inputMaterialFile, fileInfoMaterial, fileNameMaterial, fileSizeMaterial);
    selectedMaterialFile = null;
    removeExistingMaterialFile = false;
    closeModal(modalAddMaterial);
    renderMeetings();
    showToast('Materi perkuliahan berhasil ditambahkan!', 'success');
  });

  // Execute Delete Material
  function executeDeleteMaterial(meetingId, materialId) {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting || !meeting.materials) return;

    const mat = meeting.materials.find(m => m.id === materialId);
    if (mat && mat.file && mat.file.id) {
      FileStorage.deleteFile(mat.file.id);
    }

    meeting.materials = meeting.materials.filter(mat => mat.id !== materialId);
    saveData(courses);
    renderMeetings();
    showToast('Materi berhasil dihapus.', 'danger');
  }

  // Form Submit: Tambah / Edit Tugas Individu (Async with IndexedDB)
  formAddTaskIndiv.addEventListener('submit', async (e) => {
    e.preventDefault();
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;

    const meetingId = targetMeetingIdTaskIndiv.value;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting) return;

    if (!meeting.individualTasks) meeting.individualTasks = [];

    const editingTaskId = editItemIdTaskIndiv ? editItemIdTaskIndiv.value.trim() : '';

    if (editingTaskId) {
      const existingTask = meeting.individualTasks.find(t => t.id === editingTaskId);
      if (!existingTask) return;

      let fileMeta = existingTask.file || null;
      if (removeExistingTaskIndivFile && fileMeta && fileMeta.id) {
        FileStorage.deleteFile(fileMeta.id);
        fileMeta = null;
      }
      if (selectedTaskIndivFile) {
        if (fileMeta && fileMeta.id) {
          FileStorage.deleteFile(fileMeta.id);
        }
        const fileId = 'file-' + Date.now();
        try {
          await FileStorage.saveFile(fileId, selectedTaskIndivFile);
          fileMeta = {
            id: fileId,
            name: selectedTaskIndivFile.name,
            size: selectedTaskIndivFile.size,
            type: selectedTaskIndivFile.type
          };
        } catch (err) {
          console.error('Gagal menyimpan file:', err);
        }
      }

      existingTask.title = inputTaskIndivTitle.value.trim();
      existingTask.desc = inputTaskIndivDesc.value.trim();
      existingTask.deadline = inputTaskIndivDeadline.value;
      existingTask.link = inputTaskIndivLink ? inputTaskIndivLink.value.trim() : '';
      existingTask.file = fileMeta;

      saveData(courses);
      clearFileUpload(inputTaskIndivFile, fileInfoTaskIndiv, fileNameTaskIndiv, fileSizeTaskIndiv);
      selectedTaskIndivFile = null;
      removeExistingTaskIndivFile = false;
      editItemIdTaskIndiv.value = '';
      closeModal(modalAddTaskIndiv);
      renderMeetings();
      updateGlobalStats();
      renderSidebarTasks();
      renderNotificationCenter();
      renderDashboardAlertBanner();
      checkDeadlinesToastAlert(true);
      showToast('Perubahan tugas individu berhasil disimpan!', 'success');
      return;
    }

    let fileMeta = null;
    if (selectedTaskIndivFile) {
      const fileId = 'file-' + Date.now();
      try {
        await FileStorage.saveFile(fileId, selectedTaskIndivFile);
        fileMeta = {
          id: fileId,
          name: selectedTaskIndivFile.name,
          size: selectedTaskIndivFile.size,
          type: selectedTaskIndivFile.type
        };
      } catch (err) {
        console.error('Gagal menyimpan file:', err);
      }
    }

    const newTask = {
      id: 'ti-' + Date.now(),
      title: inputTaskIndivTitle.value.trim(),
      desc: inputTaskIndivDesc.value.trim(),
      deadline: inputTaskIndivDeadline.value,
      link: inputTaskIndivLink ? inputTaskIndivLink.value.trim() : '',
      file: fileMeta,
      completed: false
    };

    meeting.individualTasks.push(newTask);
    saveData(courses);
    clearFileUpload(inputTaskIndivFile, fileInfoTaskIndiv, fileNameTaskIndiv, fileSizeTaskIndiv);
    selectedTaskIndivFile = null;
    removeExistingTaskIndivFile = false;
    closeModal(modalAddTaskIndiv);
    renderMeetings();
    updateGlobalStats();
    renderSidebarTasks();
    renderNotificationCenter();
    renderDashboardAlertBanner();
    checkDeadlinesToastAlert(true);
    showToast('Tugas individu berhasil ditambahkan!', 'success');
  });

  // Execute Delete Tugas Individu
  function executeDeleteTaskIndiv(meetingId, taskId) {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting || !meeting.individualTasks) return;

    const task = meeting.individualTasks.find(t => t.id === taskId);
    if (task && task.file && task.file.id) {
      FileStorage.deleteFile(task.file.id);
    }

    meeting.individualTasks = meeting.individualTasks.filter(t => t.id !== taskId);
    saveData(courses);
    renderMeetings();
    updateGlobalStats();
    renderSidebarTasks();
    renderNotificationCenter();
    renderDashboardAlertBanner();
    showToast('Tugas individu berhasil dihapus.', 'danger');
  }

  // Form Submit: Tambah / Edit Tugas Kelompok (Async with IndexedDB)
  formAddTaskGroup.addEventListener('submit', async (e) => {
    e.preventDefault();
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;

    const meetingId = targetMeetingIdTaskGroup.value;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting) return;

    if (!meeting.groupTasks) meeting.groupTasks = [];

    const editingTaskId = editItemIdTaskGroup ? editItemIdTaskGroup.value.trim() : '';

    if (editingTaskId) {
      const existingTask = meeting.groupTasks.find(t => t.id === editingTaskId);
      if (!existingTask) return;

      let fileMeta = existingTask.file || null;
      if (removeExistingTaskGroupFile && fileMeta && fileMeta.id) {
        FileStorage.deleteFile(fileMeta.id);
        fileMeta = null;
      }
      if (selectedTaskGroupFile) {
        if (fileMeta && fileMeta.id) {
          FileStorage.deleteFile(fileMeta.id);
        }
        const fileId = 'file-' + Date.now();
        try {
          await FileStorage.saveFile(fileId, selectedTaskGroupFile);
          fileMeta = {
            id: fileId,
            name: selectedTaskGroupFile.name,
            size: selectedTaskGroupFile.size,
            type: selectedTaskGroupFile.type
          };
        } catch (err) {
          console.error('Gagal menyimpan file:', err);
        }
      }

      existingTask.title = inputTaskGroupTitle.value.trim();
      existingTask.desc = inputTaskGroupDesc.value.trim();
      existingTask.deadline = inputTaskGroupDeadline.value;
      existingTask.link = inputTaskGroupLink ? inputTaskGroupLink.value.trim() : '';
      existingTask.file = fileMeta;

      saveData(courses);
      clearFileUpload(inputTaskGroupFile, fileInfoTaskGroup, fileNameTaskGroup, fileSizeTaskGroup);
      selectedTaskGroupFile = null;
      removeExistingTaskGroupFile = false;
      editItemIdTaskGroup.value = '';
      closeModal(modalAddTaskGroup);
      renderMeetings();
      updateGlobalStats();
      renderSidebarTasks();
      renderNotificationCenter();
      renderDashboardAlertBanner();
      checkDeadlinesToastAlert(true);
      showToast('Perubahan tugas kelompok berhasil disimpan!', 'success');
      return;
    }

    let fileMeta = null;
    if (selectedTaskGroupFile) {
      const fileId = 'file-' + Date.now();
      try {
        await FileStorage.saveFile(fileId, selectedTaskGroupFile);
        fileMeta = {
          id: fileId,
          name: selectedTaskGroupFile.name,
          size: selectedTaskGroupFile.size,
          type: selectedTaskGroupFile.type
        };
      } catch (err) {
        console.error('Gagal menyimpan file:', err);
      }
    }

    const newTask = {
      id: 'tg-' + Date.now(),
      title: inputTaskGroupTitle.value.trim(),
      desc: inputTaskGroupDesc.value.trim(),
      deadline: inputTaskGroupDeadline.value,
      link: inputTaskGroupLink ? inputTaskGroupLink.value.trim() : '',
      file: fileMeta,
      completed: false
    };

    meeting.groupTasks.push(newTask);
    saveData(courses);
    clearFileUpload(inputTaskGroupFile, fileInfoTaskGroup, fileNameTaskGroup, fileSizeTaskGroup);
    selectedTaskGroupFile = null;
    removeExistingTaskGroupFile = false;
    closeModal(modalAddTaskGroup);
    renderMeetings();
    updateGlobalStats();
    renderSidebarTasks();
    renderNotificationCenter();
    renderDashboardAlertBanner();
    checkDeadlinesToastAlert(true);
    showToast('Tugas kelompok berhasil ditambahkan!', 'success');
  });

  // Execute Delete Tugas Kelompok
  function executeDeleteTaskGroup(meetingId, taskId) {
    const course = courses.find(c => c.id === currentCourseId);
    if (!course) return;
    const meeting = course.meetings.find(m => m.id === meetingId);
    if (!meeting || !meeting.groupTasks) return;

    const task = meeting.groupTasks.find(t => t.id === taskId);
    if (task && task.file && task.file.id) {
      FileStorage.deleteFile(task.file.id);
    }

    meeting.groupTasks = meeting.groupTasks.filter(t => t.id !== taskId);
    saveData(courses);
    renderMeetings();
    updateGlobalStats();
    renderSidebarTasks();
    renderNotificationCenter();
    renderDashboardAlertBanner();
    showToast('Tugas kelompok berhasil dihapus.', 'danger');
  }

  // Toggle Task Completion
  function toggleTaskCompletion(type, meetingId, taskId, isCompleted) {
    setTaskSubmission(currentCourseId, meetingId, taskId, type, isCompleted);
  }

  // Delete Confirmation Helper
  function requestDeleteConfirmation(messageHtml, callback) {
    deleteConfirmMessage.innerHTML = messageHtml;
    pendingDeleteAction = callback;
    openModal(modalConfirmDelete);
  }

  btnExecuteDelete.addEventListener('click', () => {
    if (typeof pendingDeleteAction === 'function') {
      pendingDeleteAction();
      pendingDeleteAction = null;
    }
    closeModal(modalConfirmDelete);
  });

  // =========================================================================
  // SEARCH & FILTER EVENTS
  // =========================================================================

  inputSearchMK.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderDashboard();
  });

  dayFiltersContainer.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      dayFiltersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDayFilter = btn.getAttribute('data-day');
      filterOnlyPending = false;
      if (activeDayFilter === 'all') {
        activePortalNavMode = 'all';
        updateNavHighlight(sideNavAll);
      } else {
        activePortalNavMode = 'today';
        portalScheduleDay = activeDayFilter;
        updateNavHighlight(sideNavToday);
      }
      renderDashboard();
    });
  });

  // =========================================================================
  // SIDEBAR NAVIGATION & WIDGET EVENTS (TAMPILKAN ISI LANGSUNG SAAT DIKLIK)
  // =========================================================================

  function ensureDashboardViewVisible() {
    if (viewCourseDetail && viewCourseDetail.classList.contains('active')) {
      currentCourseId = null;
      viewCourseDetail.classList.remove('active');
      if (viewDashboard) viewDashboard.classList.add('active');
    }
  }

  function focusPortalActivePanel() {
    const activePanel = document.getElementById('portal-active-view-panel');
    const coursesToolbar = document.getElementById('dashboard-courses-toolbar');
    const targetEl = (activePortalNavMode === 'all' || activePortalNavMode === 'today' || !activePanel || activePanel.classList.contains('hidden'))
      ? coursesToolbar
      : activePanel;

    if (targetEl) {
      setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        targetEl.style.boxShadow = '0 0 0 3px var(--primary-maroon)';
        setTimeout(() => { targetEl.style.boxShadow = ''; }, 1400);
      }, 60);
    }
  }

  function renderPortalNavDirectContent() {
    const mainPanel = document.getElementById('portal-active-view-panel');

    const allTasks = getAllTasks();
    const pendingTasks = allTasks.filter(t => !t.completed);
    const completedTasks = allTasks.filter(t => t.completed);

    // -----------------------------------------------------------------------
    // MODE 1 & 3: SEMUA MATA KULIAH ('all') & JADWAL KULIAH HARI INI ('today')
    // Langsung menampilkan halaman Cari Mata Kuliah, Kode Kelas, atau Ruangan
    // beserta filter Semua Hari (8), Senin (4), Selasa (2), Rabu (1), Kamis (1)
    // dan kartu mata kuliah sesuai hari yang dipilih
    // -----------------------------------------------------------------------
    if (activePortalNavMode === 'all' || activePortalNavMode === 'today') {
      if (mainPanel) {
        mainPanel.classList.add('hidden');
        mainPanel.innerHTML = '';
      }
      return;
    }

    // Untuk mode 'pending', 'clock', atau 'notes', tampilkan panel di area utama
    if (mainPanel) mainPanel.classList.remove('hidden');

    // -----------------------------------------------------------------------
    // MODE 4: JAM & WAKTU AKADEMIK SAAT INI ('clock')
    // -----------------------------------------------------------------------
    if (activePortalNavMode === 'clock') {
      const now = new Date();
      const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      const dayName = dayNames[now.getDay()];
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const fullDateStr = `${dayName}, ${now.getDate()} ${monthNames[now.getMonth()]} ${now.getFullYear()}`;
      const schedDay = ['Senin', 'Selasa', 'Rabu', 'Kamis'].includes(dayName) ? dayName : 'Senin';
      const todayCourses = courses.filter(c => c.day && c.day.toLowerCase() === schedDay.toLowerCase());

      if (mainPanel) {
        mainPanel.innerHTML = `
          <div class="portal-view-header">
            <div class="portal-view-title-wrap">
              <span class="portal-view-icon">🕒</span>
              <div>
                <h3 class="portal-view-title">Jam & Waktu Akademik Saat Ini: ${hh}:${mm} WIB</h3>
                <p class="portal-view-subtitle">📅 ${fullDateStr} • Menampilkan jadwal perkuliahan aktif hari ${schedDay} (${todayCourses.length} Mata Kuliah)</p>
              </div>
            </div>
            <div class="portal-view-badges">
              <span class="portal-stat-pill is-success">🟢 Waktu Server Aktif (${hh}:${mm} WIB)</span>
            </div>
          </div>
        `;
      }
      return;
    }

    // -----------------------------------------------------------------------
    // MODE 5: CATATAN CEPAT KULIAH ('notes')
    // -----------------------------------------------------------------------
    if (activePortalNavMode === 'notes') {
      const currentNotes = localStorage.getItem('portal_quick_notes') || '';
      if (mainPanel) {
        mainPanel.innerHTML = `
          <div class="portal-view-header">
            <div class="portal-view-title-wrap">
              <span class="portal-view-icon">📝</span>
              <div>
                <h3 class="portal-view-title">Catatan Cepat Perkuliahan</h3>
                <p class="portal-view-subtitle">Tulis pengingat tugas, poin penting dosen, atau jadwal kelompok Anda (otomatis tersimpan).</p>
              </div>
            </div>
            <div class="portal-view-badges">
              <span class="portal-stat-pill is-success" id="portal-notes-save-badge">✓ Tersimpan Otomatis</span>
            </div>
          </div>
          <div>
            <textarea id="portal-main-quick-notes" class="quick-notes-textarea" style="min-height: 110px; font-size: 0.85rem; margin-top: 0;" placeholder="Ketik catatan penting kuliah di sini...">${escapeHtml(currentNotes)}</textarea>
          </div>
        `;
        const mainNotesArea = document.getElementById('portal-main-quick-notes');
        const sideNotesArea = document.getElementById('sidebar-quick-notes');
        const saveBadge = document.getElementById('portal-notes-save-badge');
        if (mainNotesArea) {
          mainNotesArea.addEventListener('input', () => {
            localStorage.setItem('portal_quick_notes', mainNotesArea.value);
            if (sideNotesArea) sideNotesArea.value = mainNotesArea.value;
            if (saveBadge) saveBadge.textContent = '✓ Tersimpan Otomatis';
          });
        }
      }
      return;
    }

    // -----------------------------------------------------------------------
    // MODE 2: TUGAS BELUM SELESAI ('pending')
    // -----------------------------------------------------------------------
    if (activePortalNavMode === 'pending') {
      const tasksToDisplay = pendingTasks.length > 0 ? pendingTasks : allTasks;

      if (mainPanel) {
        mainPanel.innerHTML = `
          <div class="portal-view-header">
            <div class="portal-view-title-wrap">
              <span class="portal-view-icon">📝</span>
              <div>
                <h3 class="portal-view-title">
                  ${pendingTasks.length > 0
                    ? `Daftar Tugas Belum Selesai (${pendingTasks.length} Tugas Menunggu Pengumpulan)`
                    : `Semua Tugas Perkuliahan Sudah Selesai Dikumpulkan! (0 Belum Selesai)`}
                </h3>
                ${pendingTasks.length > 0 ? `
                  <p class="portal-view-subtitle">
                    Segera selesaikan dan kumpulkan tugas berikut sebelum melewati batas waktu.
                  </p>
                ` : ''}
              </div>
            </div>
            <div class="portal-view-badges">
              <span class="portal-stat-pill ${pendingTasks.length > 0 ? 'is-danger' : 'is-success'}">
                ⏳ Belum Selesai: ${pendingTasks.length}
              </span>
              <span class="portal-stat-pill is-success">
                ✓ Sudah Dikumpulkan: ${completedTasks.length}
              </span>
            </div>
          </div>

          <div class="portal-view-grid">
            ${tasksToDisplay.map(t => {
              const isOverdue = !t.completed && t.deadlineInfo.status === 'overdue';
              const docFile = t.submissionFile || t.file;
              const formattedSubmittedTime = t.completedAt ? formatDateTime(t.completedAt) : '';

              return `
                <div class="portal-quick-card" style="border-left-color: ${t.completed ? '#10b981' : (isOverdue ? '#dc2626' : '#f59e0b')}; cursor: default;">
                  <div class="portal-quick-top">
                    <div class="portal-course-badge-group">
                      <span class="portal-quick-code" style="background: ${t.courseColor || 'var(--primary-maroon)'};">${escapeHtml(t.courseCode)}</span>
                      <span class="portal-quick-coursename">${escapeHtml(t.courseName)}</span>
                    </div>
                    <span class="deadline-status-badge ${t.completed ? 'status-completed' : t.deadlineInfo.badgeClass}">
                      ${t.completed ? '✓ Sudah Dikumpulkan' : t.deadlineInfo.shortLabel}
                    </span>
                  </div>

                  <div class="portal-task-heading-row">
                    <div class="portal-quick-title">${escapeHtml(t.title)}</div>
                    <div class="portal-task-meta-chips">
                      <span class="portal-task-chip">${escapeHtml(t.typeLabel)}</span>
                      <span class="portal-task-chip">Pertemuan ${t.meetingNumber}</span>
                    </div>
                  </div>

                  <div class="portal-task-schedule-box">
                    <div class="portal-schedule-row">
                      <span class="portal-schedule-label">📅 Batas Tenggat</span>
                      <span class="portal-schedule-value">${formatDate(t.deadline)} (23:59 WIB)</span>
                    </div>
                    ${t.completed && formattedSubmittedTime ? `
                      <div class="portal-schedule-row">
                        <span class="portal-schedule-label">🕒 Waktu Dikumpulkan</span>
                        <span class="portal-schedule-value is-submitted">${escapeHtml(formattedSubmittedTime)}</span>
                      </div>
                    ` : ''}
                    ${isOverdue ? `
                      <div class="portal-schedule-row">
                        <span class="portal-schedule-label" style="color: #dc2626;">⚠️ Status Peringatan</span>
                        <span class="portal-schedule-value is-overdue">Belum Dikumpulkan (Lewat ${t.deadlineInfo.overdueDetailText})</span>
                      </div>
                    ` : ''}
                    ${docFile ? `
                      <div class="portal-schedule-row">
                        <span class="portal-schedule-label">📎 Dokumen Tugas</span>
                        <span class="portal-schedule-value" style="max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${escapeHtml(docFile.name)}">${escapeHtml(docFile.name)} (${formatFileSize(docFile.size)})</span>
                      </div>
                    ` : ''}
                  </div>

                  <div class="portal-quick-footer">
                    <div class="portal-footer-actions">
                      ${!t.completed ? `
                        <button type="button" class="btn-task-quick-submit" data-portal-submit-task="${t.id}" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-type="${t.type}">
                          ✓ Kumpulkan Tugas
                        </button>
                        <button type="button" class="btn-task-quick-upload" data-portal-form-task="${t.id}" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-type="${t.type}">
                          📤 Lampirkan File
                        </button>
                      ` : `
                        <button type="button" class="btn-task-quick-upload" data-portal-form-task="${t.id}" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-type="${t.type}">
                          📋 Detail / Edit Pengumpulan
                        </button>
                        <button type="button" class="btn-task-quick-unsubmit" data-portal-unsubmit-task="${t.id}" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-type="${t.type}">
                          Batalkan
                        </button>
                      `}
                    </div>
                    <button type="button" class="btn-task-link-open" data-portal-open-course="${t.courseId}">
                      Buka MK →
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }
    }

    // Bind interactive listeners for main dashboard portal panel
    if (mainPanel) {
      mainPanel.querySelectorAll('[data-portal-open-course]').forEach(el => {
        el.addEventListener('click', (e) => {
          if (e.target.closest('button:not([data-portal-open-course])')) return;
          playInteractiveSound('click');
          openCourse(el.getAttribute('data-portal-open-course'));
        });
      });

      mainPanel.querySelectorAll('[data-portal-submit-task]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          setTaskSubmission(
            btn.getAttribute('data-course-id'),
            btn.getAttribute('data-meeting-id'),
            btn.getAttribute('data-portal-submit-task'),
            btn.getAttribute('data-task-type'),
            true
          );
        });
      });

      mainPanel.querySelectorAll('[data-portal-unsubmit-task]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          setTaskSubmission(
            btn.getAttribute('data-course-id'),
            btn.getAttribute('data-meeting-id'),
            btn.getAttribute('data-portal-unsubmit-task'),
            btn.getAttribute('data-task-type'),
            false
          );
        });
      });

      mainPanel.querySelectorAll('[data-portal-form-task]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openModalSubmitTask(
            btn.getAttribute('data-course-id'),
            btn.getAttribute('data-meeting-id'),
            btn.getAttribute('data-portal-form-task'),
            btn.getAttribute('data-task-type')
          );
        });
      });
    }
  }

  function setDockActiveAction(actionName) {
    const collapsedDock = document.getElementById('sidebar-collapsed-dock');
    if (!collapsedDock) return;
    collapsedDock.querySelectorAll('.dock-icon-btn').forEach(b => {
      if (b.getAttribute('data-dock-action') === actionName) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });
  }

  function updateNavHighlight(activeBtn, customDockAction = null) {
    [sideNavAll, sideNavPending, sideNavToday, sideNavCalendar].forEach(btn => {
      if (btn) btn.classList.remove('active');
    });
    if (activeBtn) activeBtn.classList.add('active');

    const dockAction = customDockAction || (
      activeBtn === sideNavPending
        ? 'pending'
        : (activeBtn === sideNavToday
          ? 'today'
          : (activeBtn === sideNavCalendar ? 'calendar' : 'all'))
    );
    setDockActiveAction(dockAction);
  }

  function resetDayFilterButtons() {
    if (dayFiltersContainer) {
      dayFiltersContainer.querySelectorAll('.filter-btn').forEach(b => {
        if (b.getAttribute('data-day') === 'all') {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
    }
  }

  function syncDayFilterButtons(dayName) {
    if (dayFiltersContainer) {
      dayFiltersContainer.querySelectorAll('.filter-btn').forEach(b => {
        if (b.getAttribute('data-day').toLowerCase() === dayName.toLowerCase()) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
    }
  }

  if (sideNavAll) {
    sideNavAll.addEventListener('click', () => {
      playInteractiveSound('click');
      ensureDashboardViewVisible();
      activePortalNavMode = 'all';
      filterOnlyPending = false;
      activeDayFilter = 'all';
      searchQuery = '';
      if (inputSearchMK) inputSearchMK.value = '';
      updateNavHighlight(sideNavAll);
      resetDayFilterButtons();
      renderDashboard();
      focusPortalActivePanel();
      showToast('Menampilkan halaman Semua Mata Kuliah 📚', 'info');
    });
  }

  if (sideNavPending) {
    sideNavPending.addEventListener('click', () => {
      playInteractiveSound('click');
      ensureDashboardViewVisible();
      activePortalNavMode = 'pending';
      filterOnlyPending = true;
      activeDayFilter = 'all';
      updateNavHighlight(sideNavPending);
      resetDayFilterButtons();
      renderDashboard();
      focusPortalActivePanel();
      showToast('Menampilkan rincian tugas perkuliahan & status pengumpulan 📝', 'info');
    });
  }

  if (sideNavToday) {
    sideNavToday.addEventListener('click', () => {
      playInteractiveSound('click');
      ensureDashboardViewVisible();
      activePortalNavMode = 'today';
      filterOnlyPending = false;
      searchQuery = '';
      if (inputSearchMK) inputSearchMK.value = '';
      const today = sideBadgeToday ? sideBadgeToday.textContent.trim() : 'Senin';
      portalScheduleDay = ['Senin', 'Selasa', 'Rabu', 'Kamis'].includes(today) ? today : 'Senin';
      activeDayFilter = portalScheduleDay;
      updateNavHighlight(sideNavToday);
      syncDayFilterButtons(portalScheduleDay);
      renderDashboard();
      focusPortalActivePanel();
      showToast(`Menampilkan jadwal mata kuliah hari ${portalScheduleDay} ⚡`, 'info');
    });
  }

  if (sidebarScheduleTabs) {
    sidebarScheduleTabs.querySelectorAll('.sched-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        sidebarScheduleTabs.querySelectorAll('.sched-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        selectedScheduleDay = tab.getAttribute('data-day');
        renderSidebarSchedule(selectedScheduleDay);
      });
    });
  }

  if (btnSideGuide) {
    btnSideGuide.addEventListener('click', () => {
      showToast('Petunjuk: Klik mata kuliah di jadwal atau tugas di sidebar untuk langsung menuju ke materi/tugas terkait!', 'info');
    });
  }

  if (btnSideReset) {
    btnSideReset.addEventListener('click', () => {
      if (btnResetDemo) btnResetDemo.click();
    });
  }

  // Navigation Back / Home
  btnBackDashboard.addEventListener('click', () => {
    if (currentStudent) {
      showDashboard();
    } else {
      showLogin();
    }
  });

  brandHomeBtn.addEventListener('click', () => {
    if (currentStudent) {
      showDashboard();
    } else {
      showLogin();
    }
  });

  // Reset Demo Data
  btnResetDemo.addEventListener('click', () => {
    requestDeleteConfirmation(
      'PERINGATAN: tindakan ini akan menghapus seluruh pertemuan, materi, dan tugas tersimpan di akun Supabase. Lanjutkan hanya jika benar-benar ingin mengosongkan data.',
      () => {
        courses = resetData();
        showToast('Seluruh data berhasil direset.', 'info');
        if (currentCourseId) {
          renderMeetings();
        } else {
          renderDashboard();
        }
      }
    );
  });

  // Helper Escape HTML to prevent XSS
  function escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // =========================================================================
  // NOTIFICATION CENTER, ALERT BANNER & SUBMISSION LISTENERS
  // =========================================================================

  // 1. Notification Bell & Close Triggers
  if (btnNotifBell) {
    btnNotifBell.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleNotifDropdown();
    });
  }

  // Tombol Tutup (X) di header panel
  if (btnCloseNotif) {
    btnCloseNotif.addEventListener('click', (e) => {
      e.stopPropagation();
      closeNotifDropdown();
    });
  }

  // Tombol Tutup di footer panel
  if (btnCloseNotifFooter) {
    btnCloseNotifFooter.addEventListener('click', (e) => {
      e.stopPropagation();
      closeNotifDropdown();
    });
  }

  // Klik pada backdrop gelap di belakang panel notifikasi
  if (notifBackdrop) {
    notifBackdrop.addEventListener('click', (e) => {
      e.stopPropagation();
      closeNotifDropdown();
    });
  }

  // Tutup panel notifikasi saat klik di luar dropdown dan bukan tombol lonceng
  document.addEventListener('click', (e) => {
    if (notifDropdown && !notifDropdown.classList.contains('hidden')) {
      if (!notifDropdown.contains(e.target) && !btnNotifBell.contains(e.target)) {
        closeNotifDropdown();
      }
    }
  });

  // 2. Notification Filter Tabs
  if (notifFilterTabs) {
    notifFilterTabs.querySelectorAll('.notif-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        notifFilterTabs.querySelectorAll('.notif-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeNotifTab = tab.getAttribute('data-notif-tab');
        renderNotificationCenter();
      });
    });
  }

  // 3. Browser Notification Button
  if (btnEnableBrowserNotif) {
    btnEnableBrowserNotif.addEventListener('click', async () => {
      if (!('Notification' in window)) {
        showToast('Browser Anda belum mendukung Web Notification API.', 'info');
        return;
      }
      try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          showToast('Notifikasi desktop aktif! Anda akan diingatkan saat deadline mendekati.', 'success');
          if (labelBrowserNotif) labelBrowserNotif.textContent = 'Notifikasi Browser Aktif ✓';
          new Notification('My Academic - Pengingat Tenggat Kuliah', {
            body: 'Notifikasi aktif! Sistem akan mengingatkan Anda jika ada tugas mendekati batas waktu atau sudah lewat tenggat.',
            icon: 'favicon.ico'
          });
        } else {
          showToast('Izin notifikasi tidak diberikan oleh browser.', 'danger');
        }
      } catch (err) {
        console.error(err);
      }
    });
  }

  // 4. Alert Banner Actions
  if (btnBannerDismiss) {
    btnBannerDismiss.addEventListener('click', () => {
      deadlineBannerDismissed = true;
      if (dashboardDeadlineAlert) dashboardDeadlineAlert.classList.add('hidden');
    });
  }

  if (btnBannerViewAgenda) {
    btnBannerViewAgenda.addEventListener('click', () => {
      const widget = document.getElementById('sidebar-tasks-widget');
      if (widget) {
        widget.scrollIntoView({ behavior: 'smooth', block: 'center' });
        widget.style.boxShadow = '0 0 0 3px var(--accent-rose)';
        setTimeout(() => { widget.style.boxShadow = ''; }, 2000);
      }
    });
  }

  // 5. Sidebar Agenda Filter Tabs
  if (sidebarAgendaTabs) {
    sidebarAgendaTabs.querySelectorAll('.agenda-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        sidebarAgendaTabs.querySelectorAll('.agenda-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeAgendaTab = tab.getAttribute('data-agenda-tab');
        renderSidebarTasks();
      });
    });
  }

  // 6. Form Submission Modal (Modal 6)
  if (formSubmitTask) {
    formSubmitTask.addEventListener('submit', async (e) => {
      e.preventDefault();
      const courseId = submitTaskCourseId.value;
      const meetingId = submitTaskMeetingId.value;
      const taskId = submitTaskId.value;
      const taskType = submitTaskType.value;
      const note = (submitTaskNote.value || '').trim();
      const isConfirmed = checkConfirmSubmission.checked;

      if (!isConfirmed) {
        showToast('Harap centang kotak konfirmasi penyelesaian tugas.', 'danger');
        return;
      }

      let submissionFileRecord = null;
      if (selectedSubmitTaskFile) {
        const fileId = 'sub-file-' + Date.now();
        await FileStorage.saveFile(fileId, selectedSubmitTaskFile);
        submissionFileRecord = {
          id: fileId,
          name: selectedSubmitTaskFile.name,
          size: selectedSubmitTaskFile.size
        };
      }

      setTaskSubmission(courseId, meetingId, taskId, taskType, true, submissionFileRecord, note);
      closeModal(modalSubmitTask);
    });
  }

  // =========================================================================
  // SISTEM AUDIO FEEDBACK INTERAKTIF (WEB AUDIO API)
  // =========================================================================
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playInteractiveSound(type = 'click') {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(680, now + 0.08);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'complete') {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
          const noteOsc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          noteOsc.connect(noteGain);
          noteGain.connect(ctx.destination);
          noteOsc.type = 'sine';
          const noteTime = now + (idx * 0.075);
          noteOsc.frequency.setValueAtTime(freq, noteTime);
          noteGain.gain.setValueAtTime(0.14, noteTime);
          noteGain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.25);
          noteOsc.start(noteTime);
          noteOsc.stop(noteTime + 0.25);
        });
      } else if (type === 'theme') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      }
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  // =========================================================================
  // CELEBRATION CONFETTI ANIMATION
  // =========================================================================
  let confettiAnimationId = null;

  function triggerConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#e11d48', '#be123c', '#f43f5e', '#fb7185', '#facc15', '#10b981', '#3b82f6'];
    const particles = [];
    const particleCount = 75;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 350,
        y: canvas.height * 0.35 + (Math.random() - 0.5) * 120,
        w: Math.random() * 9 + 5,
        h: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.8) * 13,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        opacity: 1,
        decay: Math.random() * 0.012 + 0.008
      });
    }

    if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.vx *= 0.98;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.decay;

        if (p.opacity > 0 && p.y < canvas.height) {
          alive++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      });

      if (alive > 0) {
        confettiAnimationId = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    animate();
  }

  // =========================================================================
  // FAVORITE / PINNED COURSES
  // =========================================================================
  function toggleFavoriteCourse(courseId) {
    playInteractiveSound('pop');
    const idx = favCourses.indexOf(courseId);
    if (idx >= 0) {
      favCourses.splice(idx, 1);
      showToast('Mata kuliah dilepas dari daftar disematkan.', 'info');
    } else {
      favCourses.push(courseId);
      triggerConfetti();
      showToast('⭐ Mata kuliah berhasil disematkan di posisi teratas!', 'success');
    }
    localStorage.setItem('portal_fav_courses', JSON.stringify(favCourses));
    renderDashboard();
  }

  // =========================================================================
  // DYNAMIC GREETING & DAY FILTER COUNTS
  // =========================================================================
  function updateHeroGreeting() {
    const heroGreetingText = document.getElementById('hero-greeting-text');
    if (!heroGreetingText) return;

    const hour = new Date().getHours();
    let greeting = 'Halo';
    if (hour >= 4 && hour < 11) {
      greeting = 'Selamat Pagi';
    } else if (hour >= 11 && hour < 15) {
      greeting = 'Selamat Siang';
    } else if (hour >= 15 && hour < 18) {
      greeting = 'Selamat Sore';
    } else {
      greeting = 'Selamat Malam';
    }
    heroGreetingText.textContent = greeting;
  }

  function updateDayFilterCounts() {
    const days = ['Senin', 'Selasa', 'Rabu', 'Kamis'];
    const totalCount = courses.length;
    const countAllEl = document.getElementById('count-all');
    if (countAllEl) countAllEl.textContent = `(${totalCount})`;

    days.forEach(day => {
      const dayEl = document.getElementById(`count-${day.toLowerCase()}`);
      if (dayEl) {
        const count = courses.filter(c => c.day && c.day.toLowerCase() === day.toLowerCase()).length;
        dayEl.textContent = `(${count})`;
      }
    });
  }

  // =========================================================================
  // NUANSA TEMA WARNA MERAH
  // =========================================================================
  function initThemeNuance() {
    const btnThemeNuance = document.getElementById('btn-theme-nuance');
    const themeDropdownMenu = document.getElementById('theme-dropdown-menu');
    const currentThemeLabel = document.getElementById('current-theme-label');
    const btnHeroThemeToggle = document.getElementById('btn-hero-theme-toggle');

    const themeLabels = {
      'ruby-royale': '💎 Ruby Royale',
      'velvet-wine': '🍷 Velvet Burgundy',
      'sunset-rose': '🌅 Sunset Coral',
      'midnight-cherry': '🌌 Midnight Cherry'
    };

    function applyTheme(themeName) {
      currentTheme = themeName;
      document.documentElement.setAttribute('data-theme', themeName);
      localStorage.setItem('portal_theme_nuance', themeName);

      if (currentThemeLabel) {
        currentThemeLabel.textContent = themeLabels[themeName] || '💎 Ruby Royale';
      }

      if (themeDropdownMenu) {
        themeDropdownMenu.querySelectorAll('.theme-opt-btn').forEach(btn => {
          if (btn.getAttribute('data-theme') === themeName) {
            btn.classList.add('active');
          } else {
            btn.classList.remove('active');
          }
        });
      }
    }

    applyTheme(currentTheme);

    if (btnThemeNuance && themeDropdownMenu) {
      btnThemeNuance.addEventListener('click', (e) => {
        e.stopPropagation();
        playInteractiveSound('click');
        const isHidden = themeDropdownMenu.classList.contains('hidden');
        if (isHidden) {
          themeDropdownMenu.classList.remove('hidden');
          btnThemeNuance.classList.add('open');
        } else {
          themeDropdownMenu.classList.add('hidden');
          btnThemeNuance.classList.remove('open');
        }
      });

      themeDropdownMenu.querySelectorAll('.theme-opt-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const chosen = btn.getAttribute('data-theme');
          applyTheme(chosen);
          playInteractiveSound('theme');
          themeDropdownMenu.classList.add('hidden');
          btnThemeNuance.classList.remove('open');
          showToast(`Nuansa warna diubah ke: ${themeLabels[chosen]} ✨`, 'success');
        });
      });

      document.addEventListener('click', (e) => {
        if (!themeDropdownMenu.contains(e.target) && !btnThemeNuance.contains(e.target)) {
          themeDropdownMenu.classList.add('hidden');
          btnThemeNuance.classList.remove('open');
        }
      });
    }

    if (btnHeroThemeToggle) {
      btnHeroThemeToggle.addEventListener('click', () => {
        if (btnThemeNuance) {
          btnThemeNuance.scrollIntoView({ behavior: 'smooth', block: 'center' });
          btnThemeNuance.click();
        }
      });
    }
  }

  // =========================================================================
  // TOGGLE SUARA INTERAKTIF
  // =========================================================================
  function initSoundFeedback() {
    const btnSoundToggle = document.getElementById('btn-sound-toggle');
    const soundIcon = document.getElementById('sound-icon');
    if (!btnSoundToggle) return;

    function renderSoundState() {
      if (soundEnabled) {
        btnSoundToggle.classList.remove('muted');
        btnSoundToggle.title = 'Efek Suara: Aktif (Klik untuk membisukan)';
        if (soundIcon) soundIcon.textContent = '🔊';
      } else {
        btnSoundToggle.classList.add('muted');
        btnSoundToggle.title = 'Efek Suara: Bisu (Klik untuk mengaktifkan)';
        if (soundIcon) soundIcon.textContent = '🔇';
      }
    }

    renderSoundState();

    btnSoundToggle.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem('portal_sound_enabled', String(soundEnabled));
      renderSoundState();
      if (soundEnabled) {
        playInteractiveSound('pop');
        showToast('Efek suara interaktif diaktifkan 🔊', 'info');
      } else {
        showToast('Efek suara dibisukan 🔇', 'info');
      }
    });
  }

  // =========================================================================
  // JAM DIGITAL & WAKTU AKADEMIK SAAT INI (REAL-TIME DIGITAL CLOCK)
  // =========================================================================
  function initPomodoroTimer() {
    const btnScheduleToday = document.getElementById('btn-pomodoro-start');
    const btnFormatToggle = document.getElementById('btn-pomodoro-mode');
    const timeDisplay = document.getElementById('pomodoro-time-display');
    const zoneDisplay = document.getElementById('clock-zone-display');
    const modeTag = document.getElementById('pomodoro-mode-tag');
    const dateDisplay = document.getElementById('live-clock-date');
    const statusDisplay = document.getElementById('live-clock-status');
    const btnHeroClock = document.getElementById('btn-hero-focus-timer');

    if (!timeDisplay) return;

    let is24HourFormat = localStorage.getItem('portal_clock_24h') !== 'false';

    function parseTimeToMinutes(timePart) {
      if (!timePart) return null;
      const parts = timePart.trim().split(':');
      if (parts.length < 2) return null;
      const h = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10);
      if (isNaN(h) || isNaN(m)) return null;
      return h * 60 + m;
    }

    function getPeriodBadge(hour) {
      if (hour >= 0 && hour < 4) return '🌙 Dini Hari';
      if (hour >= 4 && hour < 11) return '🌅 Pagi';
      if (hour >= 11 && hour < 15) return '☀️ Siang';
      if (hour >= 15 && hour < 18) return '🌇 Sore';
      return '🌃 Malam';
    }

    function updateClock() {
      const now = new Date();
      const hours24 = now.getHours();
      const mins = now.getMinutes();

      let displayHours = hours24;
      let zoneText = 'WIB';
      if (!is24HourFormat) {
        zoneText = hours24 >= 12 ? 'PM' : 'AM';
        displayHours = hours24 % 12 || 12;
      }

      const hhStr = String(displayHours).padStart(2, '0');
      const mmStr = String(mins).padStart(2, '0');

      timeDisplay.textContent = `${hhStr}:${mmStr}`;
      if (zoneDisplay) {
        zoneDisplay.textContent = zoneText;
      }

      if (modeTag) {
        modeTag.textContent = getPeriodBadge(hours24);
      }

      if (btnHeroClock) {
        btnHeroClock.innerHTML = `<span>🕒 ${String(hours24).padStart(2, '0')}:${mmStr} WIB</span>`;
      }

      // Hari & Tanggal Lengkap Real-Time
      const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      const dayName = dayNames[now.getDay()];
      const fullDateStr = `📅 ${dayName}, ${now.getDate()} ${monthNames[now.getMonth()]} ${now.getFullYear()}`;
      if (dateDisplay) {
        dateDisplay.textContent = fullDateStr;
      }

      // Cek Status Perkuliahan Real-Time Berdasarkan Jam Saat Ini
      if (statusDisplay) {
        const todayCourses = courses.filter(c => c.day && c.day.toLowerCase() === dayName.toLowerCase());
        const nowTotalMins = hours24 * 60 + mins;

        if (todayCourses.length === 0) {
          statusDisplay.className = 'live-clock-status-bar';
          statusDisplay.textContent = `✨ Tidak ada jadwal kelas hari ${dayName} • Waktu Belajar Mandiri`;
        } else {
          let activeCourse = null;
          let upcomingCourse = null;
          let upcomingStartDiff = Infinity;

          todayCourses.forEach(c => {
            if (!c.time) return;
            const rangeParts = c.time.split('s/d');
            const startMins = parseTimeToMinutes(rangeParts[0]);
            const endMins = rangeParts[1] ? parseTimeToMinutes(rangeParts[1]) : (startMins ? startMins + 120 : null);

            if (startMins !== null && endMins !== null) {
              if (nowTotalMins >= startMins && nowTotalMins <= endMins) {
                activeCourse = c;
              } else if (startMins > nowTotalMins && (startMins - nowTotalMins) < upcomingStartDiff) {
                upcomingStartDiff = startMins - nowTotalMins;
                upcomingCourse = { course: c, startStr: rangeParts[0].trim().slice(0, 5) };
              }
            }
          });

          if (activeCourse) {
            statusDisplay.className = 'live-clock-status-bar is-active-class';
            statusDisplay.textContent = `🟢 Sedang Berlangsung: ${activeCourse.name} (${activeCourse.room})`;
          } else if (upcomingCourse) {
            statusDisplay.className = 'live-clock-status-bar';
            statusDisplay.textContent = `⏳ Kuliah Berikutnya: ${upcomingCourse.course.name} (${upcomingCourse.startStr} WIB)`;
          } else {
            statusDisplay.className = 'live-clock-status-bar';
            statusDisplay.textContent = `✅ Jadwal kuliah hari ${dayName} telah selesai`;
          }
        }
      }
    }

    function updateFormatButtonLabel() {
      if (btnFormatToggle) {
        btnFormatToggle.textContent = is24HourFormat ? '🕒 Format 24 Jam' : '🕒 Format 12 Jam';
      }
    }

    if (btnFormatToggle) {
      btnFormatToggle.addEventListener('click', () => {
        playInteractiveSound('click');
        is24HourFormat = !is24HourFormat;
        localStorage.setItem('portal_clock_24h', String(is24HourFormat));
        updateFormatButtonLabel();
        updateClock();
        showToast(
          `Format jam diubah ke ${is24HourFormat ? '24 Jam (WIB)' : '12 Jam (AM/PM)'} 🕒`,
          'info'
        );
      });
    }

    if (btnScheduleToday) {
      btnScheduleToday.addEventListener('click', () => {
        playInteractiveSound('pop');
        if (sideNavToday) {
          sideNavToday.click();
        }
      });
    }

    updateFormatButtonLabel();
    updateClock();
    if (pomodoroInterval) clearInterval(pomodoroInterval);
    pomodoroInterval = setInterval(updateClock, 1000);
  }

  // =========================================================================
  // CATATAN CEPAT KULIAH (SCRATCHPAD)
  // =========================================================================
  function initQuickNotes() {
    const notesTextarea = document.getElementById('sidebar-quick-notes');
    const notesSaveStatus = document.getElementById('notes-save-status');
    if (!notesTextarea) return;

    const savedNotes = localStorage.getItem('portal_quick_notes') || '';
    notesTextarea.value = savedNotes;

    let saveTimeout = null;
    notesTextarea.addEventListener('input', () => {
      if (notesSaveStatus) {
        notesSaveStatus.textContent = 'Menyimpan...';
        notesSaveStatus.style.color = '#f59e0b';
        notesSaveStatus.style.background = '#fef3c7';
        notesSaveStatus.style.borderColor = '#fde68a';
      }

      clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => {
        localStorage.setItem('portal_quick_notes', notesTextarea.value);
        if (notesSaveStatus) {
          notesSaveStatus.textContent = '✓ Tersimpan';
          notesSaveStatus.style.color = '#10b981';
          notesSaveStatus.style.background = '#ecfdf5';
          notesSaveStatus.style.borderColor = '#a7f3d0';
        }
      }, 500);
    });
  }

  // =========================================================================
  // HERO BANNER INTERAKTIVITAS & CHIPS KLIK
  // =========================================================================
  function initHeroInteractivity() {
    const chipFilterCourses = document.getElementById('chip-filter-courses');
    const chipFilterMeetings = document.getElementById('chip-filter-meetings');
    const chipFilterTasks = document.getElementById('chip-filter-tasks');
    const btnHeroQuickTask = document.getElementById('btn-hero-quick-task');
    const btnHeroFocusTimer = document.getElementById('btn-hero-focus-timer');

    if (chipFilterCourses) {
      chipFilterCourses.addEventListener('click', () => {
        playInteractiveSound('click');
        filterOnlyPending = false;
        activeDayFilter = 'all';
        resetDayFilterButtons();
        if (sideNavAll) updateNavHighlight(sideNavAll);
        renderDashboard();
        coursesGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        coursesGrid.style.transition = 'filter 0.3s ease';
        coursesGrid.style.filter = 'brightness(1.08)';
        setTimeout(() => { coursesGrid.style.filter = ''; }, 600);
      });
    }

    if (chipFilterMeetings) {
      chipFilterMeetings.addEventListener('click', () => {
        playInteractiveSound('click');
        coursesGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast('Pilih salah satu ruang kuliah di bawah untuk membuka sesi pertemuan dan modul materi.', 'info');
      });
    }

    function activatePendingFilter() {
      playInteractiveSound('click');
      filterOnlyPending = true;
      activeDayFilter = 'all';
      if (sideNavPending) updateNavHighlight(sideNavPending);
      resetDayFilterButtons();
      renderDashboard();
      coursesGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('Menampilkan mata kuliah yang memiliki tugas aktif belum selesai 📝', 'info');
    }

    if (chipFilterTasks) {
      chipFilterTasks.addEventListener('click', activatePendingFilter);
    }

    if (btnHeroQuickTask) {
      btnHeroQuickTask.addEventListener('click', activatePendingFilter);
    }

    if (btnHeroFocusTimer) {
      btnHeroFocusTimer.addEventListener('click', () => {
        playInteractiveSound('click');
        const pomo = document.getElementById('sidebar-pomodoro-widget');
        if (pomo) {
          pomo.scrollIntoView({ behavior: 'smooth', block: 'center' });
          pomo.style.boxShadow = '0 0 0 3px var(--primary-maroon)';
          setTimeout(() => { pomo.style.boxShadow = ''; }, 2000);
        }
      });
    }

    const profileCard = document.getElementById('sidebar-profile-card');
    if (profileCard) {
      profileCard.addEventListener('click', () => {
        playInteractiveSound('pop');
        const st = currentStudent || DEFAULT_STUDENT;
        const nimText = String(st.nim || DEFAULT_STUDENT.nim).replace(/^NIM:\s*/i, '');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(nimText).catch(() => { });
          showToast(`📋 Profil Mahasiswa: ${st.name} (NIM: ${nimText}) — NIM berhasil disalin ke clipboard! ✨`, 'success');
        } else {
          showToast(`📋 Profil Mahasiswa: ${st.name} (NIM: ${nimText}) • Status: Mahasiswa Aktif 🟢`, 'info');
        }
      });
    }
  }

  // =========================================================================
  // KALENDER AKADEMIK & JADWAL DEADLINE TUGAS INTERAKTIF
  // =========================================================================
  const calNowInit = new Date();
  let calCurrentYear = calNowInit.getFullYear();
  let calCurrentMonth = calNowInit.getMonth();
  let calSelectedDateStr = `${calNowInit.getFullYear()}-${String(calNowInit.getMonth() + 1).padStart(2, '0')}-${String(calNowInit.getDate()).padStart(2, '0')}`;
  let calInitialAutoSelectDone = false;

  function toDateKey(year, monthIndex, day) {
    return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function renderAcademicCalendar() {
    const calGrid = document.getElementById('calendar-days-grid');
    const calMonthLabel = document.getElementById('cal-month-year-label');
    const calSummary = document.getElementById('cal-month-summary');
    const calMonthJumps = document.getElementById('cal-task-month-jumps');
    const calSelectedPanel = document.getElementById('cal-selected-day-panel');
    const sideBadgeCalTasks = document.getElementById('side-badge-calendar-tasks');

    if (!calGrid || !calMonthLabel) return;

    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    const allTasks = getAllTasks();
    if (sideBadgeCalTasks) {
      sideBadgeCalTasks.textContent = String(allTasks.length);
    }

    // Kelompokkan tugas berdasarkan tanggal deadline (YYYY-MM-DD)
    const tasksByDate = {};
    const tasksByMonth = {};
    allTasks.forEach(t => {
      if (!t.deadline) return;
      const dKey = t.deadline.trim();
      if (!tasksByDate[dKey]) tasksByDate[dKey] = [];
      tasksByDate[dKey].push(t);

      const ymKey = dKey.slice(0, 7); // YYYY-MM
      if (!tasksByMonth[ymKey]) tasksByMonth[ymKey] = [];
      tasksByMonth[ymKey].push(t);
    });

    // Kelompokkan sesi pertemuan berdasarkan tanggal pelaksanaan (YYYY-MM-DD)
    const meetingsByDate = {};
    courses.forEach(c => {
      if (!c.meetings) return;
      c.meetings.forEach(m => {
        if (!m.date) return;
        const dKey = m.date.trim();
        if (!meetingsByDate[dKey]) meetingsByDate[dKey] = [];
        meetingsByDate[dKey].push({
          courseId: c.id,
          courseName: c.name,
          courseCode: c.code,
          meetingId: m.id,
          number: m.number,
          title: m.title,
          date: m.date
        });
      });
    });

    // Saat pertama kali dimuat, jika tanggal hari ini tidak memiliki tugas tetapi ada tugas aktif, pilih tanggal tugas terdekat/terakhir agar langsung terlihat di panel bawah
    if (!calInitialAutoSelectDone) {
      calInitialAutoSelectDone = true;
      if (!tasksByDate[calSelectedDateStr] && allTasks.length > 0) {
        const sortedTasks = [...allTasks].sort((a, b) => (a.deadline || '').localeCompare(b.deadline || ''));
        const overdueOrPending = sortedTasks.find(t => !t.completed) || sortedTasks[sortedTasks.length - 1];
        if (overdueOrPending && overdueOrPending.deadline) {
          calSelectedDateStr = overdueOrPending.deadline;
        }
      }
    }

    calMonthLabel.textContent = `${monthNames[calCurrentMonth]} ${calCurrentYear}`;

    // Render pintasan bulan yang memiliki jadwal tugas
    if (calMonthJumps) {
      const ymKeys = Object.keys(tasksByMonth).sort();
      const currentYm = `${calCurrentYear}-${String(calCurrentMonth + 1).padStart(2, '0')}`;
      if (ymKeys.length > 0) {
        calMonthJumps.innerHTML = ymKeys.map(ym => {
          const [yStr, mStr] = ym.split('-');
          const yNum = parseInt(yStr, 10);
          const mIdx = parseInt(mStr, 10) - 1;
          const count = tasksByMonth[ym].length;
          const isActive = ym === currentYm;
          return `
            <button type="button" class="btn-cal-jump-month ${isActive ? 'active' : ''}" data-jump-year="${yNum}" data-jump-month="${mIdx}" title="Lihat tugas pada bulan ${monthNames[mIdx]} ${yNum}">
              <span>📌 ${shortMonths[mIdx]} ${yNum} (${count} Tugas)</span>
            </button>
          `;
        }).join('');

        calMonthJumps.querySelectorAll('.btn-cal-jump-month').forEach(btn => {
          btn.addEventListener('click', () => {
            playInteractiveSound('click');
            calCurrentYear = parseInt(btn.getAttribute('data-jump-year'), 10);
            calCurrentMonth = parseInt(btn.getAttribute('data-jump-month'), 10);
            const ymPrefix = `${calCurrentYear}-${String(calCurrentMonth + 1).padStart(2, '0')}`;
            if (tasksByMonth[ymPrefix] && tasksByMonth[ymPrefix][0]) {
              calSelectedDateStr = tasksByMonth[ymPrefix][0].deadline;
            }
            renderAcademicCalendar();
          });
        });
      } else {
        calMonthJumps.innerHTML = '';
      }
    }

    // Hitung hari pertama bulan (Senin = 0 ... Minggu = 6)
    const firstDayOfMonth = new Date(calCurrentYear, calCurrentMonth, 1);
    const startWeekday = (firstDayOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(calCurrentYear, calCurrentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(calCurrentYear, calCurrentMonth, 0).getDate();

    const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;
    const now = new Date();
    const todayKey = toDateKey(now.getFullYear(), now.getMonth(), now.getDate());

    let visibleTasksCount = 0;
    const cellsHtml = [];

    for (let i = 0; i < totalCells; i++) {
      let cellYear = calCurrentYear;
      let cellMonth = calCurrentMonth;
      let cellDay = 1;
      let isOtherMonth = false;

      if (i < startWeekday) {
        isOtherMonth = true;
        cellDay = daysInPrevMonth - startWeekday + 1 + i;
        cellMonth = calCurrentMonth - 1;
        if (cellMonth < 0) {
          cellMonth = 11;
          cellYear -= 1;
        }
      } else if (i >= startWeekday + daysInMonth) {
        isOtherMonth = true;
        cellDay = i - (startWeekday + daysInMonth) + 1;
        cellMonth = calCurrentMonth + 1;
        if (cellMonth > 11) {
          cellMonth = 0;
          cellYear += 1;
        }
      } else {
        cellDay = i - startWeekday + 1;
      }

      const dateKey = toDateKey(cellYear, cellMonth, cellDay);
      const dayTasks = tasksByDate[dateKey] || [];
      const dayMeetings = meetingsByDate[dateKey] || [];

      visibleTasksCount += dayTasks.length;

      const isToday = dateKey === todayKey;
      const isSelected = dateKey === calSelectedDateStr;
      const hasOverdue = dayTasks.some(t => !t.completed && t.deadlineInfo.status === 'overdue');
      const hasApproaching = dayTasks.some(t => !t.completed && (t.deadlineInfo.status === 'today' || t.deadlineInfo.status === 'approaching'));
      const hasCompletedOnly = dayTasks.length > 0 && dayTasks.every(t => t.completed);

      const cellClasses = [
        'cal-day-cell',
        isOtherMonth ? 'is-other-month' : '',
        isToday ? 'is-today' : '',
        isSelected ? 'is-selected' : '',
        hasOverdue ? 'has-overdue' : (hasApproaching ? 'has-approaching' : (hasCompletedOnly ? 'has-completed-only' : ''))
      ].filter(Boolean).join(' ');

      const dayLabel = isOtherMonth ? `${cellDay} ${shortMonths[cellMonth]}` : `${cellDay}`;

      // Render daftar tugas langsung di dalam kotak tanggal kalender
      const tasksBoxesHtml = dayTasks.map(t => {
        const statusClass = t.completed ? 'status-completed' : `status-${t.deadlineInfo.status}`;
        const statusIcon = t.completed ? '✓' : t.deadlineInfo.icon;
        const statusShort = t.completed
          ? (t.deadlineInfo.isLateSubmission ? `Terlambat ${t.deadlineInfo.lateDays}h` : 'Sudah Dikumpulkan')
          : (t.deadlineInfo.status === 'overdue'
            ? `Lewat ${t.deadlineInfo.overdueDays}h`
            : (t.deadlineInfo.status === 'today' ? 'Hari Ini 23:59' : t.deadlineInfo.shortLabel));

        return `
          <div class="cal-box-task-item ${statusClass}" data-cal-task-click="true" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-id="${t.id}" data-task-type="${t.type}" data-date-key="${dateKey}" title="${escapeHtml(t.title)} — ${escapeHtml(t.courseName)} (Tenggat: ${t.deadlineInfo.formattedDeadlineFull}, 23:59 WIB)">
            <div class="cal-task-title-line">${statusIcon} ${escapeHtml(t.title)}</div>
            <div class="cal-task-sub-line">
              <span>${escapeHtml(t.courseCode)}</span>
              <span>•</span>
              <span>${statusShort}</span>
            </div>
          </div>
        `;
      }).join('');

      const meetingsBoxesHtml = dayMeetings.map(m => `
        <div class="cal-box-meeting-item" title="Sesi Pertemuan ${m.number}: ${escapeHtml(m.title)} (${escapeHtml(m.courseName)})">
          📖 P${m.number}: ${escapeHtml(m.courseName)}
        </div>
      `).join('');

      cellsHtml.push(`
        <div class="${cellClasses}" data-cal-date="${dateKey}">
          <div class="cal-day-top">
            <span class="cal-day-number">
              ${dayLabel}
              ${isToday ? '<span class="cal-today-badge">Hari Ini</span>' : ''}
            </span>
            ${dayTasks.length > 0 ? `<span class="cal-day-count-pill">${dayTasks.length} Tugas</span>` : ''}
          </div>
          <div class="cal-day-events">
            ${tasksBoxesHtml}
            ${meetingsBoxesHtml}
          </div>
        </div>
      `);
    }

    calGrid.innerHTML = cellsHtml.join('');

    if (calSummary) {
      calSummary.textContent = visibleTasksCount > 0
        ? `Terdapat ${visibleTasksCount} jadwal deadline tugas pada tampilan kalender ${monthNames[calCurrentMonth]} ${calCurrentYear} • Klik tugas pada kotak kalender untuk detail/pengumpulan.`
        : `Tidak ada tenggat tugas pada bulan ${monthNames[calCurrentMonth]} ${calCurrentYear} • Gunakan tombol bulan atau pintasan di bawah untuk melihat jadwal tugas.`;
    }

    // Event klik pada kotak tanggal
    calGrid.querySelectorAll('.cal-day-cell').forEach(cell => {
      cell.addEventListener('click', () => {
        playInteractiveSound('click');
        calSelectedDateStr = cell.getAttribute('data-cal-date');
        renderAcademicCalendar();
      });
    });

    // Event klik langsung pada item tugas di dalam kotak kalender
    calGrid.querySelectorAll('[data-cal-task-click="true"]').forEach(taskBox => {
      taskBox.addEventListener('click', (e) => {
        e.stopPropagation();
        playInteractiveSound('pop');
        const cId = taskBox.getAttribute('data-course-id');
        const mId = taskBox.getAttribute('data-meeting-id');
        const tId = taskBox.getAttribute('data-task-id');
        const tType = taskBox.getAttribute('data-task-type');
        const dKey = taskBox.getAttribute('data-date-key');
        if (dKey) calSelectedDateStr = dKey;
        renderAcademicCalendar();
        openModalSubmitTask(cId, mId, tId, tType);
      });
    });

    // Render Panel Detail Tanggal Terpilih di Bawah Grid
    if (calSelectedPanel) {
      const selTasks = tasksByDate[calSelectedDateStr] || [];
      const selMeetings = meetingsByDate[calSelectedDateStr] || [];
      const formattedSelDate = formatDateWithDay(calSelectedDateStr);

      if (selTasks.length === 0 && selMeetings.length === 0) {
        calSelectedPanel.innerHTML = `
          <div class="cal-selected-header">
            <div class="cal-selected-title">📌 Rincian Tanggal: ${formattedSelDate}</div>
            <span class="cal-selected-badge">Kosong (Tidak Ada Tenggat Tugas)</span>
          </div>
          <div style="font-size: 0.78rem; color: var(--text-muted);">
            Tidak ada jadwal deadline tugas maupun sesi pertemuan pada tanggal ini. Klik kotak tanggal yang memiliki kartu tugas untuk melihat rinciannya.
          </div>
        `;
      } else {
        const tasksDetailHtml = selTasks.map(t => {
          const dInfo = t.deadlineInfo;
          const statusClass = t.completed ? 'status-completed' : `status-${dInfo.status}`;
          return `
            <div class="cal-detail-card ${statusClass}">
              <div class="cal-detail-info">
                <div class="cal-detail-top-row">
                  <span class="side-task-course-pill" style="background: ${t.courseColor};">
                    ${escapeHtml(t.courseCode)} • ${escapeHtml(t.courseName)}
                  </span>
                  <span class="deadline-status-badge ${dInfo.badgeClass}">
                    ${dInfo.label}
                  </span>
                  <span class="submission-status-pill ${t.completed ? 'is-submitted' : (dInfo.status === 'overdue' ? 'is-overdue-unsubmitted' : 'is-unsubmitted')}">
                    ${t.completed
              ? (dInfo.isLateSubmission ? `✓ Dikumpulkan (Terlambat ${dInfo.lateDays} Hari)` : '✓ Sudah Dikumpulkan')
              : (dInfo.status === 'overdue' ? 'Belum Dikumpulkan (Harusnya Sudah Dikumpulkan)' : 'Belum Dikumpulkan')}
                  </span>
                </div>
                <div class="cal-detail-task-title">${escapeHtml(t.title)} (${t.typeLabel})</div>
                <div class="cal-detail-meta">
                  📅 <strong>Tenggat:</strong> ${dInfo.formattedDeadlineFull} (23:59 WIB) • Pertemuan ${t.meetingNumber}: ${escapeHtml(t.meetingTitle)}
                  ${t.completed && dInfo.completedAtFormatted ? ` • 📤 <strong>Dikumpulkan:</strong> ${dInfo.completedAtFormatted}` : ''}
                </div>
              </div>
              <div class="cal-detail-actions">
                <button type="button" class="btn-cal-detail-action primary" data-cal-submit="true" data-course-id="${t.courseId}" data-meeting-id="${t.meetingId}" data-task-id="${t.id}" data-task-type="${t.type}">
                  ${t.completed ? '📝 Detail Pengumpulan' : '📤 Kumpulkan Tugas'}
                </button>
                <button type="button" class="btn-cal-detail-action" data-cal-open-course="${t.courseId}">
                  🏫 Buka Ruang Kuliah
                </button>
              </div>
            </div>
          `;
        }).join('');

        const meetingsDetailHtml = selMeetings.map(m => `
          <div class="cal-detail-card" style="border-left-color: #7c3aed;">
            <div class="cal-detail-info">
              <div class="cal-detail-top-row">
                <span class="side-task-course-pill" style="background: #7c3aed;">
                  📖 Sesi Pertemuan ${m.number}
                </span>
                <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted);">${escapeHtml(m.courseCode)} - ${escapeHtml(m.courseName)}</span>
              </div>
              <div class="cal-detail-task-title">Pertemuan ${m.number}: ${escapeHtml(m.title)}</div>
            </div>
            <div class="cal-detail-actions">
              <button type="button" class="btn-cal-detail-action" data-cal-open-course="${m.courseId}">
                🏫 Buka Pertemuan →
              </button>
            </div>
          </div>
        `).join('');

        calSelectedPanel.innerHTML = `
          <div class="cal-selected-header">
            <div class="cal-selected-title">📌 Jadwal & Deadline pada ${formattedSelDate}</div>
            <span class="cal-selected-badge">${selTasks.length} Tugas • ${selMeetings.length} Pertemuan</span>
          </div>
          <div class="cal-selected-items-list">
            ${tasksDetailHtml}
            ${meetingsDetailHtml}
          </div>
        `;

        calSelectedPanel.querySelectorAll('[data-cal-submit="true"]').forEach(btn => {
          btn.addEventListener('click', () => {
            playInteractiveSound('pop');
            openModalSubmitTask(
              btn.getAttribute('data-course-id'),
              btn.getAttribute('data-meeting-id'),
              btn.getAttribute('data-task-id'),
              btn.getAttribute('data-task-type')
            );
          });
        });

        calSelectedPanel.querySelectorAll('[data-cal-open-course]').forEach(btn => {
          btn.addEventListener('click', () => {
            playInteractiveSound('click');
            openCourse(btn.getAttribute('data-cal-open-course'));
          });
        });
      }
    }
  }

  function initAcademicCalendar() {
    const btnPrev = document.getElementById('btn-cal-prev');
    const btnNext = document.getElementById('btn-cal-next');
    const btnToday = document.getElementById('btn-cal-today');
    const btnToggle = document.getElementById('btn-cal-toggle-view');
    const calBody = document.getElementById('calendar-collapsible-body');
    const sideNavCalendar = document.getElementById('side-nav-calendar');
    const btnHeroCalendar = document.getElementById('btn-hero-calendar');
    const calSection = document.getElementById('dashboard-calendar-section');

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        playInteractiveSound('click');
        calCurrentMonth -= 1;
        if (calCurrentMonth < 0) {
          calCurrentMonth = 11;
          calCurrentYear -= 1;
        }
        renderAcademicCalendar();
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        playInteractiveSound('click');
        calCurrentMonth += 1;
        if (calCurrentMonth > 11) {
          calCurrentMonth = 0;
          calCurrentYear += 1;
        }
        renderAcademicCalendar();
      });
    }

    if (btnToday) {
      btnToday.addEventListener('click', () => {
        playInteractiveSound('pop');
        const now = new Date();
        calCurrentYear = now.getFullYear();
        calCurrentMonth = now.getMonth();
        calSelectedDateStr = toDateKey(now.getFullYear(), now.getMonth(), now.getDate());
        renderAcademicCalendar();
        showToast('Kalender dikembalikan ke tanggal hari ini 📍', 'info');
      });
    }

    if (btnToggle && calBody) {
      btnToggle.addEventListener('click', () => {
        playInteractiveSound('click');
        const isHidden = calBody.classList.toggle('hidden');
        btnToggle.textContent = isHidden ? '▸ Tampilkan Kalender' : '▾ Sembunyikan';
      });
    }

    function scrollToCalendar() {
      playInteractiveSound('click');
      ensureDashboardViewVisible();
      updateNavHighlight(sideNavCalendar, 'calendar');
      if (calBody && calBody.classList.contains('hidden')) {
        calBody.classList.remove('hidden');
        if (btnToggle) btnToggle.textContent = '▾ Sembunyikan';
      }
      if (calSection) {
        calSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        calSection.style.boxShadow = '0 0 0 3px var(--primary-maroon)';
        setTimeout(() => { calSection.style.boxShadow = ''; }, 1800);
      }
    }

    if (sideNavCalendar) {
      sideNavCalendar.addEventListener('click', scrollToCalendar);
    }

    if (btnHeroCalendar) {
      btnHeroCalendar.addEventListener('click', scrollToCalendar);
    }

    renderAcademicCalendar();
  }

  // =========================================================================
  // INTERAKTIVITAS BUKA / TUTUP SIDEBAR MENGGUNAKAN SATU TOMBOL ">" TUNGGAL
  // =========================================================================
  function initInteractiveSidebar() {
    const dashboardLayout = document.getElementById('dashboard-layout');
    const sidebarEl = document.getElementById('dashboard-sidebar');
    const collapsedDock = document.getElementById('sidebar-collapsed-dock');
    const btnSingleToggle = document.getElementById('btn-sidebar-single-toggle');
    const dockProfileBtn = document.getElementById('dock-profile-btn');
    const sidebarProfileCard = document.getElementById('sidebar-profile-card');
    const sidebarNameRow = sidebarProfileCard ? sidebarProfileCard.querySelector('.sidebar-student-name-row') : null;

    if (!dashboardLayout || !sidebarEl) return;

    const SIDEBAR_OPEN_KEY = 'portal_sidebar_closed_v2';
    let isSidebarClosed = localStorage.getItem(SIDEBAR_OPEN_KEY) === 'true';

    function applySidebarOpenState(closed) {
      isSidebarClosed = closed;
      localStorage.setItem(SIDEBAR_OPEN_KEY, String(closed));

      if (closed) {
        dashboardLayout.classList.add('sidebar-collapsed');
        if (collapsedDock) {
          collapsedDock.classList.remove('hidden');
          if (btnSingleToggle && btnSingleToggle.parentElement !== collapsedDock) {
            collapsedDock.insertBefore(btnSingleToggle, collapsedDock.firstChild);
          }
        }
        if (btnSingleToggle) btnSingleToggle.classList.remove('is-open');
      } else {
        dashboardLayout.classList.remove('sidebar-collapsed');
        if (collapsedDock) collapsedDock.classList.add('hidden');
        if (btnSingleToggle) {
          btnSingleToggle.classList.add('is-open');
          if (sidebarNameRow && btnSingleToggle.parentElement !== sidebarNameRow) {
            sidebarNameRow.appendChild(btnSingleToggle);
          } else if (sidebarProfileCard && !sidebarNameRow && btnSingleToggle.parentElement !== sidebarProfileCard) {
            sidebarProfileCard.appendChild(btnSingleToggle);
          }
        }
      }
    }

    if (btnSingleToggle) {
      btnSingleToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        playInteractiveSound('click');
        applySidebarOpenState(!isSidebarClosed);
      });
    }

    if (dockProfileBtn) {
      dockProfileBtn.addEventListener('click', () => {
        playInteractiveSound('click');
        applySidebarOpenState(false);
      });
    }

    // Buka otomatis jika pengguna mengklik pintasan Jam / Agenda dari Hero Banner
    const btnHeroFocusTimer = document.getElementById('btn-hero-focus-timer');
    const btnBannerViewAgenda = document.getElementById('btn-banner-view-agenda');
    [btnHeroFocusTimer, btnBannerViewAgenda].forEach(btn => {
      if (btn) {
        btn.addEventListener('click', () => {
          applySidebarOpenState(false);
        });
      }
    });

    // Interaksi Tombol Ikon pada Mini Dock
    if (collapsedDock) {
      const dockBtns = collapsedDock.querySelectorAll('.dock-icon-btn');
      dockBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          playInteractiveSound('click');
          const action = btn.getAttribute('data-dock-action');

          // Tandai ikon yang diklik menjadi aktif (berwarna merah maroon) secara langsung
          setDockActiveAction(action);

          if (action === 'all' && sideNavAll) {
            sideNavAll.click();
          } else if (action === 'pending' && sideNavPending) {
            sideNavPending.click();
          } else if (action === 'today' && sideNavToday) {
            sideNavToday.click();
          } else if (action === 'calendar') {
            const sideNavCal = document.getElementById('side-nav-calendar');
            if (sideNavCal) sideNavCal.click();
            setDockActiveAction('calendar');
          } else if (action === 'clock') {
            ensureDashboardViewVisible();
            const now = new Date();
            const dayMap = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            const currentDayStr = dayMap[now.getDay()] || 'Senin';
            const schedDay = ['Senin', 'Selasa', 'Rabu', 'Kamis'].includes(currentDayStr) ? currentDayStr : 'Senin';
            activePortalNavMode = 'clock';
            filterOnlyPending = false;
            portalScheduleDay = schedDay;
            activeDayFilter = schedDay;
            syncDayFilterButtons(schedDay);
            renderDashboard();
            setDockActiveAction('clock');
            focusPortalActivePanel();
            showToast(`🕒 Menampilkan Jam Saat Ini & Jadwal Kuliah Hari ${schedDay}`, 'info');
          } else if (action === 'agenda') {
            ensureDashboardViewVisible();
            // Buka sidebar jika sedang tertutup (mini dock)
            applySidebarOpenState(false);
            setDockActiveAction('agenda');
            const widget = document.getElementById('sidebar-tasks-widget');
            const sidebar = document.getElementById('dashboard-sidebar');
            if (widget) {
              widget.classList.remove('is-card-collapsed');
              setTimeout(() => {
                if (sidebar) {
                  sidebar.scrollTo({ top: Math.max(0, widget.offsetTop - 15), behavior: 'smooth' });
                }
                widget.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                widget.style.boxShadow = '0 0 0 3px var(--accent-rose), 0 8px 24px rgba(225, 29, 72, 0.25)';
                widget.style.transition = 'box-shadow 0.3s ease';
                setTimeout(() => {
                  widget.style.boxShadow = '';
                }, 2200);
              }, 120);
            }
            showToast('⏳ Menampilkan Agenda Tugas Terdekat di Sidebar', 'info');
          } else if (action === 'notes') {
            ensureDashboardViewVisible();
            activePortalNavMode = 'notes';
            filterOnlyPending = false;
            renderDashboard();
            setDockActiveAction('notes');
            focusPortalActivePanel();
            setTimeout(() => {
              const mainNotesArea = document.getElementById('portal-main-quick-notes');
              if (mainNotesArea) mainNotesArea.focus();
            }, 100);
            showToast('📝 Menampilkan Catatan Cepat Perkuliahan', 'info');
          }
        });
      });
    }

    // Tambahkan Fitur Buka / Tutup (Accordion) pada Setiap Kartu di Dalam Sidebar
    const collapsibleCards = sidebarEl.querySelectorAll('.sidebar-card');
    collapsibleCards.forEach(card => {
      const header = card.querySelector('.sidebar-card-header');
      if (!header) return;

      const chevronBtn = document.createElement('button');
      chevronBtn.type = 'button';
      chevronBtn.className = 'btn-card-collapse-chevron';
      chevronBtn.title = 'Buka / Tutup Kartu Ini';
      chevronBtn.innerHTML = '▾';
      header.appendChild(chevronBtn);

      header.addEventListener('click', (e) => {
        if (e.target.closest('button:not(.btn-card-collapse-chevron)')) return;
        playInteractiveSound('click');
        card.classList.toggle('is-card-collapsed');
      });
    });

    // Terapkan status awal sidebar (terbuka/tertutup sesuai pilihan pengguna)
    applySidebarOpenState(isSidebarClosed);
  }

  // =========================================================================
  // SEARCH & FILTER INTERAKTIVITAS
  // =========================================================================
  function initSearchAndFilterInteractivity() {
    const btnClearSearch = document.getElementById('btn-clear-search');
    if (btnClearSearch && inputSearchMK) {
      btnClearSearch.addEventListener('click', () => {
        playInteractiveSound('pop');
        inputSearchMK.value = '';
        searchQuery = '';
        btnClearSearch.classList.add('hidden');
        inputSearchMK.focus();
        renderDashboard();
      });
    }
  }

  // Initial Boot - Memeriksa Sesi Login Mahasiswa & Inisialisasi Panel Interaktif
  initThemeNuance();
  initSoundFeedback();
  initPomodoroTimer();
  initQuickNotes();
  initHeroInteractivity();
  initAcademicCalendar();
  initInteractiveSidebar();
  initSearchAndFilterInteractivity();

  closeNotifDropdown();

  // Pulihkan sesi Supabase, lalu ambil data cloud sebelum dashboard ditampilkan.
  (async () => {
    try {
      if (!window.SupabaseStore || !window.SupabaseStore.isReady()) {
        applyAuthState();
        return;
      }
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      if (!session) {
        applyAuthState();
        return;
      }
      const user = session.user;
      const metadata = user.user_metadata || {};
      currentStudent = {
        id: user.id,
        email: user.email,
        nim: metadata.nim || DEFAULT_STUDENT.nim,
        name: metadata.full_name || metadata.name || DEFAULT_STUDENT.name,
        role: `S1 Teknik Informatika • NIM: ${metadata.nim || DEFAULT_STUDENT.nim}`,
        avatar: (metadata.full_name || DEFAULT_STUDENT.name).split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase()
      };
      const remoteCourses = await window.SupabaseStore.loadCourses();
      if (Array.isArray(remoteCourses)) courses = remoteCourses;
      else {
        courses = JSON.parse(JSON.stringify(EMPTY_DEFAULT_COURSES));
        await window.SupabaseStore.saveCourses(courses);
      }
      applyAuthState();
      renderDashboard();
      updateGlobalStats();
    } catch (error) {
      console.error('Gagal memulihkan sesi/data Supabase:', error);
      showLoginError('Gagal memuat data dari Supabase: ' + error.message);
      applyAuthState();
    }
  })();

  window.addEventListener('supabase-save-error', () => {
    showToast('Data belum berhasil tersimpan ke cloud. Periksa koneksi Supabase.', 'danger');
  });
});
