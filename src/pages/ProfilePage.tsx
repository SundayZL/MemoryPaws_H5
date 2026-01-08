import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../utils/storage';
import { PetInfo } from '../types';
import { getDaysSincePassing, formatDate } from '../utils/date';
import './ProfilePage.css';

export default function ProfilePage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const petInfo = storage.getPetInfo();
  const ritualData = storage.getData().ritualData;
  const memories = storage.getMemories();
  const letters = storage.getLetters();

  const [isEditing, setIsEditing] = useState(false);
  const [editedInfo, setEditedInfo] = useState<PetInfo | null>(null);

  if (!petInfo) {
    return null;
  }

  const daysSincePassing = getDaysSincePassing(petInfo.passingDate);

  const handleEdit = () => {
    setEditedInfo({ ...petInfo });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editedInfo) {
      storage.savePetInfo(editedInfo);
      setIsEditing(false);
      window.location.reload(); // 简单刷新以更新数据
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedInfo(null);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editedInfo) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setEditedInfo({ ...editedInfo, avatar: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearCache = () => {
    if (confirm('确定要清空所有数据吗？此操作不可恢复。')) {
      storage.clearAll();
      navigate('/');
    }
  };

  const displayInfo = editedInfo || petInfo;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <button className="back-button" onClick={() => navigate('/memorial')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h2 className="profile-title">守护人</h2>
        {!isEditing && (
          <button className="edit-button" onClick={handleEdit}>
            编辑
          </button>
        )}
      </div>

      <div className="profile-content">
        {/* 宠物信息卡片 */}
        <div className="info-card">
          <div className="avatar-section">
            {isEditing ? (
              <>
                <div className="avatar-preview-large">
                  <img src={displayInfo.avatar} alt={displayInfo.nickname} />
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  style={{ display: 'none' }}
                />
                <button
                  className="change-avatar-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  更换头像
                </button>
              </>
            ) : (
              <div className="avatar-preview-large">
                <img src={displayInfo.avatar} alt={displayInfo.nickname} />
              </div>
            )}
            <h3 className="pet-name">{displayInfo.nickname}</h3>
            <p className="pet-category">
              {displayInfo.category === 'dog' ? '🐕 汪星人' : 
               displayInfo.category === 'cat' ? '🐱 喵星人' : '🐾 其他'}
            </p>
          </div>

          {isEditing ? (
            <div className="edit-form">
              <div className="form-group">
                <label>昵称</label>
                <input
                  type="text"
                  value={displayInfo.nickname}
                  onChange={(e) => setEditedInfo({ ...displayInfo, nickname: e.target.value })}
                  maxLength={20}
                />
              </div>
              <div className="form-group">
                <label>宠物类别</label>
                <div className="category-buttons">
                  <button
                    className={displayInfo.category === 'dog' ? 'active' : ''}
                    onClick={() => setEditedInfo({ ...displayInfo, category: 'dog' })}
                  >
                    🐕 汪星人
                  </button>
                  <button
                    className={displayInfo.category === 'cat' ? 'active' : ''}
                    onClick={() => setEditedInfo({ ...displayInfo, category: 'cat' })}
                  >
                    🐱 喵星人
                  </button>
                  <button
                    className={displayInfo.category === 'other' ? 'active' : ''}
                    onClick={() => setEditedInfo({ ...displayInfo, category: 'other' })}
                  >
                    🐾 其他
                  </button>
                </div>
              </div>
              <div className="form-group">
                <label>离世日期</label>
                <input
                  type="date"
                  value={displayInfo.passingDate}
                  onChange={(e) => setEditedInfo({ ...displayInfo, passingDate: e.target.value })}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="edit-actions">
                <button className="cancel-btn" onClick={handleCancel}>
                  取消
                </button>
                <button className="save-btn" onClick={handleSave}>
                  保存
                </button>
              </div>
            </div>
          ) : (
            <div className="info-details">
              <div className="info-item">
                <span className="info-label">离世日期</span>
                <span className="info-value">{formatDate(displayInfo.passingDate)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">纪念天数</span>
                <span className="info-value">{daysSincePassing} 天</span>
              </div>
            </div>
          )}
        </div>

        {/* 纪念数据 */}
        <div className="stats-card">
          <h4 className="stats-title">纪念数据</h4>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">{ritualData.lightingCount}</div>
              <div className="stat-label">累计点灯</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{ritualData.feedingCount}</div>
              <div className="stat-label">累计投喂</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{letters.length}</div>
              <div className="stat-label">信件数量</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{memories.length}</div>
              <div className="stat-label">照片数量</div>
            </div>
          </div>
        </div>

        {/* 操作项 */}
        <div className="actions-card">
          <button className="action-btn" onClick={() => navigate('/album')}>
            <span>📷</span>
            <span>查看影集</span>
          </button>
          <button className="action-btn" onClick={handleClearCache}>
            <span>🗑️</span>
            <span>清空数据</span>
          </button>
          <button className="action-btn">
            <span>ℹ️</span>
            <span>关于我们</span>
          </button>
        </div>
      </div>
    </div>
  );
}

