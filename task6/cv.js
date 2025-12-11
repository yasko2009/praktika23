// События и промисы
class GitHubAPI {
    // Получить репозитории пользователя
    async getUserRepos(username) {
        try {
            console.log(`Загрузка репозиториев для: ${username}`);
            
            // Используем fetch для HTTP запроса
            const response = await fetch(`https://api.github.com/users/${username}/repos`);
            
            if (!response.ok) {
                throw new Error(`Ошибка: ${response.status}`);
            }
            
            const repos = await response.json();
            console.log('Загружено репозиториев:', repos.length);
            return repos;
            
        } catch (error) {
            console.error('Ошибка при загрузке:', error);
            throw error;
        }
    }
    
    // Получить детали репозитория
    async getRepoDetails(fullName) {
        try {
            console.log(`Загрузка деталей репозитория: ${fullName}`);
            
            const response = await fetch(`https://api.github.com/repos/${fullName}`);
            
            if (!response.ok) {
                throw new Error(`Ошибка: ${response.status}`);
            }
            
            const repo = await response.json();
            return repo;
            
        } catch (error) {
            console.error('Ошибка при загрузке репозитория:', error);
            throw error;
        }
    }
}

// Роутинг и URL
class Router {
    constructor() {
        this.api = new GitHubAPI();
        this.init();
    }
    
    init() {
        // Обработчик изменения URL
        window.addEventListener('popstate', () => {
            this.handleRoute();
        });
        
        // Обработчик загрузки страницы
        window.addEventListener('DOMContentLoaded', () => {
            this.handleRoute();
            
            // Установка cookie
            this.setCookie('last_visit', new Date().toISOString(), 7);
            console.log('Cookie установлены:', document.cookie);
        });
    }
    
    // Обработка маршрутов
    handleRoute() {
        const path = window.location.pathname;
        const searchParams = new URLSearchParams(window.location.search);
        
        console.log('Текущий URL:', window.location.href);
        
        if (path === '/' || path === '/index.html') {
            // Главная страница со списком репозиториев
            const username = searchParams.get('username') || 'microsoft';
            this.showReposPage(username);
        } else if (path.startsWith('/repo/')) {
            // Страница деталей репозитория
            const repoId = path.split('/')[2];
            this.showRepoDetailPage(repoId);
        }
    }
    
    // Показать страницу репозиториев
    async showReposPage(username) {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="user-input">
                <input type="text" id="usernameInput" placeholder="GitHub username" value="${username}">
                <button onclick="router.loadRepos()">Загрузить</button>
            </div>
            <div id="repoList" class="repo-list">
                <div class="loading">Загрузка репозиториев...</div>
            </div>
        `;
        
        await this.loadRepos(username);
    }
    
    // Загрузить репозитории
    async loadRepos(username = null) {
        if (!username) {
            username = document.getElementById('usernameInput').value;
        }
        
        // Обновляем URL
        window.history.pushState(
            { username: username },
            '',
            `/?username=${username}`
        );
        
        const repoList = document.getElementById('repoList');
        
        try {
            // Загружаем репозитории
            const repos = await this.api.getUserRepos(username);
            
            if (repos.length === 0) {
                repoList.innerHTML = '<div class="error">У пользователя нет репозиториев</div>';
                return;
            }
            
            // Создаем список репозиториев
            repoList.innerHTML = repos.map(repo => `
                <div class="repo-item" onclick="router.showRepo('${repo.full_name}')">
                    <h3>${repo.name}</h3>
                    <p>${repo.description || 'Нет описания'}</p>
                    <p>${repo.stargazers_count} | ${repo.forks_count} | ${repo.language || 'Unknown'}</p>
                </div>
            `).join('');
            
        } catch (error) {
            repoList.innerHTML = `
                <div class="error">
                    Не удалось загрузить репозитории для пользователя "${username}"
                    <br>
                    <small>${error.message}</small>
                </div>
            `;
        }
    }
    
    // Показать детали репозитория
    async showRepo(fullName) {
        const repoList = document.getElementById('repoList');
        repoList.innerHTML = '<div class="loading">Загрузка деталей...</div>';
        
        try {
            // Загружаем детали репозитория
            const repo = await this.api.getRepoDetails(fullName);
            
            // Обновляем URL
            window.history.pushState(
                { repo: repo.full_name },
                '',
                `/repo/${repo.id}`
            );
            
            // Показываем детали
            this.showRepoDetail(repo);
            
        } catch (error) {
            repoList.innerHTML = `
                <div class="error">
                    Не удалось загрузить детали репозитория
                    <br>
                    <small>${error.message}</small>
                </div>
            `;
        }
    }
    
    // Показать детальную страницу репозитория
    showRepoDetailPage(repoId) {
        // В реальном приложении здесь был бы запрос к API по ID
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="repo-detail">
                <h2>Детали репозитория</h2>
                <p>ID: ${repoId}</p>
                <p>Для демонстрации: используйте кнопку "Назад"</p>
                <button class="back-btn" onclick="router.goBack()">← Назад к списку</button>
            </div>
        `;
    }
    
