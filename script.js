document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const sidebar = document.getElementById('sidebar');
  const closeBtn = document.getElementById('closeSidebar');
  const searchIcon = document.getElementById('searchIcon');
  const searchBar = document.getElementById('searchBar');
  const beliBtn = document.getElementById('beliBtn');
  const musicIcon = document.getElementById('musicIcon');
  const userIcon = document.getElementById('userIcon');
  const musicPopup = document.getElementById('musicPopup');
  const userPopup = document.getElementById('userPopup');
  const bgMusic = document.getElementById('bgMusic');

  // ✅ Sidebar buka/tutup
 menuBtn.addEventListener('click', () => {
  sidebar.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  sidebar.classList.remove('active');
});


  // Tutup sidebar saat klik di luar area
  document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
      sidebar.classList.remove('active');
    }
  });

  // ✅ Search bar toggle
  searchIcon.addEventListener('click', () => searchBar.classList.toggle('active'));

  // ✅ Scroll ke trending saat klik tombol beli
  beliBtn.addEventListener('click', () =>
    document.getElementById('trending').scrollIntoView({ behavior: 'smooth' })
  );

  // ✅ Popup musik & user
  musicIcon.addEventListener('click', () => togglePopup(musicPopup));
  userIcon.addEventListener('click', () => togglePopup(userPopup));

  function togglePopup(popup) {
    popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
  }

  // ✅ Pemutar musik
  const playBtn = document.getElementById('playBtn');
  const stopBtn = document.getElementById('stopBtn');
  const musicLink = document.getElementById('musicLink');
  const musicFile = document.getElementById('musicFile');

  playBtn.addEventListener('click', () => {
    const file = musicFile.files[0];
    const link = musicLink.value.trim();
    if (file) {
      const url = URL.createObjectURL(file);
      bgMusic.src = url;
    } else if (link) {
      bgMusic.src = link;
    }
    bgMusic.play().catch(() => {});
    localStorage.setItem('bgMusicSrc', bgMusic.src);
  });

  stopBtn.addEventListener('click', () => bgMusic.pause());

  const savedMusic = localStorage.getItem('bgMusicSrc');
  if (savedMusic) {
    bgMusic.src = savedMusic;
    bgMusic.play().catch(() => {});
  }

  // ✅ Login/Logout User
  const loginBtn = document.getElementById('loginBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const loginForm = document.getElementById('loginForm');
  const logoutSection = document.getElementById('logoutSection');
  const userDisplay = document.getElementById('userDisplay');

  loginBtn.addEventListener('click', () => {
    const user = document.getElementById('username').value;
    if (user) {
      localStorage.setItem('loggedUser', user);
      updateUserState();
    }
  });

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('loggedUser');
    updateUserState();
  });

  function updateUserState() {
    const user = localStorage.getItem('loggedUser');
    if (user) {
      loginForm.style.display = 'none';
      logoutSection.style.display = 'block';
      userDisplay.textContent = user;
    } else {
      loginForm.style.display = 'block';
      logoutSection.style.display = 'none';
    }
  }
  updateUserState();

  // ✅ Kategori dinamis
  const catBtns = document.querySelectorAll('.cat-btn');
  const categoryContent = document.getElementById('category-content');
  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      categoryContent.innerHTML = `<p>Menampilkan daftar untuk kategori: <b>${btn.dataset.cat}</b></p>`;
    });
  });
});
