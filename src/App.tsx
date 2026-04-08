import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Home from './pages/Home';
import Editor from './pages/Editor';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import FAQ from './pages/FAQ';
import About from './pages/About';
import { useState } from 'react';

function App() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [cartCount] = useState(0);
  const [isLoggedIn] = useState(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const handleCartClick = () => {
    navigate('/cart');
  };

  const handleMemberClick = () => {
    if (isLoggedIn) {
      navigate('/member');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen">
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 999,
        width: '100%',
        height: '80px',
        background: '#FFFFFF',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 80px',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          <Link to="/home" style={{
            fontSize: '24px',
            fontWeight: '600',
            color: '#1D2129',
            cursor: 'pointer',
            textDecoration: 'none'
          }}>
            Fotomus
          </Link>
          <div style={{ display: 'flex', gap: '40px' }}>
            <Link to="/home" style={{
              fontSize: '16px',
              color: '#1D2129',
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'color 0.3s'
            }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#1D2129'}
            >
              {t('navigation.home')}
            </Link>
            <Link to="/make-photo" style={{
              fontSize: '16px',
              color: '#1D2129',
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'color 0.3s'
            }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#1D2129'}
            >
              {t('navigation.makePhoto')}
            </Link>
            <Link to="/pricing" style={{
              fontSize: '16px',
              color: '#1D2129',
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'color 0.3s'
            }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#1D2129'}
            >
              {t('navigation.pricing')}
            </Link>
            <Link to="/faq" style={{
              fontSize: '16px',
              color: '#1D2129',
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'color 0.3s'
            }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#1D2129'}
            >
              {t('navigation.faq')}
            </Link>
            <Link to="/about" style={{
              fontSize: '16px',
              color: '#1D2129',
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'color 0.3s'
            }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#1D2129'}
            >
              {t('navigation.about')}
            </Link>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
            onClick={() => changeLanguage('zh-TW')}
            style={{
              fontSize: '14px',
              color: i18n.language === 'zh-TW' ? '#1890FF' : '#1D2129',
              fontWeight: i18n.language === 'zh-TW' ? '600' : '400',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
            onMouseLeave={(e) => e.currentTarget.style.color = i18n.language === 'zh-TW' ? '#1890FF' : '#1D2129'}
          >
              繁
            </button>
            <button
              onClick={() => changeLanguage('zh-CN')}
              style={{
                fontSize: '14px',
                color: i18n.language === 'zh-CN' ? '#1890FF' : '#1D2129',
                fontWeight: i18n.language === 'zh-CN' ? '600' : '400',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = i18n.language === 'zh-CN' ? '#1890FF' : '#1D2129'}
            >
              简
            </button>
            <button
              onClick={() => changeLanguage('en')}
              style={{
                fontSize: '14px',
                color: i18n.language === 'en' ? '#1890FF' : '#1D2129',
                fontWeight: i18n.language === 'en' ? '600' : '400',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = i18n.language === 'en' ? '#1890FF' : '#1D2129'}
            >
              EN
            </button>
          </div>
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={handleCartClick}>
            <span style={{
              fontSize: '14px',
              color: '#1D2129',
              transition: 'color 0.3s'
            }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#1D2129'}
            >
              {t('navigation.cart')}
            </span>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: '#1890FF',
                color: '#FFFFFF',
                fontSize: '12px',
                textAlign: 'center',
                lineHeight: '20px'
              }}>
                {cartCount}
              </span>
            )}
          </div>
          <button
            onClick={handleMemberClick}
            style={{
              fontSize: '14px',
              color: '#1D2129',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#1D2129'}
          >
            {isLoggedIn ? t('navigation.member') : t('navigation.login')}
          </button>
        </div>
      </nav>
      <main style={{ marginTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/make-photo" element={<Editor />} />
          <Route path="/pricing" element={<Home />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Profile />} />
          <Route path="/member" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;