    // Показать детали репозитория после загрузки
    showRepoDetail(repo) {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="repo-detail">
                <h2>${repo.full_name}</h2>
                <p><strong>Описание:</strong> ${repo.description || 'Нет описания'}</p>
                <p><strong>Язык:</strong> ${repo.language || 'Не указан'}</p>
                <p><strong>Звезды:</strong> ${repo.stargazers_count}</p>
                <p><strong>Форки:</strong> ${repo.forks_count}</p>
                <p><strong>Создан:</strong> ${new Date(repo.created_at).toLocaleDateString()}</p>
                <p><strong>Последнее обновление:</strong> ${new Date(repo.updated_at).toLocaleDateString()}</p>
                <p><strong>URL:</strong> <a href="${repo.html_url}" target="_blank">${repo.html_url}</a></p>
                <button class="back-btn" onclick="router.goBack()">← Назад к списку</button>
            </div>
        `;
    }
    
    // Вернуться назад
    goBack() {
        window.history.back();
    }
    
    // Cookies
    setCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/";
    }
    
    getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
        }
        return null;
    }
    
    deleteCookie(name) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    }
}

// Демонстрация промисов
function demonstratePromises() {
    console.log('\n=== Демонстрация Promise ===');
    
    // Создание Promise
    const myPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.3;
            if (success) {
                resolve('Promise выполнен успешно!');
            } else {
                reject('Promise отклонен!');
            }
        }, 1000);
    });
    
    // Использование Promise
    myPromise
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.log(error);
        })
        .finally(() => {
            console.log('Promise завершен (успешно или с ошибкой)');
        });
    
    // Promise.all - несколько промисов параллельно
    const promise1 = Promise.resolve('Первый');
    const promise2 = new Promise(resolve => 
        setTimeout(() => resolve('Второй'), 500)
    );
    
    Promise.all([promise1, promise2])
        .then(results => {
            console.log('Promise.all завершен:', results);
        });
    
    // Promise.race - первый выполнившийся
    const fastPromise = new Promise(resolve => 
        setTimeout(() => resolve('Быстрый'), 300)
    );
    const slowPromise = new Promise(resolve => 
        setTimeout(() => resolve('Медленный'), 1000)
    );
    
    Promise.race([fastPromise, slowPromise])
        .then(winner => {
            console.log('Promise.race победил:', winner);
        });
}

// Инициализация
let router;

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    router = new Router();
    
    // Демонстрация работы с промисами
    demonstratePromises();
    
    // Показать сохраненные cookies
    const lastVisit = router.getCookie('last_visit');
    if (lastVisit) {
        console.log('Последний визит был:', new Date(lastVisit).toLocaleString());
    }
    
    // Глобальный доступ к router
    window.router = router;
});