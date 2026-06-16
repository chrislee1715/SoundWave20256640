window.addEventListener('DOMContentLoaded', event => {
    // Artist data (8 artists total)
    //홈에서 봤을 때 아티스트 그리드 4x2
    const artists = [
        { title: 'Jannabi', description: '안녕하세요 저희는 그룹사운드 잔나비입니다.', detailDescription: '대한민국의 록 밴드. 1992년생 잔나비띠 최정훈(보컬)과 김도형(기타)로 구성된 2인조 밴드다. 멤버 모두가 원숭이 띠이기 때문에 지어진 이름이다. 작사, 작곡, 편곡(전곡 자작곡), 다양한 커버곡(가요, 팝) 등이 가능한 밴드다. 현재 작곡은 최정훈, 김도형 둘이서 하며, 작사는 데뷔 초 1년 정도는 최정훈, 김도형, 유영현 셋이서 했으나 현재는 최정훈 혼자 전곡의 작사를 하고 있다. 경기도 성남시를 지역 기반으로 하는 밴드이며, 멤버 모두 분당구 출신이다. 또한 같은 학교를 나왔다는 점도 있어 최강 팀워크를 자랑하는 밴드라고도 할 수 있다. 멤버들 모두 60년대의 사이먼 앤 가펑클, 비틀즈, 70년대의 퀸, 산울림,일렉트릭 라이트 오케스트라, 90년대의 오아시스, 블러 등 시대별로 다양한 아티스트들의 음악에서 큰 영향을 받았다고 한다. 초창기에 낸 노래들을 살펴보면 이를 확인할 수 있는데, 특히 퀸이나 초창기의 마룬파이브풍의 노래들이 많았다.현재는 점점 자신들만의 색깔을 찾아 자리를 잡아 가고 있다. 작법, 작곡, 가사, 코드워크만으로 승부를 보던 옛날 음악들의 애티튜드를 표방하며 클래식을 본받는 음악을 하고 싶다고 밝혔다.', image: 'assets/img/Jannabi.png', profileImage: 'assets/img/jannabiimage.png', bannerImage: 'assets/img/jannabislogan.png' },
        { title: 'Sillica Gel', description: '새롭고 용감한 사운드(Brave New Sound)', detailDescription: '밴드명은 대학 시절 미디어아트 수업에 필요한 팀명을 정하면서 탄생했다. 팀명을 정하기 위한 회의에서 좀처럼 진전이 없자, 교수님이 팀명을 빨리 제출하지 않으면 모더니즘이라는 이름으로 전시하겠다고 발언하고 김건재가 "30초 안에 밴드 명을 정해, 그러지 못하면 우리 모두 죽는 거야!"라며 던진 껌통 안에 있던 실리카 겔이 떨어져 나온 것을 보고 정하게 되었다고 한다. 그렇게 급히 실리카겔이라는 팀명을 제출했지만 전달 과정에서 문제가 생겨 결국 모더니즘이라는 이름으로 전시하게 되었다고...최웅희를 제외한 모든 멤버들은 서울예술대학교 동문인데, 학교에서 어울리는 동기들끼리 음악을 맞춰 보다가 느낌이 너무 좋아서 이후에 따로 만나 밴드를 결성하자고 제안했다고 한다. 본격적으로 VJing과 음악을 결합하기 시작한 것은 2013년 평창국제비엔날레에 참가하면서부터이다. 2015년 8월, 미니 앨범《새삼스레 들이켜본 무중력 사슴의 다섯가지 시각》으로 데뷔하였다. 해당 앨범 발매 후, 최웅희를 기타 세션으로 사용한다. 최웅희는 수개월간 혹독한 인턴 과정 수료 후에 그 끈기를 인정받아 정식 멤버가 되었다.', image: 'assets/img/SilicaGel.png', profileImage: 'assets/img/SilicaGel.png', bannerImage: 'assets/img/silicagelslogan.png' },
        { title: 'WavetoEarth', description: '언젠가 우리가 새로운 흐름이 되어 보자', detailDescription: '2019년에 데뷔한 대한민국의 3인조 밴드. 팀명은 "언젠가 우리가 새로운 흐름이 되어 보자"는 의미이다. 인디 록과 기타 팝의 절묘한 조화를 선보이는 밴드이다. 2021년 11월 21일 Colde가 설립한 레이블 WAVY에 합류했다. 2024년 제 21회 한국대중음악상 최우수 모던록 음반 후보에 정규 1집인《0.1 flaws and all.》가 노미네이트되었고, 2024년 한국대중음악상 올해의 음악인 후보[선정사]에도 노미네이트되는 등 평론가 및 대중들에게도 주목받고 있는 밴드이다. 특히 미국과 유럽, 아시아, 오세아니아를 오가는 대규모 해외 투어를 연속으로 성사시키며 해외 시장에서 먼저 팬덤과 공연 수요를 증명한 한국 밴드 사례로 평가받는다. 미국 음악 매체 The FADER는 2024년 기사에서 wave to earth를 두고 "현재 한국에서 가장 큰 인디 록 밴드일지도 모른다"고 평했고, 지난 2년간 미국에서 대형 투어를 두 차례 연속 매진시킨 것은 K-팝 그룹을 포함해도 드문 일이라고 설명했다. 사실상 국내 밴드 가운데 더 로즈와 함께 해외에서 가장 먼저, 그리고 가장 크게 터진 케이스로 봐도 무리가 없는 팀이다.', image: 'assets/img/WavetoEarth.png', profileImage: 'assets/img/wavetoearthimage.png', bannerImage: 'assets/img/WavetoEarthslogan.png' },
        { title: 'Hanroro', description: '사랑받고 싶다면 사랑을 먼저하라', detailDescription: '2020년, 막연히 음악을 하고 싶어하던 한로로는 우연히 초승이라는 아티스트의 뮤직비디오를 보고 뮤직비디오의 분위기에 매료된다. 음악을 배워나가고 싶다는 마음으로 Studio MOS에 연락하였고, 회사로부터 데모곡들을 들어보고 싶다는 회신을 받는다. 가진 것이라곤 고등학생 때 부모님이 사주신 우쿨렐레밖에 없었기에, 무작정 노트북에 무료 작곡 프로그램을 설치한 후 약 두 달 동안 두 개의 데모곡을 완성하여 회사와 연락한 지 4개월 만에 제출하였다. 이후 회사 대표의 미팅 요청으로 종강하기 무섭게 바로 상경하였고, 미팅을 통해 멋있는 음악을 만들 수 있겠다는 회사의 긍정적인 답변으로 2021년 초 소속사 최초로 연습생이라는 신분으로 입사하게 된다. 데뷔 전 소속사와 한로로는 하이틴 감성을 따라가고자 영어 가사와 깜찍발랄한 무드를 이끌어가기 위해 노력했지만 이 브랜딩은 실패하고 본인이 세상 사람들에게 전하고자 하는 메시지를 담은 문학적인 가사를 포함한 음악적 방향을 직접 제시하며 차차 수정하게 되었고, 그렇게 2022년 3월 14일, 입춘으로 데뷔를 하게 된다.', image: 'assets/img/Hanroro.png', profileImage: 'assets/img/Hanroro.png', bannerImage: 'assets/img/hanroroslogan.png' },
        { title: 'Hyukoh', description: '사람들과 밴드 스스로에 의해 자연스럽게 정해질 것', detailDescription: '2014년 9월 18일 EP 「20」 으로 데뷔하였다. 오혁, 임동건, 임현제, 이인우로 구성된 4인조 밴드로 멤버 전원 1993년생이다. 인디로 시작했지만 더 이상 인디라고 할 수 없을 정도의 자본과 인지도를 가지고 있다. EP 발매 이후 대중매체를 한 번도 안 타고 입소문으로 뜨기 시작하더니, 맥 드마르코, 하우 투 드레스 웰, 얼렌드 오여 등 해외 내한 아티스트 공연의 오프닝 무대를 장식하는 화제의 밴드가 됐다. 2015년 3월 리더인 오혁은 프라이머리와 같이 작업한 Lucky You!를 내놓으며 차트 1위를 기록했다. 2015년 4월 24일 유희열의 스케치북으로 첫 지상파 데뷔를 했다. 2015년 2월까지는 홍대거리 라이브클럽에서도 자주 볼 수 있었지만, 이제는 순식간에 인기가 치솟았기에 대형 락 페스티벌에서 더 자주 볼 수 있게 되었다. 2015년 5월 두 번째 EP 「22」를 발매하고 명실상부 2015년 대한민국에서 가장 핫한 인디 아티스트로 자리매김했다. 그리고 2015년 7월 2015 무한도전 가요제에 참가하며 치솟는 인기에 불을 붙였다. 정형돈과 함께 오대천왕이라는 이름으로 멋진헛간이라는 곡을 선보였다. 몇 가지의 장르로는 정의할 수 없을 정도로 음악적 스펙트럼이 넓은 음악을 보여준다. 펑크, 뉴웨이브, 기타 팝을 넘나드는 상당히 독창적인 사운드가 특징이다. 밴드의 장르를 묻는 질문에 시간이 지나면 사람들과 밴드 스스로에 의해 자연스럽게 정해질 것이라는 멋진 대답을 주었다.', image: 'assets/img/Hyukoh.png', profileImage: 'assets/img/Hyukoh.png', bannerImage: 'assets/img/Hyukohalbum(1).png' },
        { title: 'SURL', description: '비로소 발화된 Young & Alive,경계 없는 움직임 SURL', detailDescription: '대한민국의 4인조 밴드. 밴드명 SURL은 말씀 설(說)을 영문 표기한 것으로, ‘이야기를 들려 주는 밴드’라는 의미를 담고 있다. 멤버 전원이 1998년생 동갑으로, 같은 고등학교 출신이다. 고등학교 2학년 때는 이한빈, 설호승, 오명석이 서로 아는 사이였고, 이한빈이 3학년 때 전학을 가게 되어 김도연, 설호승, 오명석이 서로 아는 사이였다. 이후 20살이 되어, 이한빈이 설호승에게 연락해 밴드 결성을 제안하였고, 오명석과 김도연이 차례로 합류하면서 SURL이 결성되었다.', image: 'assets/img/SURL(1).png', profileImage: 'assets/img/surlimage.png', bannerImage: 'assets/img/surlslogan.png' },
        { title: 'ADOY', description: 'YODA!', detailDescription: '이스턴 사이드킥과 스몰오에서 활약했던 오주환을 주축으로 워터스포츠의 조조, 프럼 디 에어포트의 ZEE, 도나웨일과 트램폴린의 정다영이 2015년 12월 결성했다. 밴드명인 ADOY는 오주환이 기르는 고양이[2]의 이름인 YODA의 스펠링을 뒤집어서 정했다. 커머셜 인디라는 말을 만들고 음악적 지향점으로 삼고있다. 대중적으로 어필을 하면서도 동시에 인디가 지니고있는 독창성은 잃지 말자는 뜻도 되고 인디라는 아웃사이더같은 틀에 갇혀 대중성을 잃어버리지 말자는 뜻도 있다. 2017년 5월 17일 첫 음반인 EP <CATNIP>을 발매한 이후 조조가 탈퇴, 이스턴 사이드킥 출신의 드러머 박근창이 합류했다. ', image: 'assets/img/ADOY.png', profileImage: 'assets/img/adoyimage.png', bannerImage: 'assets/img/adoyslogan.png' },
        { title: 'View More Artists', description: 'Browse more artists and<br>discover more performances!', image: 'assets/img/ViewMoreArtists.png', isViewAll: true }
    ];

    // Display 8 artists on home page in 4 columns x 2 rows
    function renderHomeArtistGrid() {
        const homeArtists = artists;
        const grid = document.getElementById('artist-grid-home');
        grid.innerHTML = '';
        
        homeArtists.forEach((artist, index) => {
            const artistHTML = `
                <div class="col-lg-3 col-md-6 mb-0">
                    <a class="portfolio-item" href="javascript:void(0);" data-index="${index}">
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

        const portfolioItems = document.querySelectorAll('#artist-grid-home .portfolio-item');
        portfolioItems.forEach((item, index) => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const artist = artists[index];
                
                if (artist.isViewAll) {
                    // Navigate to View All Artists page
                    window.location.href = 'artists-all.html';
                } else {
                    // Open individual artist detail page
                    localStorage.setItem('artistDetail', JSON.stringify(artist));
                    localStorage.setItem('artistIndex', index);
                    window.location.href = `artist-detail-${index + 1}.html`;
                }
            });
        });
    }

    // Initialize
    renderHomeArtistGrid();
});
