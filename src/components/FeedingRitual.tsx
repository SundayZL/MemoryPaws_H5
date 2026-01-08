import { useState } from 'react';
import { storage } from '../utils/storage';
import './FeedingRitual.css';

const FEEDING_OPTIONS = [
  { id: 'dry', label: '猫粮/狗粮', emoji: '🍖' },
  { id: 'can', label: '罐头', emoji: '🥫' },
  { id: 'freeze', label: '冻干', emoji: '❄️' },
];

export default function FeedingRitual() {
  const ritualData = storage.getData().ritualData;
  const [showMenu, setShowMenu] = useState(false);
  const [isFeeding, setIsFeeding] = useState(false);
  const [selectedFood, setSelectedFood] = useState<string>('');

  const remainingFeeds = 3 - ritualData.feedingCount;
  const canFeed = remainingFeeds > 0;

  const handleBowlClick = () => {
    if (!canFeed) {
      return;
    }
    setShowMenu(true);
  };

  const handleFeed = (foodId: string) => {
    if (!canFeed || isFeeding) {
      return;
    }

    setIsFeeding(true);
    setSelectedFood(foodId);
    setShowMenu(false);

    // 播放音效（模拟）
    // TODO: 添加实际音效

    // 更新数据
    storage.updateRitualData({
      feedingCount: ritualData.feedingCount + 1,
    });

    // 显示反馈动画
    setTimeout(() => {
      setIsFeeding(false);
      setSelectedFood('');
    }, 2000);
  };

  const getFoodEmoji = () => {
    const option = FEEDING_OPTIONS.find(opt => opt.id === selectedFood);
    return option?.emoji || '🍽️';
  };

  return (
    <>
      <div className="feeding-ritual">
        <div 
          className={`food-bowl ${isFeeding ? 'feeding' : ''} ${!canFeed ? 'empty' : ''}`}
          onClick={handleBowlClick}
        >
          <div className="bowl-inner">
            {isFeeding && (
              <div className="food-content">
                <span className="food-emoji">{getFoodEmoji()}</span>
              </div>
            )}
          </div>
          {isFeeding && (
            <div className="emoji-bubbles">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="emoji-bubble" style={{ animationDelay: `${i * 0.1}s` }}>
                  {getFoodEmoji()}
                </span>
              ))}
            </div>
          )}
        </div>
        {canFeed && (
          <div className="feeding-hint">
            今日还可投喂 {remainingFeeds} 次
          </div>
        )}
        {!canFeed && (
          <div className="feeding-hint empty">
            今日已投喂完成
          </div>
        )}
      </div>

      {/* 投喂菜单 */}
      {showMenu && (
        <div className="feeding-menu-overlay" onClick={() => setShowMenu(false)}>
          <div className="feeding-menu" onClick={(e) => e.stopPropagation()}>
            <div className="menu-header">
              <h3>选择食物</h3>
              <button className="close-btn" onClick={() => setShowMenu(false)}>×</button>
            </div>
            <div className="menu-options">
              {FEEDING_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  className="food-option"
                  onClick={() => handleFeed(option.id)}
                >
                  <span className="food-emoji-large">{option.emoji}</span>
                  <span className="food-label">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

