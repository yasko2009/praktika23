
// Взаимодействие с DOM 
const reposData = [
    {name: 'vscode', desc: 'Visual Studio Code', lang: 'TypeScript', stars: '179k', forks: '36.7k'},
    {name: 'PowerToys', desc: 'Windows utilities', lang: 'C#', stars: '126k', forks: '7.5k'},
    {name: 'semantic-kernel', desc: 'LLM integration', lang: 'C#', stars: '26.8k', forks: '4.4k'},
    {name: 'TypeScript', desc: 'JavaScript superset', lang: 'TypeScript', stars: '107k', forks: '13.2k'},
    {name: 'terminal', desc: 'Windows Terminal', lang: 'C++', stars: '101k', forks: '9k'}
];

// Функция для загрузки репозиториев
function loadRepos() {
    const container = document.getElementById('repos');
    const username = document.getElementById('username').value || 'microsoft';
    
    // Очищаем контейнер
    container.innerHTML = '';
    
    // Динамически создаем элементы
    reposData.forEach(repo => {
        const repoDiv = document.createElement('div');
        repoDiv.className = 'repo-item';
        repoDiv.innerHTML = `
            <h3>${username}/${repo.name}</h3>
            <p>${repo.desc}</p>
            <p>${repo.stars} | ${repo.forks} | ${repo.lang}</p>
        `;
        container.appendChild(repoDiv);
    });
    
    // History API 
    // Сохраняем в историю браузера
    const state = { user: username, action: 'load' };
    history.pushState(state, '', `?user=${username}`);
    console.log('Добавлено в историю:', state);
}

// Функция для сохранения имени
function saveUsername() {
    const username = document.getElementById('username').value;
    
    // ===== 7. Storage API =====
    // localStorage - сохраняется навсегда
    localStorage.setItem('githubUser', username);
    console.log('Сохранено в localStorage:', username);
    
    // sessionStorage - только на время сессии
    sessionStorage.setItem('currentUser', username);
    console.log('Сохранено в sessionStorage:', username);
    
    alert(`Имя пользователя "${username}" сохранено!`);
}

// Функция для очистки
function clearAll() {
    localStorage.clear();
    sessionStorage.clear();
    document.getElementById('repos').innerHTML = '';
    console.log('Все данные очищены');
}

// Navigator
function showBrowserInfo() {
    console.log('=== Navigator Info ===');
    console.log('Браузер:', navigator.userAgent);
    console.log('Язык:', navigator.language);
    console.log('Онлайн:', navigator.onLine);
    console.log('Платформа:', navigator.platform);
}

// Location 
function showLocationInfo() {
    console.log('=== Location Info ===');
    console.log('URL:', location.href);
    console.log('Протокол:', location.protocol);
    console.log('Хост:', location.host);
    console.log('Путь:', location.pathname);
    console.log('Параметры:', location.search);
}

// События
function setupEventListeners() {
    // Кнопка загрузки
    document.getElementById('loadBtn').addEventListener('click', loadRepos);
    
    // Кнопка сохранения
    document.getElementById('saveBtn').addEventListener('click', saveUsername);
    
    // Кнопка очистки
    document.getElementById('clearBtn').addEventListener('click', clearAll);
    
    // Ввод с клавиатуры
    document.getElementById('username').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loadRepos();
        }
    });
    
    // Событие загрузки страницы
    window.addEventListener('load', function() {
        console.log('Страница полностью загружена');
        showBrowserInfo();
        showLocationInfo();
        
        // Загружаем сохраненное имя
        const savedUser = localStorage.getItem('githubUser');
        if (savedUser) {
            document.getElementById('username').value = savedUser;
            console.log('Загружено из localStorage:', savedUser);
        }
        
        // Проверяем параметр в URL
        const params = new URLSearchParams(location.search);
        const urlUser = params.get('user');
        if (urlUser) {
            document.getElementById('username').value = urlUser;
            loadRepos();
        }
    });
    
    // Событие изменения размера окна
    window.addEventListener('resize', function() {
        console.log('Размер окна:', window.innerWidth, 'x', window.innerHeight);
    });
    
    // События истории
    window.addEventListener('popstate', function(event) {
        console.log('Навигация по истории:', event.state);
        if (event.state && event.state.user) {
            document.getElementById('username').value = event.state.user;
            loadRepos();
        }
    });
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, инициализация...');
    setupEventListeners();
    
    // Автоматическая загрузка репозиториев при старте
    setTimeout(loadRepos, 100);
});