import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SetupPage from './pages/SetupPage';
import MemorialSpace from './pages/MemorialSpace';
import AlbumPage from './pages/AlbumPage';
import ProfilePage from './pages/ProfilePage';
import { storage } from './utils/storage';

function App() {
  useEffect(() => {
    // 检查并重置投喂次数
    storage.checkFeedingReset();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/setup" element={<SetupPage />} />
        <Route 
          path="/memorial" 
          element={
            <ProtectedRoute>
              <MemorialSpace />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/album" 
          element={
            <ProtectedRoute>
              <AlbumPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

// 保护路由：如果没有宠物信息，重定向到设置页
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const petInfo = storage.getPetInfo();
  
  if (!petInfo) {
    return <Navigate to="/setup" replace />;
  }
  
  return <>{children}</>;
}

export default App;

