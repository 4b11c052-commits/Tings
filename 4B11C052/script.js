document.addEventListener('DOMContentLoaded', function() {
    // 音樂控制
    const music = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeValue = document.querySelector('.volume-value');
    let isPlaying = true;

    // 設置初始音量為 50%
    music.volume = 0.5;

    // 自動播放音樂的函數
    async function playMusic() {
        try {
            // 嘗試播放音樂
            await music.play();
            musicToggle.textContent = '🎵';
            musicToggle.classList.add('playing');
            isPlaying = true;
        } catch (err) {
            // 如果自動播放失敗，添加點擊事件監聽器
            document.addEventListener('click', function initPlay() {
                music.play();
                musicToggle.textContent = '🎵';
                musicToggle.classList.add('playing');
                isPlaying = true;
                // 移除監聽器，避免重複觸發
                document.removeEventListener('click', initPlay);
            }, { once: true });
        }
    }

    // 頁面加載時立即嘗試播放
    playMusic();

    // 音量控制
    volumeSlider.addEventListener('input', function() {
        const volume = this.value / 100;
        music.volume = volume;
        volumeValue.textContent = `${this.value}%`;
    });

    // 播放控制
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            music.pause();
            musicToggle.textContent = '🔇';
            musicToggle.classList.remove('playing');
        } else {
            music.play();
            musicToggle.textContent = '🎵';
            musicToggle.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });

    // 第二個作品的切換功能
    const workItemTwo = document.querySelector('.work-item');
    if (workItemTwo) {
        const imagesTwo = workItemTwo.querySelectorAll('img');
        const prevBtnTwo = workItemTwo.querySelector('.prev-btn');
        const nextBtnTwo = workItemTwo.querySelector('.next-btn');
        let currentIndexTwo = 0;

        function showImageTwo(index) {
            imagesTwo.forEach(img => img.classList.remove('active'));
            imagesTwo[index].classList.add('active');
        }

        prevBtnTwo.addEventListener('click', () => {
            currentIndexTwo = (currentIndexTwo - 1 + imagesTwo.length) % imagesTwo.length;
            showImageTwo(currentIndexTwo);
        });

        nextBtnTwo.addEventListener('click', () => {
            currentIndexTwo = (currentIndexTwo + 1) % imagesTwo.length;
            showImageTwo(currentIndexTwo);
        });
    }

    // 第三個作品的互動效果
    const workItemThree = document.querySelector('.work-item-three');
    if (workItemThree) {
        workItemThree.addEventListener('mousemove', (e) => {
            const rect = workItemThree.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // 計算偏移比例 (-50% ~ 50%)
            const xOffset = (x / rect.width - 0.5) * 40; // 增加傾斜角度
            const yOffset = (y / rect.height - 0.5) * 40;

            // 計算陰影距離和模糊度
            const shadowX = -xOffset * 1.5;
            const shadowY = -yOffset * 1.5;
            const shadowBlur = Math.abs(xOffset) + Math.abs(yOffset) + 20;
            const shadowIntensity = 0.7;

            // 應用效果
            workItemThree.style.transform = `
                perspective(1000px)
                rotateX(${-yOffset}deg)
                rotateY(${xOffset}deg)
                scale(1.02)
            `;
            workItemThree.style.boxShadow = `
                ${shadowX}px ${shadowY}px ${shadowBlur}px 
                rgba(0, 0, 0, ${shadowIntensity}),
                inset ${-shadowX/4}px ${-shadowY/4}px ${shadowBlur/2}px 
                rgba(255, 255, 255, 0.1)
            `;
        });

        workItemThree.addEventListener('mouseleave', () => {
            workItemThree.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            workItemThree.style.boxShadow = '10px 10px 20px rgba(0, 0, 0, 0.5)';
        });

        // 圖片切換功能
        const images = workItemThree.querySelectorAll('img');
        const prevBtn = workItemThree.querySelector('.prev-btn');
        const nextBtn = workItemThree.querySelector('.next-btn');
        let currentIndex = 0;

        function showImage(index, direction) {
            images.forEach(img => {
                img.classList.remove('active', 'next', 'prev');
            });

            images[currentIndex].classList.remove('active');
            
            if (direction === 'next') {
                images[currentIndex].classList.add('prev');
                images[index].classList.add('next');
            } else if (direction === 'prev') {
                images[currentIndex].classList.add('next');
                images[index].classList.add('prev');
            }

            // 強制重繪
            workItemThree.offsetHeight;

            // 添加活動類
            images[index].classList.add('active');
            images[index].classList.remove('next', 'prev');
        }

        function nextImage() {
            const nextIndex = (currentIndex + 1) % images.length;
            showImage(nextIndex, 'next');
            currentIndex = nextIndex;
        }

        function prevImage() {
            const prevIndex = (currentIndex - 1 + images.length) % images.length;
            showImage(prevIndex, 'prev');
            currentIndex = prevIndex;
        }

        prevBtn.addEventListener('click', prevImage);
        nextBtn.addEventListener('click', nextImage);
    }

    // 添加技能條效果
    const skillLevels = document.querySelectorAll('.skill-level');
    
    skillLevels.forEach(level => {
        const targetLevel = level.getAttribute('data-level');
        level.style.setProperty('--target-width', targetLevel + '%');
    });

    // 監聽技能區域的可見性
    const skillsContainer = document.querySelector('.skills-container');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillLevels.forEach(level => {
                    level.style.width = level.style.getPropertyValue('--target-width');
                });
            } else {
                skillLevels.forEach(level => {
                    level.style.width = '0%';
                });
            }
        });
    }, {
        threshold: 0.5
    });

    if (skillsContainer) {
        observer.observe(skillsContainer);
    }

    // 添加 Bottom 滾動功能
    const bottomLink = document.querySelector('a[href="#bottom"]');
    if (bottomLink) {
        bottomLink.addEventListener('click', function(e) {
            e.preventDefault();
            const content = document.querySelector('.content');
            content.scrollTo({
                top: content.scrollHeight,
                behavior: 'smooth'
            });
        });
    }
});
