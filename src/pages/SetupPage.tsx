import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../utils/storage';
import { PetInfo } from '../types';
import { getTodayString } from '../utils/date';
import './SetupPage.css';

export default function SetupPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [avatar, setAvatar] = useState<string>('');
  const [nickname, setNickname] = useState('');
  const [category, setCategory] = useState<'dog' | 'cat' | 'other'>('dog');
  const [passingDate, setPassingDate] = useState(getTodayString());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setAvatar(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!avatar || !nickname.trim() || !passingDate) {
      return;
    }

    setIsSubmitting(true);

    const petInfo: PetInfo = {
      id: Date.now().toString(),
      avatar,
      nickname: nickname.trim(),
      category,
      passingDate,
    };

    storage.savePetInfo(petInfo);

    // 播放过渡动画
    await new Promise(resolve => setTimeout(resolve, 2000));

    navigate('/memorial');
  };

  const canSubmit = avatar && nickname.trim() && passingDate;

  return (
    <div className="setup-page">
      <div className="setup-container">
        <h2 className="setup-title">为宝贝安家</h2>
        
        <div className="setup-form">
          {/* 头像上传 */}
          <div className="form-item">
            <label className="form-label">宠物头像</label>
            <div className="avatar-upload" onClick={handleAvatarClick}>
              {avatar ? (
                <div className="avatar-preview">
                  <img src={avatar} alt="宠物头像" />
                  <div className="avatar-overlay">
                    <span>更换</span>
                  </div>
                </div>
              ) : (
                <div className="avatar-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                    <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3.41 22C3.41 18.13 7.26 15 12 15C16.74 15 20.59 18.13 20.59 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>点击上传</span>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>

          {/* 昵称 */}
          <div className="form-item">
            <label className="form-label">昵称</label>
            <input
              type="text"
              className="form-input"
              placeholder="输入宝贝的昵称"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={20}
            />
          </div>

          {/* 宠物类别 */}
          <div className="form-item">
            <label className="form-label">宠物类别</label>
            <div className="category-selector">
              <button
                className={`category-btn ${category === 'dog' ? 'active' : ''}`}
                onClick={() => setCategory('dog')}
              >
                <span>🐕</span>
                <span>汪星人</span>
              </button>
              <button
                className={`category-btn ${category === 'cat' ? 'active' : ''}`}
                onClick={() => setCategory('cat')}
              >
                <span>🐱</span>
                <span>喵星人</span>
              </button>
              <button
                className={`category-btn ${category === 'other' ? 'active' : ''}`}
                onClick={() => setCategory('other')}
              >
                <span>🐾</span>
                <span>其他</span>
              </button>
            </div>
          </div>

          {/* 离世日期 */}
          <div className="form-item">
            <label className="form-label">离世日期</label>
            <input
              type="date"
              className="form-input"
              value={passingDate}
              onChange={(e) => setPassingDate(e.target.value)}
              max={getTodayString()}
            />
          </div>
        </div>

        {/* 完成按钮 */}
        <button
          className={`submit-button ${canSubmit ? 'active' : ''} ${isSubmitting ? 'submitting' : ''}`}
          onClick={handleSubmit}
          disabled={!canSubmit || isSubmitting}
        >
          {isSubmitting ? (
            <>
              <div className="footprints-animation">
                <span>🐾</span>
                <span>🐾</span>
                <span>🐾</span>
              </div>
            </>
          ) : (
            '完成'
          )}
        </button>
      </div>
    </div>
  );
}

