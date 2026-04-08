import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface CartItem {
  id: string;
  name: string;
  spec: {
    width: number;
    height: number;
    mmSize: string;
  };
  quantity: number;
  price: number;
  total: number;
}

export default function Cart() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = localStorage.getItem('cart');
    if (cart) {
      const items = JSON.parse(cart);
      setCartItems(items);
      calculateTotal(items);
    }
  };

  const calculateTotal = (items: CartItem[]) => {
    const total = items.reduce((sum, item) => sum + item.total, 0);
    setTotalPrice(total);
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity< 1) return;
    
    const updatedItems = cartItems.map(item =>{
      if (item.id === itemId) {
        const newTotal = item.price * newQuantity;
        return { ...item, quantity: newQuantity, total: newTotal };
      }
      return item;
    });
    
    setCartItems(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
    calculateTotal(updatedItems);
  };

  const removeItem = (itemId: string) => {
    const updatedItems = cartItems.filter(item => item.id !== itemId);
    setCartItems(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
    calculateTotal(updatedItems);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigate('/checkout');
  };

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
        }}>{t('navigation.cart')}</h2>{cartItems.length === 0 ? (<div style={{
            textAlign: 'center',
            padding: '80px 0',
            color: '#666666'
          }}><div style={{
              fontSize: '48px',
              marginBottom: '20px'
            }}>🛒</div><p style={{
              fontSize: '18px',
              marginBottom: '20px'
            }}>购物车为空</p><button
            onClick={() => navigate('/make-photo')}
            style={{
              padding: '12px 32px',
              background: '#1890FF',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#096DD9'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#1890FF'}
          >
            {t('editor.generatePreview')}
          </button></div>) : (<><div style={{
            background: '#F5F7FA',
            borderRadius: '8px',
            padding: '20px',
            marginBottom: '20px'
          }}><div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 200px 150px 150px 100px',
              gap: '20px',
              padding: '10px 0',
              borderBottom: '1px solid #E5E6EB',
              fontWeight: '600',
              color: '#1D2129',
              fontSize: '14px'
            }}><div>商品信息</div><div>规格</div><div>单价</div><div>数量</div><div>操作</div></div>{cartItems.map((item) => (<div
              key={item.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 200px 150px 150px 100px',
                gap: '20px',
                padding: '20px 0',
                alignItems: 'center',
                borderBottom: '1px solid #E5E6EB'
              }}
            ><div><div style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#1D2129',
                    marginBottom: '5px'
                  }}>{item.name}</div><div style={{
                    fontSize: '14px',
                    color: '#666666'
                  }}>{item.spec.mmSize}</div></div><div style={{
                fontSize: '14px',
                color: '#666666'
              }}>{item.spec.width}×{item.spec.height} mm</div><div style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#1D2129'
              }}>¥{item.price}.00</div><div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}><button
                onClick={() =>updateQuantity(item.id, item.quantity - 1)}
                style={{
                  width: '30px',
                  height: '30px',
                  border: '1px solid #E5E6EB',
                  background: '#FFFFFF',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  fontSize: '16px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >-</button><span style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  minWidth: '30px',
                  textAlign: 'center'
                }}>{item.quantity}</span><button
                onClick={() =>updateQuantity(item.id, item.quantity + 1)}
                style={{
                  width: '30px',
                  height: '30px',
                  border: '1px solid #E5E6EB',
                  background: '#FFFFFF',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  fontSize: '16px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >+</button></div><button
              onClick={() =>removeItem(item.id)}
              style={{
                color: '#CC0000',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) =>e.currentTarget.style.color = '#990000'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#CC0000'}
            >
              删除</button></div>))}</div><div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: '40px',
            marginTop: '40px'
          }}><div style={{
              textAlign: 'right'
            }}><div style={{
                fontSize: '16px',
                color: '#666666',
                marginBottom: '5px'
              }}>总计</div><div style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#1890FF'
              }}>¥{totalPrice}.00</div></div><button
            onClick={handleCheckout}
            style={{
              padding: '12px 32px',
              background: '#1890FF',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#096DD9'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#1890FF'}
          >
            {t('common.checkout')}
          </button></div></>)}</div></div>);
}