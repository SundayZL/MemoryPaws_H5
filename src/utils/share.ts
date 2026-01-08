import html2canvas from 'html2canvas';
import { PetInfo } from '../types';
import { getDaysSincePassing } from './date';

/**
 * 生成分享海报
 */
export async function generateSharePoster(petInfo: PetInfo): Promise<string> {
  // 创建一个临时容器用于生成海报
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = '-9999px';
  container.style.width = '375px';
  container.style.height = '667px';
  container.style.background = 'linear-gradient(135deg, #FFF8F0 0%, #FFE8D6 50%, #FFD4B3 100%)';
  container.style.padding = '40px';
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.alignItems = 'center';
  container.style.justifyContent = 'center';
  container.style.gap = '24px';
  container.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
  
  // 添加背景装饰
  const windowFrame = document.createElement('div');
  windowFrame.style.position = 'absolute';
  windowFrame.style.top = '10%';
  windowFrame.style.left = '50%';
  windowFrame.style.transform = 'translateX(-50%)';
  windowFrame.style.width = '80%';
  windowFrame.style.height = '50%';
  windowFrame.style.border = '6px solid rgba(139, 90, 43, 0.3)';
  windowFrame.style.borderRadius = '8px';
  windowFrame.style.background = 'rgba(135, 206, 250, 0.2)';
  container.appendChild(windowFrame);

  // 宠物头像
  const avatar = document.createElement('div');
  avatar.style.width = '150px';
  avatar.style.height = '150px';
  avatar.style.borderRadius = '50%';
  avatar.style.overflow = 'hidden';
  avatar.style.border = '6px solid white';
  avatar.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
  const avatarImg = document.createElement('img');
  avatarImg.src = petInfo.avatar;
  avatarImg.style.width = '100%';
  avatarImg.style.height = '100%';
  avatarImg.style.objectFit = 'cover';
  avatar.appendChild(avatarImg);
  container.appendChild(avatar);

  // 宠物昵称
  const name = document.createElement('div');
  name.style.fontSize = '28px';
  name.style.fontWeight = '500';
  name.style.color = '#4A4A4A';
  name.style.marginTop = '16px';
  name.textContent = petInfo.nickname;
  container.appendChild(name);

  // 纪念天数
  const days = getDaysSincePassing(petInfo.passingDate);
  const categoryText = petInfo.category === 'dog' ? '汪星' : petInfo.category === 'cat' ? '喵星' : '云端';
  const daysText = document.createElement('div');
  daysText.style.fontSize = '18px';
  daysText.style.color = '#8A8A8A';
  daysText.style.marginTop = '8px';
  daysText.textContent = `回到${categoryText}的第 ${days} 天`;
  container.appendChild(daysText);

  // 主文案
  const mainText = document.createElement('div');
  mainText.style.fontSize = '20px';
  mainText.style.color = '#4A4A4A';
  mainText.style.marginTop = '32px';
  mainText.style.textAlign = 'center';
  mainText.style.lineHeight = '1.6';
  mainText.innerHTML = `
    <div>我是${petInfo.nickname}</div>
    <div style="margin-top: 12px;">我在云端的新家</div>
    <div style="margin-top: 12px;">想我了就来看看我</div>
  `;
  container.appendChild(mainText);

  // 二维码占位（实际应用中需要生成真实二维码）
  const qrCode = document.createElement('div');
  qrCode.style.width = '120px';
  qrCode.style.height = '120px';
  qrCode.style.marginTop = '32px';
  qrCode.style.background = 'white';
  qrCode.style.border = '2px solid #E0E0E0';
  qrCode.style.borderRadius = '8px';
  qrCode.style.display = 'flex';
  qrCode.style.alignItems = 'center';
  qrCode.style.justifyContent = 'center';
  qrCode.style.fontSize = '12px';
  qrCode.style.color = '#8A8A8A';
  qrCode.textContent = '扫码访问';
  container.appendChild(qrCode);

  // 底部文案
  const footer = document.createElement('div');
  footer.style.fontSize = '14px';
  footer.style.color = '#8A8A8A';
  footer.style.marginTop = '16px';
  footer.textContent = '忆爪 - MemoryPaws';
  container.appendChild(footer);

  document.body.appendChild(container);

  try {
    // 使用 html2canvas 生成图片
    const canvas = await html2canvas(container, {
      width: 375,
      height: 667,
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    });

    const dataUrl = canvas.toDataURL('image/png');
    document.body.removeChild(container);
    
    return dataUrl;
  } catch (error) {
    document.body.removeChild(container);
    throw error;
  }
}

/**
 * 保存图片到相册
 */
export function saveImageToAlbum(dataUrl: string, filename: string = 'memorypaws-poster.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

/**
 * 分享图片（移动端）
 */
export async function shareImage(dataUrl: string, petInfo: PetInfo) {
  // 将 base64 转换为 blob
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  const file = new File([blob], 'memorypaws-poster.png', { type: 'image/png' });

  // 检查是否支持 Web Share API
  if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: `${petInfo.nickname} 的云端纪念空间`,
        text: `我是${petInfo.nickname}，我在云端的新家。想我了就来看看我。`,
        files: [file],
      });
      return true;
    } catch (error) {
      // 用户取消分享或其他错误
      console.error('分享失败:', error);
      return false;
    }
  }

  // 不支持 Web Share API，使用下载
  saveImageToAlbum(dataUrl);
  return false;
}

