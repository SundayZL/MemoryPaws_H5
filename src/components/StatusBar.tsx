import { getDaysSincePassing } from '../utils/date';
import { PetInfo } from '../types';
import './StatusBar.css';

interface StatusBarProps {
  petInfo: PetInfo;
}

export default function StatusBar({ petInfo }: StatusBarProps) {
  const days = getDaysSincePassing(petInfo.passingDate);
  const categoryText = petInfo.category === 'dog' ? '汪星' : petInfo.category === 'cat' ? '喵星' : '云端';

  return (
    <div className="status-bar">
      <div className="status-content">
        {petInfo.nickname} 回到{categoryText}的第 {days} 天
      </div>
    </div>
  );
}

