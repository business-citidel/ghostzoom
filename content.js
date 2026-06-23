let globalZoom = 1;

// Alt + 휠 → 마우스 위치 기준 화면 확대/축소 (1배~4배)
window.addEventListener('wheel', (e) => {
    if (!e.altKey) return;
    e.preventDefault();

    globalZoom += e.deltaY * -0.001;
    globalZoom = Math.min(Math.max(1, globalZoom), 4);

    document.documentElement.style.transformOrigin = `${e.clientX + window.scrollX}px ${e.clientY + window.scrollY}px`;
    document.documentElement.style.transform = `scale(${globalZoom})`;
}, { passive: false });

// Alt + Q → 현재 시점 앞뒤 2.5초 구간 무한 반복
// Alt + W → 반복 해제
let loopInterval = null;

window.addEventListener('keydown', (e) => {
    const video = document.querySelector('video');
    if (!video) return;

    if (e.altKey && e.key.toLowerCase() === 'q') {
        e.preventDefault();
        const now = video.currentTime;
        const loopStart = Math.max(0, now - 2.5);
        const loopEnd = Math.min(video.duration, now + 2.5);
        video.currentTime = loopStart;
        clearInterval(loopInterval);
        loopInterval = setInterval(() => {
            if (video.currentTime >= loopEnd) video.currentTime = loopStart;
        }, 10);
    }

    if (e.altKey && e.key.toLowerCase() === 'w') {
        e.preventDefault();
        clearInterval(loopInterval);
        loopInterval = null;
    }
});
