import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface Order {
  id: string;
  date: string;
  items: any[];
  total: number;
  paymentMethod: string;
  status: string;
}

interface User {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export default function Profile() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<User>({
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    address: '北京市朝阳区某某街道123号'
  });

  useEffect(() => {
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders).reverse());
    }
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusText = (status: string) => {
    const statusMap: { [key: string]: string } = {
      pending: t('profile.status.pending'),
      paid: t('profile.status.paid'),
      processing: t('profile.status.processing'),
      shipped: t('profile.status.shipped'),
      completed: t('profile.status.completed'),
      cancelled: t('profile.status.cancelled')
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colorMap: { [key: string]: string } = {
      pending: '#FF9800',
      paid: '#2196F3',
      processing: '#9C27B0',
      shipped: '#4CAF50',
      completed: '#9E9E9E',
      cancelled: '#F44336'
    };
    return colorMap[status] || '#9E9E9E';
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
        }}>{t('navigation.member')}</h2><div style={{
          borderBottom: '1px solid #E5E6EB',
          marginBottom: '40px'
        }}><div style={{
            display: 'flex',
            gap: '40px',
            paddingBottom: '10px'
          }}><button
              onClick={() => setActiveTab('orders')}
              style={{
                padding: '10px 0',
                background: 'none',
                border: 'none',
                fontSize: '16px',
                color: activeTab === 'orders' ? '#1890FF' : '#1D2129',
                fontWeight: activeTab === 'orders' ? '600' : '400',
                cursor: 'pointer',
                transition: 'color 0.3s',
                borderBottom: activeTab === 'orders' ? '2px solid #1890FF' : 'none'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = activeTab === 'orders' ? '#1890FF' : '#1D2129'}
            >{t('profile.orders')}</button><button
              onClick={() => setActiveTab('personalInfo')}
              style={{
                padding: '10px 0',
                background: 'none',
                border: 'none',
                fontSize: '16px',
                color: activeTab === 'personalInfo' ? '#1890FF' : '#1D2129',
                fontWeight: activeTab === 'personalInfo' ? '600' : '400',
                cursor: 'pointer',
                transition: 'color 0.3s',
                borderBottom: activeTab === 'personalInfo' ? '2px solid #1890FF' : 'none'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = activeTab === 'personalInfo' ? '#1890FF' : '#1D2129'}
            >{t('profile.personalInfo')}</button><button
              onClick={() => setActiveTab('settings')}
              style={{
                padding: '10px 0',
                background: 'none',
                border: 'none',
                fontSize: '16px',
                color: activeTab === 'settings' ? '#1890FF' : '#1D2129',
                fontWeight: activeTab === 'settings' ? '600' : '400',
                cursor: 'pointer',
                transition: 'color 0.3s',
                borderBottom: activeTab === 'settings' ? '2px solid #1890FF' : 'none'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1890FF'}
              onMouseLeave={(e) => e.currentTarget.style.color = activeTab === 'settings' ? '#1890FF' : '#1D2129'}
            >{t('profile.settings')}</button></div></div>{activeTab === 'orders' && (<div><h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#1D2129',
              marginBottom: '30px'
            }}>{t('profile.orderHistory')}</h3>{orders.length === 0 ? (<div style={{
                textAlign: 'center',
                padding: '80px 0',
                color: '#666666'
              }}><div style={{
                  fontSize: '48px',
                  marginBottom: '20px'
                }}>📋</div><p style={{
                  fontSize: '18px',
                  marginBottom: '20px'
                }}>暂无订单</p><button
                onClick={() =>navigate('/make-photo')}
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
              >{t('editor.generatePreview')}</button></div>) : (<div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>{orders.map((order) => (<div
                  key={order.id}
                  style={{
                    background: '#F5F7FA',
                    borderRadius: '8px',
                    padding: '20px'
                  }}
                ><div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px',
                    paddingBottom: '15px',
                    borderBottom: '1px solid #E5E6EB'
                  }}><div><div style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#1D2129',
                        marginBottom: '5px'
                      }}>订单 #{order.id}</div><div style={{
                        fontSize: '14px',
                        color: '#666666'
                      }}>{formatDate(order.date)}</div></div><div style={{
                    padding: '5px 12px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#FFFFFF',
                    background: getStatusColor(order.status)
                  }}>{getStatusText(order.status)}</div></div>{order.items.map((item, index) => (<div
                    key={index}
                    style={{
                      padding: '15px 0',
                      borderBottom: index < order.items.length - 1 ? '1px solid #E5E6EB' : 'none'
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
                    }}><span>{item.spec.mmSize}</span><span>×{item.quantity} 张</span></div></div>))}<div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '20px',
                    paddingTop: '15px',
                    borderTop: '1px solid #E5E6EB'
                  }}><div><div style={{
                        fontSize: '14px',
                        color: '#666666',
                        marginBottom: '5px'
                      }}>支付方式</div><div style={{
                        fontSize: '16px',
                        color: '#1D2129',
                        fontWeight: '600'
                      }}>{t(`checkout.${order.paymentMethod}`)}</div></div><div><div style={{
                        fontSize: '14px',
                        color: '#666666',
                        textAlign: 'right',
                        marginBottom: '5px'
                      }}>总计</div><div style={{
                        fontSize: '20px',
                        color: '#1890FF',
                        fontWeight: '600'
                      }}>¥{order.total}.00</div></div></div>{order.status === 'shipped' && (<div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginTop: '15px'
                  }}><button
                    style={{
                      padding: '8px 16px',
                      background: '#1890FF',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'background 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#096DD9'}
                    onMouseLeave={(e) => e.currentTarget.style.background = '#1890FF'}
                  >查询物流</button></div>)}</div>))}</div>)}</div>)}

        {activeTab === 'personalInfo' && (<div><h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#1D2129',
              marginBottom: '30px'
            }}>{t('profile.personalInfo')}</h3><div style={{
              background: '#F5F7FA',
              borderRadius: '8px',
              padding: '30px'
            }}><div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '20px',
                marginBottom: '20px'
              }}><div><div style={{
                    fontSize: '14px',
                    color: '#666666',
                    marginBottom: '8px'
                  }}>姓名</div><input
                  type="text"
                  value={user.name}
                  onChange={(e) =>setUser({ ...user, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 15px',
                    border: '1px solid #E5E6EB',
                    borderRadius: '4px',
                    fontSize: '16px',
                    color: '#1D2129'
                  }}
                /></div><div><div style={{
                    fontSize: '14px',
                    color: '#666666',
                    marginBottom: '8px'
                  }}>邮箱</div><input
                  type="email"
                  value={user.email}
                  onChange={(e) =>setUser({ ...user, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 15px',
                    border: '1px solid #E5E6EB',
                    borderRadius: '4px',
                    fontSize: '16px',
                    color: '#1D2129'
                  }}
                /></div></div><div style={{ marginBottom: '20px' }}><div style={{
                  fontSize: '14px',
                  color: '#666666',
                  marginBottom: '8px'
                }}>手机号</div><input
                type="tel"
                value={user.phone}
                onChange={(e) =>setUser({ ...user, phone: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 15px',
                  border: '1px solid #E5E6EB',
                  borderRadius: '4px',
                  fontSize: '16px',
                  color: '#1D2129'
                }}
              /></div><div style={{ marginBottom: '30px' }}><div style={{
                  fontSize: '14px',
                  color: '#666666',
                  marginBottom: '8px'
                }}>收货地址</div><textarea
                value={user.address}
                onChange={(e) =>setUser({ ...user, address: e.target.value })}
                rows={3}
                style={{
                  width: '100%',
                  padding: '10px 15px',
                  border: '1px solid #E5E6EB',
                  borderRadius: '4px',
                  fontSize: '16px',
                  color: '#1D2129',
                  resize: 'vertical'
                }}
              /></div><button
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
            >保存信息</button></div></div>)}

        {activeTab === 'settings' && (<div><h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#1D2129',
              marginBottom: '30px'
            }}>{t('profile.settings')}</h3><div style={{
              background: '#F5F7FA',
              borderRadius: '8px',
              padding: '30px'
            }}><div style={{ marginBottom: '30px' }}><div style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1D2129',
                  marginBottom: '15px'
                }}>语言设置</div><select
                style={{
                  width: '100%',
                  padding: '10px 15px',
                  border: '1px solid #E5E6EB',
                  borderRadius: '4px',
                  fontSize: '16px',
                  color: '#1D2129',
                  backgroundColor: '#FFFFFF'
                }}
              ><option value="zh-CN">简体中文</option><option value="zh-TW">繁體中文</option><option value="en">English</option></select></div><div style={{ marginBottom: '30px' }}><div style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1D2129',
                  marginBottom: '15px'
                }}>通知设置</div><div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}><label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer'
                  }}><input
                    type="checkbox"
                    defaultChecked
                    style={{ width: '16px', height: '16px', accentColor: '#1890FF' }}
                  /><span style={{ fontSize: '16px', color: '#1D2129' }}>订单状态通知</span></label><label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer'
                  }}><input
                    type="checkbox"
                    defaultChecked
                    style={{ width: '16px', height: '16px', accentColor: '#1890FF' }}
                  /><span style={{ fontSize: '16px', color: '#1D2129' }}>物流信息通知</span></label><label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer'
                  }}><input
                    type="checkbox"
                    style={{ width: '16px', height: '16px', accentColor: '#1890FF' }}
                  /><span style={{ fontSize: '16px', color: '#1D2129' }}>促销活动通知</span></label></div></div><button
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
            >保存设置</button></div></div>)}</div></div>);
}