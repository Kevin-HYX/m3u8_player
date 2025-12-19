var video = document.getElementById('video');
var progressSaveInterval;
var currentM3u8Url;
var lastClickTime = 0;
var clickDebounceTime = 300; // 300ms防抖时间

// 播放进度管理
function saveProgress() {
    if (currentM3u8Url && video.currentTime > 0) {
        const progress = {
            time: video.currentTime,
            duration: video.duration,
            timestamp: Date.now()
        };
        localStorage.setItem('m3u8_progress_' + btoa(currentM3u8Url), JSON.stringify(progress));
    }
}

function loadProgress(url) {
    try {
        const saved = localStorage.getItem('m3u8_progress_' + btoa(url));
        if (saved) {
            const progress = JSON.parse(saved);
            // 只有在进度大于10秒且小于总时长的90%时才恢复
            if (progress.time > 10 && progress.time < (progress.duration * 0.9)) {
                return progress.time;
            }
        }
    } catch (e) {
        console.log('Failed to load progress:', e);
    }
    return 0;
}

function startProgressSaving() {
    if (progressSaveInterval) {
        clearInterval(progressSaveInterval);
    }
    progressSaveInterval = setInterval(saveProgress, 1000);
}

function stopProgressSaving() {
    if (progressSaveInterval) {
        clearInterval(progressSaveInterval);
        progressSaveInterval = null;
    }
}

function playM3u8(url) {
    if (!url) return;
    
    currentM3u8Url = decodeURIComponent(url);
    const savedTime = loadProgress(currentM3u8Url);
    
    if (Hls.isSupported()) {
        video.volume = 0.3;
        var hls = new Hls();
        hls.loadSource(currentM3u8Url);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, function () {
            if (savedTime > 0) {
                video.currentTime = savedTime;
                console.log('Restored playback position:', savedTime);
            }
            video.play();
            startProgressSaving();
        });
        document.title = currentM3u8Url;
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = currentM3u8Url;
        video.addEventListener('canplay', function () {
            if (savedTime > 0) {
                video.currentTime = savedTime;
                console.log('Restored playback position:', savedTime);
            }
            video.play();
            startProgressSaving();
        });
        video.volume = 0.3;
        document.title = currentM3u8Url;
    }
}

function playPause(e) {
    // 防抖机制，防止短时间内重复触发
    const currentTime = Date.now();
    if (currentTime - lastClickTime < clickDebounceTime) {
        console.log('Click ignored due to debounce');
        return;
    }
    lastClickTime = currentTime;
    
    // 防止事件冒泡和默认行为，避免双重触发
    if (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
    }
    
    console.log('Play/Pause triggered, video paused:', video.paused);
    video.paused ? video.play() : video.pause();
}

function volumeUp() {
    if (video.volume <= 0.9) video.volume += 0.1;
}

function volumeDown() {
    if (video.volume >= 0.1) video.volume -= 0.1;
}

function seekRight() {
    video.currentTime += 5;
}

function seekLeft() {
    video.currentTime -= 5;
}

function toggleMute() {
    video.muted = !video.muted;
}

function vidFullscreen() {
    if (video.requestFullscreen) {
        video.requestFullscreen();
    } else if (video.mozRequestFullScreen) {
        video.mozRequestFullScreen();
    } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
    }
}

playM3u8(window.location.href.split('#')[1]);
$(window).on('load', function () {
    // 先解绑可能存在的旧事件，防止重复绑定
    $('#video').off('mouseup click mousedown');
    Mousetrap.reset();
    
    // 禁用视频元素的所有默认鼠标事件
    $('#video').on('click mousedown', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        return false;
    });
    
    // 修复双重触发问题：只使用mouseup事件，并添加防抖
    $('#video').on('mouseup', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        // 只响应左键点击
        if (e.which === 1) {
            playPause(e);
        }
        return false;
    });
    
    // 键盘事件绑定 - 使用keyup事件而不是keydown，只在按键释放时触发
    Mousetrap.bind('space', function(e) {
        playPause(e);
        return false; // 阻止默认行为
    }, 'keyup');
    
    Mousetrap.bind('up', volumeUp, 'keyup');
    Mousetrap.bind('down', volumeDown, 'keyup');
    Mousetrap.bind('right', seekRight, 'keyup');
    Mousetrap.bind('left', seekLeft, 'keyup');
    Mousetrap.bind('f', vidFullscreen, 'keyup');
    Mousetrap.bind('m', toggleMute, 'keyup');
    
    // 页面卸载时保存进度
    $(window).on('beforeunload', function() {
        saveProgress();
        stopProgressSaving();
    });
    
    // 视频结束时清除进度记录
    video.addEventListener('ended', function() {
        if (currentM3u8Url) {
            localStorage.removeItem('m3u8_progress_' + btoa(currentM3u8Url));
        }
        stopProgressSaving();
    });
});
