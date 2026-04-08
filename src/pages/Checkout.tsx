import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('wechat');

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = localStorage.getItem('cart');
    if (cart) {
      const items = JSON.parse(cart);
      setCartItems(items);
      calculateTotal(items);
    } else {
      navigate('/cart');
    }
  };

  const calculateTotal = (items: any[]) => {
    const total = items.reduce((sum, item) => sum + item.total, 0);
    setTotalPrice(total);
  };

  const handlePayment = () => {
    const order = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: cartItems,
      total: totalPrice,
      paymentMethod,
      status: 'pending'
    };
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    localStorage.removeItem('cart');
    navigate('/member');
  };

  if (cartItems.length === 0) {
    return (<div style={{
        width: '100%',
        minHeight: 'calc(100vh - 80px)',
        background: '#FFFFFF',
        marginTop: '80px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#666666'
      }}><div style={{ textAlign: 'center' }}><div style={{ fontSize: '48px', marginBottom: '20px' }}>🛒</div><p style={{ fontSize: '18px', marginBottom: '20px' }}>购物车为空</p><button
            onClick={() =>navigate('/cart')}
            style={{
              padding: '12px 32px',
              background: '#165DFF',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#1450E0'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#165DFF'}
          >
            返回购物车</button></div></div>);
  }

  return (<div style={{
      width: '100%',
      minHeight: 'calc(100vh - 80px)',
      background: '#FFFFFF',
      marginTop: '80px',
      padding: '40px 80px'
    }}><div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}><h2 style={{
          fontSize: '28px',
          fontWeight: '600',
          color: '#1D2129',
          marginBottom: '40px',
          textAlign: 'center'
        }}>{t('checkout.orderSummary')}</h2><div style={{
          display: 'flex',
          gap: '40px',
          flexWrap: 'wrap'
        }}><div style={{
            flex: '1',
            minWidth: '300px'
          }}><div style={{
              background: '#F5F7FA',
              borderRadius: '8px',
              padding: '20px'
            }}><h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1D2129',
                marginBottom: '20px'
              }}>订单商品</h3>{cartItems.map((item) => (<div
                key={item.id}
                style={{
                  padding: '15px 0',
                  borderBottom: '1px solid #E5E6EB'
                }}
              ><div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '5px'
                }}><span style={{
                    fontSize: '16px',
                    color: '#1D2129',
                    fontWeight: '600'
                  }}>{item.name}</span><span style={{
                    fontSize: '16px',
                    color: '#1890FF',
                    fontWeight: '600'
                  }}>¥{item.total}.00</span></div><div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '14px',
                  color: '#666666'
                }}><span>{item.spec.mmSize}</span><span>×{item.quantity} 张</span></div></div>))}</div><div style={{
              background: '#F5F7FA',
              borderRadius: '8px',
              padding: '20px',
              marginTop: '20px'
            }}><h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1D2129',
                marginBottom: '20px'
              }}>{t('checkout.paymentMethods')}</h3><div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}><label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  border: '1px solid #E5E6EB',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) =>e.currentTarget.style.background = '#F8F8F8'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              ><input
                  type="radio"
                  name="payment"
                  value="wechat"
                  checked={paymentMethod === 'wechat'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ width: '16px', height: '16px', accentColor: '#1890FF' }}
                /><span>{t('checkout.wechat')}</span></label><label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  border: '1px solid #E5E6EB',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) =>e.currentTarget.style.background = '#F8F8F8'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              ><input
                  type="radio"
                  name="payment"
                  value="alipay"
                  checked={paymentMethod === 'alipay'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ width: '16px', height: '16px', accentColor: '#1890FF' }}
                /><span>{t('checkout.alipay')}</span></label><label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  border: '1px solid #E5E6EB',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) =>e.currentTarget.style.background = '#F8F8F8'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              ><input
                  type="radio"
                  name="payment"
                  value="visa"
                  checked={paymentMethod === 'visa'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ width: '16px', height: '16px', accentColor: '#1890FF' }}
                /><span>{t('checkout.visa')}</span></label><label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  border: '1px solid #E5E6EB',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) =>e.currentTarget.style.background = '#F8F8F8'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              ><input
                  type="radio"
                  name="payment"
                  value="mastercard"
                  checked={paymentMethod === 'mastercard'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ width: '16px', height: '16px', accentColor: '#1890FF' }}
                /><span>{t('checkout.mastercard')}</span></label></div></div></div><div style={{
            width: '320px'
          }}><div style={{
              background: '#F5F7FA',
              borderRadius: '8px',
              padding: '20px'
            }}><h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1D2129',
                marginBottom: '20px'
              }}>订单摘要</h3><div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '15px'
              }}>{cartItems.map((item) => (<div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '14px',
                    color: '#666666'
                  }}
                ><span>{item.name} × {item.quantity}</span><span>¥{item.total}.00</span></div>))}<div style={{
                  borderTop: '1px solid #E5E6EB',
                  paddingTop: '15px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}><span style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#1D2129'
                  }}>总计</span><span style={{
                    fontSize: '24px',
                    fontWeight: '600',
                    color: '#1890FF'
                  }}>¥{totalPrice}.00</span></div><div style={{
                  marginTop: '20px',
                  fontSize: '14px',
                  color: '#666666',
                  lineHeight: '1.5'
                }}><p>{t('checkout.freeShipping')}</p><p>三天内送达</p></div><button
                onClick={handlePayment}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#1890FF',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background 0.3s',
                  marginTop: '20px'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#096DD9'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#1890FF'}
              >
                {t('common.pay')}</button></div></div></div></div></div></div>);
}