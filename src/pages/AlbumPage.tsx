import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../utils/storage';
import { Memory } from '../types';
import { formatDate } from '../utils/date';
import './AlbumPage.css';

export default function AlbumPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [memories, setMemories] = useState<Memory[]>(storage.getMemories());
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleAddPhoto = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const imageData = event.target?.result as string;
      
      const newMemory: Memory = {
        id: Date.now().toString(),
        image: imageData,
        date: new Date().toISOString().split('T')[0],
        createdAt: Date.now(),
      };

      storage.addMemory(newMemory);
      setMemories([...memories, newMemory]);
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
    
    // 重置 input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePhotoClick = (memory: Memory) => {
    setSelectedMemory(memory);
  };

  const handleDelete = (memoryId: string) => {
    if (confirm('确定要雪藏这张回忆吗？')) {
      storage.deleteMemory(memoryId);
      setMemories(memories.filter(m => m.id !== memoryId));
      setSelectedMemory(null);
    }
  };

  return (
    <div className="album-page">
      <div className="album-header">
        <button className="back-button" onClick={() => navigate('/memorial')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h2 className="album-title">回忆胶囊</h2>
        <button className="add-button" onClick={handleAddPhoto} disabled={isUploading}>
          {isUploading ? '上传中...' : '+'}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      <div className="album-content">
        {memories.length === 0 ? (
          <div className="empty-album">
            <div className="empty-icon">📷</div>
            <p className="empty-text">这里还没有回忆，上传一张吧</p>
            <button className="empty-button" onClick={handleAddPhoto}>
              上传照片
            </button>
          </div>
        ) : (
          <div className="photo-wall">
            {memories.map((memory) => (
              <div
                key={memory.id}
                className="polaroid-photo"
                onClick={() => handlePhotoClick(memory)}
              >
                <div className="photo-image">
                  <img src={memory.image} alt="回忆" />
                </div>
                <div className="photo-date">{formatDate(memory.date)}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 照片查看模态框 */}
      {selectedMemory && (
        <div className="photo-modal" onClick={() => setSelectedMemory(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedMemory(null)}>
              ×
            </button>
            <img src={selectedMemory.image} alt="回忆" />
            <div className="modal-footer">
              <div className="modal-date">{formatDate(selectedMemory.date)}</div>
              <button
                className="delete-button"
                onClick={() => handleDelete(selectedMemory.id)}
              >
                雪藏回忆
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

