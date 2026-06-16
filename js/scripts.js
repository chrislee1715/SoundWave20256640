/*!
* Start Bootstrap - Stylish Portfolio v6.0.6 (https://startbootstrap.com/theme/stylish-portfolio)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-stylish-portfolio/blob/master/LICENSE)
*/
window.addEventListener('DOMContentLoaded', event => {

    const sidebarWrapper = document.getElementById('sidebar-wrapper');

    // Artist data
    const artists = [
        { title: 'Jannabi', description: '안녕하세요 저희는 그룹사운드 잔나비입니다.', image: 'assets/img/Jannabi.png' },
        { title: 'Sillica Gel', description: '새롭고 용감한 사운드(Brave New Sound)', image: 'assets/img/SilicaGel.png' },
        { title: 'WavetoEarth', description: '언젠가 우리가 새로운 흐름이 되어 보자', image: 'assets/img/WavetoEarth.png' },
        { title: 'Hanroro', description: '사랑받고 싶다면 사랑을 먼저하라', image: 'assets/img/Hanroro.png' }
    ];

    const ITEMS_PER_PAGE = 2;
    let currentPage = localStorage.getItem('artistCurrentPage') ? parseInt(localStorage.getItem('artistCurrentPage')) : 1;

    // Initialize pagination
    function initPagination() {
        renderArtistGrid();
        setupPaginationButtons();
    }

    function renderArtistGrid() {
        const totalPages = Math.ceil(artists.length / ITEMS_PER_PAGE);
        
        // Validate current page
        if (currentPage < 1) currentPage = 1;
        if (currentPage > totalPages) currentPage = totalPages;

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const pageArtists = artists.slice(startIndex, endIndex);

        // Render grid
        const grid = document.getElementById('artist-grid');
        grid.innerHTML = '';
        
        pageArtists.forEach((artist, index) => {
            const artistHTML = `
                <div class="col-lg-6">
                    <a class="portfolio-item" href="javascript:void(0);">
                        <div class="caption">
                            <div class="caption-content">
                                <div class="h2">${artist.title}</div>
                                <p class="mb-0">${artist.description}</p>
                            </div>
                        </div>
                        <img class="img-fluid" src="${artist.image}" alt="..." />
                    </a>
                </div>
            `;
            grid.innerHTML += artistHTML;
        });

        // Re-attach event listeners to portfolio items
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach((item, index) => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const caption = item.querySelector('.caption-content');
                const title = caption.querySelector('.h2').textContent;
                const description = caption.querySelector('p').textContent;
                const image = item.querySelector('img').src;
                
                openArtistDetailPage(title, description, image, index);
            });
        });

        // Update pagination info
        const paginationInfo = document.getElementById('pagination-info');
        paginationInfo.textContent = `페이지 ${currentPage} / ${totalPages}`;

        // Update button states
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }

    function setupPaginationButtons() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                localStorage.setItem('artistCurrentPage', currentPage);
                renderArtistGrid();
                // Scroll to the section
                document.getElementById('Artists').scrollIntoView({ behavior: 'smooth' });
            }
        });

        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(artists.length / ITEMS_PER_PAGE);
            if (currentPage < totalPages) {
                currentPage++;
                localStorage.setItem('artistCurrentPage', currentPage);
                renderArtistGrid();
                // Scroll to the section
                document.getElementById('Artists').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    let scrollToTopVisible = false;
    // Closes the sidebar menu
    const menuToggle = document.body.querySelector('.menu-toggle');
    menuToggle.addEventListener('click', event => {
        event.preventDefault();
        sidebarWrapper.classList.toggle('active');
        _toggleMenuIcon();
        menuToggle.classList.toggle('active');
    })

    // Closes responsive menu when a scroll trigger link is clicked
    var scrollTriggerList = [].slice.call(document.querySelectorAll('#sidebar-wrapper .js-scroll-trigger'));
    scrollTriggerList.map(scrollTrigger => {
        scrollTrigger.addEventListener('click', () => {
            sidebarWrapper.classList.remove('active');
            menuToggle.classList.remove('active');
            _toggleMenuIcon();
        })
    });

    // Initialize pagination
    initPagination();

    function _toggleMenuIcon() {
        const menuToggleBars = document.body.querySelector('.menu-toggle > .fa-bars');
        const menuToggleTimes = document.body.querySelector('.menu-toggle > .fa-xmark');
        if (menuToggleBars) {
            menuToggleBars.classList.remove('fa-bars');
            menuToggleBars.classList.add('fa-xmark');
        }
        if (menuToggleTimes) {
            menuToggleTimes.classList.remove('fa-xmark');
            menuToggleTimes.classList.add('fa-bars');
        }
    }

    // Scroll to top button appear
    document.addEventListener('scroll', () => {
        const scrollToTop = document.body.querySelector('.scroll-to-top');
        if (document.documentElement.scrollTop > 100) {
            if (!scrollToTopVisible) {
                fadeIn(scrollToTop);
                scrollToTopVisible = true;
            }
        } else {
            if (scrollToTopVisible) {
                fadeOut(scrollToTop);
                scrollToTopVisible = false;
            }
        }
    })

    // Note: Portfolio item click handlers are now attached dynamically
    // in the renderArtistGrid() function after pagination is initialized
})

