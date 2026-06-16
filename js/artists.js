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
        
        if (currentPage < 1) currentPage = 1;
        if (currentPage > totalPages) currentPage = totalPages;

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const pageArtists = artists.slice(startIndex, endIndex);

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

        const paginationInfo = document.getElementById('pagination-info');
        paginationInfo.textContent = `페이지 ${currentPage} / ${totalPages}`;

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
                document.getElementById('artists-list').scrollIntoView({ behavior: 'smooth' });
            }
        });

        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(artists.length / ITEMS_PER_PAGE);
            if (currentPage < totalPages) {
                currentPage++;
                localStorage.setItem('artistCurrentPage', currentPage);
                renderArtistGrid();
                document.getElementById('artists-list').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Close sidebar
    const menuToggle = document.body.querySelector('.menu-toggle');
    menuToggle.addEventListener('click', event => {
        event.preventDefault();
        sidebarWrapper.classList.toggle('active');
        _toggleMenuIcon();
        menuToggle.classList.toggle('active');
    });

    // Close sidebar when link is clicked
    var scrollTriggerList = [].slice.call(document.querySelectorAll('#sidebar-wrapper .js-scroll-trigger'));
    scrollTriggerList.map(scrollTrigger => {
        scrollTrigger.addEventListener('click', () => {
            sidebarWrapper.classList.remove('active');
            menuToggle.classList.remove('active');
            _toggleMenuIcon();
        })
    });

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

    function openArtistDetailPage(title, description, image, index) {
        localStorage.setItem('artistDetail', JSON.stringify({ title, description, image }));
        window.location.href = 'artists-detail.html';
    }

    // Initialize
    initPagination();
});
