import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../utils/storage';
import { generateSharePoster, shareImage } from '../utils/share';
import LightingRitual from '../components/LightingRitual';
import FeedingRitual from '../components/FeedingRitual';
import MailboxRitual from '../components/MailboxRitual';
import StatusBar from '../components/StatusBar';
import './MemorialSpace.css';

export default function MemorialSpace() {
  const navigate = useNavigate();
  const petInfo = storage.getPetInfo();
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);

  useEffect(() => {
    // 检查并重置投喂次数
    storage.checkFeedingReset();
  }, []);

  if (!petInfo) {
    return null;
  }

  const handleMusicToggle = () => {
    setIsMusicPlaying(!isMusicPlaying);
    // TODO: 实际控制背景音乐播放
  };

  const handleAlbumClick = () => {
    navigate('/album');
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  const handleShareClick = async () => {
    if (!petInfo) return;
    
    try {
      // 显示加载提示
      const loadingToast = document.createElement('div');
      loadingToast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        z-index: 10000;
        font-size: 14px;
      `;
      loadingToast.textContent = '正在生成海报...';
      document.body.appendChild(loadingToast);

      const posterDataUrl = await generateSharePoster(petInfo);
      document.body.removeChild(loadingToast);

      // 尝试分享
      const shared = await shareImage(posterDataUrl, petInfo);
      
      if (!shared) {
        // 如果不支持分享或分享失败，显示成功提示
        const successToast = document.createElement('div');
        successToast.style.cssText = `
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 16px 24px;
          border-radius: 8px;
          z-index: 10000;
          font-size: 14px;
        `;
        successToast.textContent = '海报已保存到相册';
        document.body.appendChild(successToast);
        setTimeout(() => {
          document.body.removeChild(successToast);
        }, 2000);
      }
    } catch (error) {
      console.error('生成海报失败:', error);
      alert('生成海报失败，请稍后再试');
    }
  };

  return (
    <div className="memorial-space">
      {/* 背景音乐 */}
      {isMusicPlaying && (
        <audio 
          autoPlay 
          loop 
          style={{ display: 'none' }}
          onVolumeChange={(e) => {
            const audio = e.target as HTMLAudioElement;
            if (audio.volume === 0) {
              setIsMusicPlaying(false);
            }
          }}
        >
          {/* 这里可以添加实际的音频文件 */}
        </audio>
      )}

      {/* 状态栏 */}
      <StatusBar petInfo={petInfo} />

      {/* 顶部导航 */}
      <div className="memorial-nav">
        <button className="nav-btn share-btn" onClick={handleShareClick}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M18 8C19.6569 8 21 6.65685 21 5C21 3.34315 19.6569 2 18 2C16.3431 2 15 3.34315 15 5C15 5.35064 15.0602 5.68722 15.1707 6M18 16C19.6569 16 21 14.6569 21 13C21 11.3431 19.6569 10 18 10C16.3431 10 15 11.3431 15 13C15 13.3506 15.0602 13.6872 15.1707 14M6 8C7.65685 8 9 6.65685 9 5C9 3.34315 7.65685 2 6 2C4.34315 2 3 3.34315 3 5C3 5.35064 3.06015 5.68722 3.17071 6M6 16C7.65685 16 9 14.6569 9 13C9 11.3431 7.65685 10 6 10C4.34315 10 3 11.3431 3 13C3 13.3506 3.06015 13.6872 3.17071 14M8.82929 6C8.93985 5.68722 9 5.35064 9 5C9 3.34315 7.65685 2 6 2C4.34315 2 3 3.34315 3 5C3 5.35064 3.06015 5.68722 3.17071 6M15.1707 14C15.2813 14.3128 15.3414 14.6494 15.3414 15C15.3414 16.6569 14.0003 18 12.3414 18C10.6826 18 9.34143 16.6569 9.34143 15C9.34143 14.6494 9.40158 14.3128 9.51214 14M8.82929 6L15.1707 14M15.1707 6L8.82929 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button className="nav-btn music-btn" onClick={handleMusicToggle}>
          {isMusicPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19.07 4.93C20.9447 6.80528 21.9979 9.34835 21.9979 12C21.9979 14.6517 20.9447 17.1947 19.07 19.07M15.54 8.46C16.4774 9.39764 17.0039 10.6692 17.0039 12C17.0039 13.3308 16.4774 14.6024 15.54 15.54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="23" y1="9" x2="17" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="17" y1="9" x2="23" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
        </button>
        <button className="nav-btn profile-btn" onClick={handleProfileClick}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* 主场景 */}
      <div className="memorial-scene">
        {/* 背景 */}
        <div className="scene-background">
          <div className="window-frame">
            <div className="window-light"></div>
          </div>
          <div className="plant plant-1"></div>
          <div className="plant plant-2"></div>
        </div>

        {/* 核心物件 */}
        <div className="scene-objects">
          {/* 相框 */}
          <div className="photo-frame">
            <div className="frame-inner">
              <img src={petInfo.avatar} alt={petInfo.nickname} />
            </div>
          </div>

          {/* 香薰/蜡烛 */}
          <LightingRitual />

          {/* 饭盆 */}
          <FeedingRitual />

          {/* 日记本 */}
          <div className="diary-book" onClick={handleAlbumClick}>
            <div className="diary-cover">
              <div className="diary-title">回忆</div>
            </div>
          </div>

          {/* 信箱 */}
          <MailboxRitual />
        </div>
      </div>
    </div>
  );
}