function fadeOut(el) {
    el.style.opacity = 1;
    (function fade() {
        if ((el.style.opacity -= .1) < 0) {
            el.style.display = "none";
        } else {
            requestAnimationFrame(fade);
        }
    })();
};

function fadeIn(el, display) {
    el.style.opacity = 0;
    el.style.display = display || "block";
    (function fade() {
        var val = parseFloat(el.style.opacity);
        if (!((val += .1) > 1)) {
            el.style.opacity = val;
            requestAnimationFrame(fade);
        }
    })();
};


function goBackToArtists() {
    const page = localStorage.getItem('artistCurrentPage');
    if (page) {
        window.location.href = 'index.html#Artists';
        // The page state will be restored when index.html loads
    } else {
        window.location.href = 'index.html#Artists';
    }
}

function openArtistDetailPage(title, description, image, id) {
    const detailHTML = `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="description" content="" />
        <meta name="author" content="" />
        <title>Artist Profile - ${title}</title>
        <link rel="icon" type="image/x-icon" href="assets/favicon.ico" />
        <script src="https://use.fontawesome.com/releases/v6.3.0/js/all.js" crossorigin="anonymous"><\/script>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/simple-line-icons/2.5.5/css/simple-line-icons.min.css" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,700,300italic,400italic,700italic" rel="stylesheet" type="text/css" />
        <link href="css/styles.css" rel="stylesheet" />
        <style>
            body {
                background: #f5f5f5;
            }
            header {
                background: #007878;
                color: white;
                padding: 20px 0;
                margin-bottom: 40px;
            }
            header .masthead {
                display: flex;
                align-items: center;
                justify-content: space-between;
                max-width: 1200px;
                margin: 0 auto;
                padding: 0 20px;
            }
            .brand-name {
                font-size: 1.8rem;
                font-weight: bold;
                margin: 0;
            }
            .nav-links {
                display: flex;
                gap: 30px;
                margin: 0;
                padding: 0;
                list-style: none;
            }
            .nav-links a {
                color: white;
                text-decoration: none;
                font-size: 0.95rem;
                transition: opacity 0.3s;
            }
            .nav-links a:hover {
                opacity: 0.7;
            }
            
            .profile-section {
                max-width: 1200px;
                margin: 0 auto 60px;
                padding: 0 20px;
            }
            
            .profile-title {
                text-align: center;
                margin-bottom: 40px;
            }
            .profile-title h1 {
                font-size: 2.5rem;
                color: #222;
                margin: 0;
                font-weight: bold;
            }
            
            .profile-main {
                background: white;
                border-radius: 8px;
                padding: 40px;
                margin-bottom: 40px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }
            
            .profile-header {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 40px;
                margin-bottom: 40px;
                align-items: start;
            }
            
            .banner-area {
                background: white;
                border: 2px solid #ddd;
                height: 250px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 4px;
                overflow: hidden;
            }
            
            .banner-area img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            .profile-left {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }
            
            .artist-avatar {
                width: 150px;
                height: 150px;
                border-radius: 50%;
                border: 3px solid #007878;
                overflow: hidden;
                background: #f0f0f0;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .artist-avatar img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            .play-buttons {
                display: flex;
                gap: 15px;
            }
            
            .play-btn {
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background: #007878;
                color: white;
                border: none;
                cursor: pointer;
                font-size: 1.2rem;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.3s;
            }
            
            .play-btn:hover {
                background: #0e4d6b;
            }
            
            .profile-info {
                padding: 20px;
                background: #f9f9f9;
                border-radius: 4px;
            }
            
            .info-item {
                margin-bottom: 12px;
                font-size: 0.95rem;
            }
            
            .info-label {
                font-weight: bold;
                color: #666;
            }
            
            .profile-right h2 {
                font-size: 1.5rem;
                color: #222;
                margin-bottom: 15px;
                font-weight: bold;
            }
            
            .profile-right p {
                color: #555;
                line-height: 1.7;
                font-size: 1rem;
                margin-bottom: 15px;
            }
            
            .discography-section {
                margin-top: 40px;
                border-top: 2px solid #eee;
                padding-top: 40px;
            }
            
            .section-title {
                text-align: center;
                font-size: 1.8rem;
                color: #222;
                margin-bottom: 30px;
                font-weight: bold;
            }
            
            .album-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
                gap: 20px;
                margin-bottom: 30px;
            }
            
            .album-item {
                background: white;
                border: 2px solid #ddd;
                border-radius: 4px;
                padding: 15px;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s;
            }
            
            .album-item:hover {
                transform: translateY(-5px);
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                border-color: #007878;
            }
            
            .album-cover {
                width: 100%;
                height: 120px;
                background: #f0f0f0;
                border: 1px solid #ddd;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 2px;
            }
            
            .album-cover img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            .album-title {
                font-weight: bold;
                font-size: 0.9rem;
                color: #222;
                margin-bottom: 5px;
            }
            
            .album-info {
                font-size: 0.8rem;
                color: #888;
            }
            
            .carousel-controls {
                display: flex;
                justify-content: center;
                gap: 20px;
                margin-bottom: 20px;
            }
            
            .carousel-btn {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: #007878;
                color: white;
                border: none;
                cursor: pointer;
                font-size: 1rem;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.3s;
            }
            
            .carousel-btn:hover {
                background: #0e4d6b;
            }
            
            .pagination {
                display: flex;
                justify-content: center;
                gap: 10px;
            }
            
            .pagination-dot {
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: #ddd;
                cursor: pointer;
                transition: all 0.3s;
            }
            
            .pagination-dot.active {
                background: #007878;
                width: 24px;
                border-radius: 6px;
            }
            
            .footer-icons {
                text-align: center;
                margin-top: 40px;
                padding-top: 20px;
                border-top: 1px solid #eee;
            }
            
            .footer-icons a {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: #007878;
                color: white;
                margin: 0 10px;
                text-decoration: none;
                font-size: 1rem;
                transition: background 0.3s;
            }
            
            .footer-icons a:hover {
                background: #0e4d6b;
            }
            
            .back-link {
                display: inline-block;
                margin-bottom: 30px;
                color: #007878;
                text-decoration: none;
                font-weight: bold;
                transition: color 0.3s;
            }
            
            .back-link:hover {
                color: #0e4d6b;
            }
            
            @media (max-width: 768px) {
                .profile-header {
                    grid-template-columns: 1fr;
                }
                
                .profile-title h1 {
                    font-size: 1.8rem;
                }
                
                .nav-links {
                    gap: 15px;
                    font-size: 0.85rem;
                }
                
                .album-grid {
                    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
                }
            }
        </style>
    </head>
    <body>
        <header>
            <div class="masthead">
                <h1 class="brand-name">SoundWave</h1>
                <ul class="nav-links">
                    <li><a href="index.html#page-top">Home</a></li>
                    <li><a href="index.html#about">About</a></li>
                    <li><a href="index.html#services">Service</a></li>
                    <li><a href="index.html#Artists">Profile</a></li>
                    <li><a href="index.html#contact">Concert</a></li>
                </ul>
            </div>
        </header>

        <div class="profile-section">
            <a href="javascript:void(0);" onclick="goBackToArtists()" class="back-link">← 뒤로가기</a>
            
            <div class="profile-title">
                <h1>Artist Profile - ${title}</h1>
            </div>

            <div class="profile-main">
                <div class="profile-header">
                    <div>
                        <div class="banner-area">
                            <img src="${image}" alt="${title} banner">
                        </div>
                    </div>
                    
                    <div class="profile-right">
                        <h2>${title}</h2>
                        <p>${description}</p>
                        <p>아티스트 소개: 이 아티스트는 뛰어난 음악 프로듀서이며, 다양한 장르의 음악을 작곡하고 연주합니다. 현대 음악 씬에서 주목받는 인물입니다.</p>
                    </div>
                </div>

                <div class="profile-left">
                    <div class="artist-avatar">
                        <img src="${image}" alt="${title}">
                    </div>
                    
                    <div class="play-buttons">
                        <button class="play-btn" title="Play Music"><i class="fas fa-play"><\/i><\/button>
                        <button class="play-btn" title="Pause"><i class="fas fa-pause"><\/i><\/button>
                    </div>

                    <div class="profile-info">
                        <div class="info-item">
                            <span class="info-label">활동 기간:</span> 2015 - 현재
                        </div>
                        <div class="info-item">
                            <span class="info-label">주요 장르:</span> Indie, Rock
                        </div>
                        <div class="info-item">
                            <span class="info-label">팬:</span> 50K+
                        </div>
                        <div class="info-item">
                            <span class="info-label">곡 수:</span> 45곡
                        </div>
                    </div>
                </div>
            </div>

            <div class="profile-main">
                <div class="discography-section">
                    <h2 class="section-title">${title} 디스코그래피</h2>
                    
                    <div class="carousel-controls">
                        <button class="carousel-btn">❮<\/button>
                        <button class="carousel-btn">❯<\/button>
                    </div>

                    <div class="album-grid">
                        <div class="album-item">
                            <div class="album-cover"><img src="${image}" alt="Album 1"><\/div>
                            <div class="album-title">앨범 제목<\/div>
                            <div class="album-info">수록 곡 list (곡)<\/div>
                        <\/div>
                        <div class="album-item">
                            <div class="album-cover"><img src="${image}" alt="Album 2"><\/div>
                            <div class="album-title">앨범 제목<\/div>
                            <div class="album-info">수록 곡 list (곡)<\/div>
                        <\/div>
                        <div class="album-item">
                            <div class="album-cover"><img src="${image}" alt="Album 3"><\/div>
                            <div class="album-title">앨범 제목<\/div>
                            <div class="album-info">수록 곡 list (곡)<\/div>
                        <\/div>
                        <div class="album-item">
                            <div class="album-cover"><img src="${image}" alt="Album 4"><\/div>
                            <div class="album-title">앨범 제목<\/div>
                            <div class="album-info">수록 곡 list (곡)<\/div>
                        <\/div>
                        <div class="album-item">
                            <div class="album-cover"><img src="${image}" alt="Album 5"><\/div>
                            <div class="album-title">앨범 제목<\/div>
                            <div class="album-info">수록 곡 list (곡)<\/div>
                        <\/div>
                    <\/div>

                    <div class="pagination">
                        <div class="pagination-dot active"><\/div>
                        <div class="pagination-dot"><\/div>
                        <div class="pagination-dot"><\/div>
                        <div class="pagination-dot"><\/div>
                    <\/div>
                <\/div>

                <div class="footer-icons">
                    <a href="#" title="SNS"><i class="fab fa-facebook"><\/i><\/a>
                    <a href="#" title="SNS"><i class="fab fa-twitter"><\/i><\/a>
                    <a href="#" title="SNS"><i class="fab fa-instagram"><\/i><\/a>
                    <p style="margin-top: 15px; color: #888; font-size: 0.9rem;">© SoundWave<\/p>
                <\/div>
            <\/div>
        <\/div>

        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/js/bootstrap.bundle.min.js"><\/script>
    <\/body>
<\/html>
    `;

    const blob = new Blob([detailHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
}
