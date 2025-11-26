// 当网页的所有内容都加载完毕后再执行
document.addEventListener('DOMContentLoaded', function() {

    // 1. 为导航栏的每个链接添加点击提示
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // 阻止链接默认的跳转行为（因为我们用了#，页面会跳转）
            // event.preventDefault();
            alert('你点击了：' + this.textContent);
        });
    });

    // 2. 点击"关于我"部分的图片，可以切换一张（模拟）
    const myImage = document.querySelector('#about img');
    if (myImage) {
        myImage.addEventListener('click', function() {
            if (this.src.includes('placeholder')) {
                // 这里可以换成你自己的图片URL
                this.src = 'https://youke1.picui.cn/s1/2025/11/26/6926f1275f5b5.jpegtext=新图片！';
            } else {
                this.src = 'https://youke1.picui.cn/s1/2025/11/26/6926f23de803e.jpegtext=这是我的照片';
            }
        });
        // 给图片添加一个提示光标
        myImage.style.cursor = 'pointer';
    }

    // 3. 在控制台打印一条欢迎信息
    console.log('🎉 网站加载成功！欢迎你，开发者！');

    // ========== 音乐播放器功能 ==========
    const music = document.getElementById('bgMusic');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    
    // 设置音乐循环播放（确保loop属性已设置）
    music.loop = true;
    music.volume = 0.3; // 初始音量设置为30%
    
    // 播放按钮点击事件
    playBtn.addEventListener('click', function() {
        music.play().then(() => {
            console.log('音乐开始播放');
            playBtn.style.display = 'none';
            pauseBtn.style.display = 'block';
        }).catch(error => {
            console.log('播放失败:', error);
            alert('播放失败，请检查音乐文件是否存在或点击页面任意处后重试');
        });
    });
    
    // 暂停按钮点击事件
    pauseBtn.addEventListener('click', function() {
        music.pause();
        playBtn.style.display = 'block';
        pauseBtn.style.display = 'none';
    });
    
    // 音量控制
    volumeSlider.addEventListener('input', function() {
        music.volume = this.value;
    });
    
    // 初始隐藏暂停按钮
    pauseBtn.style.display = 'none';
    
    // 音乐播放结束时的处理（虽然循环播放不会真正结束）
    music.addEventListener('ended', function() {
        console.log('音乐播放结束');
        // 由于设置了loop=true，实际上不会触发这个事件
    });
    
    // 音乐加载错误的处理
    music.addEventListener('error', function(e) {
        console.error('音乐加载错误:', e);
        const musicTitle = document.querySelector('.music-title');
        musicTitle.textContent = '音乐加载失败';
        musicTitle.style.color = 'red';
        
        // 禁用播放按钮
        playBtn.disabled = true;
        playBtn.textContent = '❌ 音乐文件缺失';
        playBtn.style.background = '#ccc';
    });
    
    console.log('🎵 音乐播放器已加载完成');
});
