 // Анимация при наведении на карточки
        document.addEventListener('DOMContentLoaded', function() {
            // Получаем все карточки репозиториев
            const repoCards = document.querySelectorAll('.repo-card');
            
            // Добавляем обработчики событий для каждой карточки
            repoCards.forEach(card => {
                // При наведении добавляем дополнительные эффекты
                card.addEventListener('mouseenter', function() {
                    // Добавляем класс для дополнительного свечения
                    this.style.boxShadow = '0 15px 30px rgba(88, 166, 255, 0.15)';
                    
                    // Анимация для заголовка
                    const title = this.querySelector('.repo-title');
                    if (title) {
                        title.style.transition = 'color 0.3s';
                        title.style.color = '#79c0ff';
                    }
                });
                
                card.addEventListener('mouseleave', function() {
                    // Убираем эффекты
                    this.style.boxShadow = '';
                    
                    const title = this.querySelector('.repo-title');
                    if (title) {
                        title.style.color = '#58a6ff';
                    }
                });
                
                // Клик по карточке
                card.addEventListener('click', function(e) {
                    // Предотвращаем клик по ссылкам
                    if (e.target.tagName !== 'A' && e.target.className !== 'custom-checkbox') {
                        console.log('Выбрана карточка:', this.id);
                    }
                });
            });
            
            // Работа с чекбоксом PowerToys
            const powertoysCheckbox = document.getElementById('powertoys-checkbox');
            if (powertoysCheckbox) {
                powertoysCheckbox.addEventListener('click', function() {
                    this.classList.toggle('checked');
                    
                    // Анимация при клике
                    this.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                    
                    // Показываем уведомление
                    const repoTitle = document.querySelector('#powertoys .repo-title').textContent;
                    if (this.classList.contains('checked')) {
                        console.log(`Репозиторий "${repoTitle}" отмечен`);
                    } else {
                        console.log(`Репозиторий "${repoTitle}" снят с отметки`);
                    }
                });
            }
            
            // Добавляем анимацию для иконок звезд при загрузке
            setTimeout(() => {
                const starIcons = document.querySelectorAll('.star-icon');
                starIcons.forEach((icon, index) => {
                    setTimeout(() => {
                        icon.style.animation = 'starPulse 0.5s ease';
                        setTimeout(() => {
                            icon.style.animation = '';
                        }, 500);
                    }, index * 100);
                });
            }, 1000);
            
            // Адаптивное поведение при изменении размера окна
            window.addEventListener('resize', function() {
                // Можно добавить логику для изменения отображения при изменении размера
                console.log(`Размер окна: ${window.innerWidth} x ${window.innerHeight}`);
            });
        });
        
        // Простая анимация счетчиков при загрузке
        function animateCounter(element, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const value = Math.floor(progress * (end - start) + start);
                element.textContent = value.toLocaleString() + (element.textContent.includes('k') ? 'k' : '');
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
        
        // Запускаем анимацию счетчиков после загрузки
        window.onload = function() {
            // Анимация для первого репозитория (пример)
            const firstRepoStats = document.querySelector('#vscode .repo-stats');
            if (firstRepoStats) {
                const stats = firstRepoStats.querySelectorAll('.stat span');
                animateCounter(stats[0], 0, 179, 1500);
                animateCounter(stats[1], 0, 36, 1500);
            }
        };