const newsItems = [
  { day: '28', month: '10.2026', category: 'notice', label: '공지', title: '아산시 시민안전보험 안내 및 보장내용을 확인하세요' },
  { day: '27', month: '10.2026', category: 'event', label: '모집', title: '가을맞이 아산 문화예술 공연 관람 안내' },
  { day: '26', month: '10.2026', category: 'press', label: '보도', title: '아산시, 시민과 함께 만드는 더 살기 좋은 도시' },
  { day: '24', month: '10.2026', category: 'notice', label: '공지', title: '2026년 하반기 생활폐기물 배출 안내' },
  { day: '22', month: '10.2026', category: 'event', label: '모집', title: '아산시 평생학습관 시민강좌 수강생 모집' }
];

const newsList = document.querySelector('.news-list');
const tabs = document.querySelectorAll('.news-tab');

function renderNews(category = 'all') {
  const filteredItems = category === 'all' ? newsItems : newsItems.filter(item => item.category === category);
  if (!filteredItems.length) {
    newsList.innerHTML = '<p class="empty-news">등록된 소식이 없습니다.</p>';
    return;
  }
  newsList.innerHTML = filteredItems.map(item => `
    <article class="news-item">
      <time class="news-date"><strong>${item.day}</strong>${item.month}</time>
      <div class="news-item-info"><span class="news-label">[${item.label}]</span><a href="#news">${item.title}</a></div>
      <span class="news-category">${item.category === 'notice' ? '공지사항' : item.category === 'press' ? '보도자료' : '행사·모집'}</span>
    </article>`).join('');
}

tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
  });
  renderNews(tab.dataset.category);
}));

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  mainNav.classList.toggle('open', isOpen);
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', '메뉴 열기');
}));

document.querySelector('.search-form').addEventListener('submit', event => {
  event.preventDefault();
  const query = document.querySelector('#site-search').value.trim();
  if (!query) {
    document.querySelector('#site-search').focus();
    return;
  }
  const matches = newsItems.filter(item => item.title.includes(query));
  document.querySelector('#news').scrollIntoView({ behavior: 'smooth' });
  if (matches.length) {
    newsList.innerHTML = matches.map(item => `
      <article class="news-item"><time class="news-date"><strong>${item.day}</strong>${item.month}</time>
      <div class="news-item-info"><span class="news-label">[${item.label}]</span><a href="#news">${item.title}</a></div>
      <span class="news-category">검색 결과</span></article>`).join('');
  } else {
    newsList.innerHTML = `<p class="empty-news">‘${query}’ 검색 결과가 없습니다. 다른 검색어를 입력해 주세요.</p>`;
  }
});

document.querySelector('.font-control').addEventListener('click', () => {
  const enlarged = document.body.classList.toggle('large-text');
  document.body.style.fontSize = enlarged ? '17px' : '';
});

renderNews();