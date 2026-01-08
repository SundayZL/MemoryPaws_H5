import { useState } from 'react';
import { storage } from '../utils/storage';
import './MailboxRitual.css';

export default function MailboxRitual() {
  const [showLetter, setShowLetter] = useState(false);
  const [content, setContent] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleMailboxClick = () => {
    setShowLetter(true);
  };

  const handleSend = async () => {
    if (!content.trim() || isSending) {
      return;
    }

    setIsSending(true);

    // 保存信件
    const letter = {
      id: Date.now().toString(),
      content: content.trim(),
      createdAt: Date.now(),
    };

    storage.addLetter(letter);

    // 播放发送动画
    await new Promise(resolve => setTimeout(resolve, 1500));

    // 重置状态
    setContent('');
    setShowLetter(false);
    setIsSending(false);

    // 显示 Toast
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 16px 32px;
      border-radius: 8px;
      z-index: 10000;
      font-size: 16px;
      animation: fadeIn 0.3s ease-out;
    `;
    toast.textContent = '它收到了';
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease-out';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 2000);
  };

  const handleClose = () => {
    if (!isSending) {
      setShowLetter(false);
      setContent('');
    }
  };

  return (
    <>
      <div className="mailbox-ritual">
        <div className="mailbox" onClick={handleMailboxClick}>
          <div className="mailbox-body">
            <div className="mailbox-door"></div>
            <div className="mailbox-flag"></div>
          </div>
        </div>
      </div>

      {/* 信件编辑 */}
      {showLetter && (
        <div className="letter-overlay" onClick={handleClose}>
          <div className="letter-container" onClick={(e) => e.stopPropagation()}>
            <div className={`letter-paper ${isSending ? 'sending' : ''}`}>
              {isSending ? (
                <div className="letter-sending">
                  <div className="paper-plane">✈️</div>
                  <div className="sending-text">正在寄出...</div>
                </div>
              ) : (
                <>
                  <div className="letter-header">
                    <h3>写给宝贝的话</h3>
                  </div>
                  <textarea
                    className="letter-content"
                    placeholder="想说什么就写下来吧..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    maxLength={500}
                    autoFocus
                  />
                  <div className="letter-footer">
                    <span className="letter-count">{content.length}/500</span>
                    <button
                      className="send-button"
                      onClick={handleSend}
                      disabled={!content.trim()}
                    >
                      寄出
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

