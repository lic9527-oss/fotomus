import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen">
      {/* 首屏Banner */}
      <section style={{
        marginTop: '80px',
        width: '100%',
        height: '600px',
        background: '#F5F7FA',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: '600',
          color: '#1D2129',
          lineHeight: '1.2',
          marginBottom: '20px'
        }}>
          {t('home.banner.title')}
        </h1>
        <p style={{
          fontSize: '20px',
          color: '#666666',
          lineHeight: '1.5',
          marginBottom: '20px',
          maxWidth: '800px'
        }}>
          {t('home.banner.subtitle')}
        </p>
        <Link to="/make-photo" style={{
          width: '200px',
          height: '50px',
          background: '#1890FF',
          color: '#FFFFFF',
          fontSize: '18px',
          fontWeight: '600',
          borderRadius: '4px',
          border: 'none',
          cursor: 'pointer',
          marginTop: '20px',
          transition: 'all 0.3s',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          textDecoration: 'none'
        }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#096DD9'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#1890FF'}
        >
          {t('home.banner.button')}
        </Link>
        <div style={{
          position: 'absolute',
          right: '80px',
          bottom: '80px',
          width: '100px',
          height: '100px',
          border: '1px solid #E8F3FF',
          borderRadius: '4px'
        }}></div>
      </section>

      {/* 核心功能板块 */}
      <section style={{
        width: '100%',
        height: '400px',
        background: '#FFFFFF',
        marginTop: '80px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '40px'
      }}>
        <div style={{
          width: '250px',
          height: '300px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: '15px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            color: '#1890FF',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1D2129'
          }}>
            {t('home.features.title1')}
          </h3>
          <p style={{
            fontSize: '14px',
            color: '#666666',
            lineHeight: '1.5'
          }}>
            {t('home.features.desc1')}
          </p>
        </div>

        <div style={{
          width: '250px',
          height: '300px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: '15px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            color: '#1890FF',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1D2129'
          }}>
            {t('home.features.title2')}
          </h3>
          <p style={{
            fontSize: '14px',
            color: '#666666',
            lineHeight: '1.5'
          }}>
            {t('home.features.desc2')}
          </p>
        </div>

        <div style={{
          width: '250px',
          height: '300px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: '15px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            color: '#1890FF',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1D2129'
          }}>
            {t('home.features.title3')}
          </h3>
          <p style={{
            fontSize: '14px',
            color: '#666666',
            lineHeight: '1.5'
          }}>
            {t('home.features.desc3')}
          </p>
        </div>

        <div style={{
          width: '250px',
          height: '300px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: '15px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            color: '#1890FF',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1D2129'
          }}>
            {t('home.features.title4')}
          </h3>
          <p style={{
            fontSize: '14px',
            color: '#666666',
            lineHeight: '1.5'
          }}>
            {t('home.features.desc4')}
          </p>
        </div>
      </section>

      {/* 使用步骤板块 */}
      <section style={{
        width: '100%',
        height: '300px',
        background: '#F5F7FA',
        marginTop: '80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '40px'
      }}>
        <h2 style={{
          fontSize: '28px',
          fontWeight: '600',
          color: '#1D2129'
        }}>
          {t('home.steps.title')}
        </h2>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '60px',
          width: '100%',
          maxWidth: '1000px'
        }}>
          <div style={{
            width: '150px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '15px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#1890FF',
              color: '#FFFFFF',
              fontSize: '18px',
              fontWeight: '600',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>1</div>
            <p style={{
              fontSize: '16px',
              color: '#1D2129',
              textAlign: 'center'
            }}>
              {t('home.steps.step1')}
            </p>
          </div>
          <div style={{
            width: '60px',
            height: '1px',
            background: '#E5E6EB'
          }}></div>
          <div style={{
            width: '150px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '15px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#1890FF',
              color: '#FFFFFF',
              fontSize: '18px',
              fontWeight: '600',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>2</div>
            <p style={{
              fontSize: '16px',
              color: '#1D2129',
              textAlign: 'center'
            }}>
              {t('home.steps.step2')}
            </p>
          </div>
          <div style={{
            width: '60px',
            height: '1px',
            background: '#E5E6EB'
          }}></div>
          <div style={{
            width: '150px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '15px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#1890FF',
              color: '#FFFFFF',
              fontSize: '18px',
              fontWeight: '600',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>3</div>
            <p style={{
              fontSize: '16px',
              color: '#1D2129',
              textAlign: 'center'
            }}>
              {t('home.steps.step3')}
            </p>
          </div>
          <div style={{
            width: '60px',
            height: '1px',
            background: '#E5E6EB'
          }}></div>
          <div style={{
            width: '150px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '15px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#1890FF',
              color: '#FFFFFF',
              fontSize: '18px',
              fontWeight: '600',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>4</div>
            <p style={{
              fontSize: '16px',
              color: '#1D2129',
              textAlign: 'center'
            }}>
              {t('home.steps.step4')}
            </p>
          </div>
        </div>
      </section>

      {/* 价格说明板块 */}
      <section style={{
        width: '100%',
        height: '350px',
        background: '#F5F7FA',
        marginTop: '80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px'
      }}>
        <h2 style={{
          fontSize: '28px',
          fontWeight: '600',
          color: '#1D2129'
        }}>
          {t('home.pricing.title')}
        </h2>
        <p style={{
          fontSize: '16px',
          color: '#1D2129',
          textAlign: 'center',
          lineHeight: '1.5',
          maxWidth: '600px'
        }}>
          {t('home.pricing.rule')}
        </p>
        <div style={{
          width: '600px',
          background: '#FFFFFF',
          padding: '20px',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#666666',
          textAlign: 'center',
          lineHeight: '1.5'
        }}>
          {t('home.pricing.example')}
        </div>
        <p style={{
          fontSize: '16px',
          color: '#1D2129'
        }}>
          {t('home.pricing.delivery')}
        </p>
      </section>

      {/* 购物车 & 结算入口 */}
      <section style={{
        width: '100%',
        height: '200px',
        background: '#FFFFFF',
        marginTop: '60px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '80px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '18px',
          color: '#1D2129',
          cursor: 'pointer'
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#1890FF' }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span>{t('common.selectedItems')}</span>
        </div>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px'
        }}>
          <button style={{
          width: '180px',
          height: '50px',
          background: '#1890FF',
          color: '#FFFFFF',
          fontSize: '16px',
          fontWeight: '600',
          borderRadius: '4px',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#096DD9'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#1890FF'}
        >
            {t('common.checkout')}
          </button>
          <p style={{
            fontSize: '14px',
            color: '#666666'
          }}>
            {t('common.paymentMethods')}
          </p>
        </div>
      </section>

      {/* 会员中心入口 */}
      <section style={{
        width: '100%',
        height: '300px',
        background: '#F5F7FA',
        marginTop: '80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '30px'
      }}>
        <h2 style={{
          fontSize: '28px',
          fontWeight: '600',
          color: '#1D2129'
        }}>
          {t('home.member.title')}
        </h2>
        <p style={{
          fontSize: '16px',
          color: '#666666',
          textAlign: 'center',
          lineHeight: '1.5',
          maxWidth: '600px'
        }}>
          {t('home.member.features')}
        </p>
        <button style={{
          width: '200px',
          height: '50px',
          background: '#FFFFFF',
          color: '#1890FF',
          border: '1px solid #1890FF',
          fontSize: '16px',
          fontWeight: '600',
          borderRadius: '4px',
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#E6F7FF'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#FFFFFF'}
        >
          {t('home.member.button')}
        </button>
      </section>

      {/* 页脚 */}
      <footer style={{
        width: '100%',
        height: '200px',
        background: '#1D2129',
        color: '#FFFFFF',
        marginTop: '80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 80px',
        gap: '20px'
      }}>
        <div style={{
          height: '120px',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          gap: '80px'
        }}>
          <div style={{
            width: '300px',
            fontSize: '14px',
            lineHeight: '1.8',
            textAlign: 'center'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '10px' }}>
              {t('home.footer.about')}
            </div>
            <div style={{ cursor: 'pointer', color: '#FFFFFF', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#999999'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#FFFFFF'}
            >
              {t('home.footer.aboutUs')}
            </div>
            <div style={{ cursor: 'pointer', color: '#FFFFFF', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#999999'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#FFFFFF'}
            >
              {t('home.footer.contactUs')}
            </div>
          </div>
          <div style={{
            width: '300px',
            fontSize: '14px',
            lineHeight: '1.8',
            textAlign: 'center'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '10px' }}>
              {t('home.footer.help')}
            </div>
            <div style={{ cursor: 'pointer', color: '#FFFFFF', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#999999'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#FFFFFF'}
            >
              {t('home.footer.faq')}
            </div>
            <div style={{ cursor: 'pointer', color: '#FFFFFF', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#999999'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#FFFFFF'}
            >
              {t('home.footer.afterSales')}
            </div>
          </div>
          <div style={{
            width: '300px',
            fontSize: '14px',
            lineHeight: '1.8',
            textAlign: 'center'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '10px' }}>
              {t('home.footer.payment')}
            </div>
            <div style={{ cursor: 'pointer', color: '#FFFFFF', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#999999'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#FFFFFF'}
            >
              {t('home.footer.paymentMethods')}
            </div>
            <div style={{ cursor: 'pointer', color: '#FFFFFF', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#999999'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#FFFFFF'}
            >
              {t('home.footer.delivery')}
            </div>
          </div>
        </div>
        <div style={{
          height: '80px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px'
        }}>
          <p style={{
            fontSize: '12px',
            color: '#999999'
          }}>
            {t('common.copyright')}
          </p>
          <div style={{
            display: 'flex',
            gap: '10px'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#999999' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#999999' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#999999' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#999999' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
      </footer>
    </div>
  )
}