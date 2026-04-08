import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  'zh-CN': {
    translation: {
      common: {
        home: '首页',
        makePhoto: '制作证件照',
        pricing: '价格说明',
        faq: '常见问题',
        about: '关于我们',
        login: '登录',
        member: '会员中心',
        cart: '购物车',
        checkout: '去结算',
        language: '语言',
        save: '保存',
        cancel: '取消',
        submit: '提交',
        download: '下载',
        print: '打印',
        pay: '支付',
        free: '免费',
        paid: '付费',
        selectedItems: '已选商品',
        enterMemberCenter: '进入会员中心',
        copyright: '版权所有 © 2026 Fotomus 保留一切权利',
        paymentMethods: '支持微信、支付宝、Visa、Master支付'
      },
      navigation: {
        home: '首页',
        makePhoto: '制作证件照',
        pricing: '价格说明',
        faq: '常见问题',
        about: '关于我们',
        login: '登录',
        member: '会员中心',
        cart: '购物车'
      },
      home: {
        banner: {
          title: '在线自助证件照 · 在家一键生成',
          subtitle: '香港护照｜签证｜一寸二寸标准照 · 免费下载电子版 · 顺丰包邮配送',
          button: '立即制作'
        },
        features: {
          title1: '多国标准尺寸库',
          desc1: '香港护照、美日台签证、1/2寸全覆盖',
          title2: '自由裁剪对位',
          desc2: '鼠标滚轮/手机缩放，黄金比例虚线框',
          title3: '免费电子版下载',
          desc3: '无水印高清保存，随时使用',
          title4: '在线冲印+顺丰速递',
          desc4: '3日内送货上门，全港包邮'
        },
        steps: {
          title: '使用步骤',
          step1: '上传照片',
          step2: '选择尺寸',
          step3: '调整裁剪位置',
          step4: '下载或订购'
        },
        pricing: {
          title: '价格说明',
          rule: '单张冲印：39元/张；由第2张开始，每增加1张总价减8元，无上限',
          example: '1张 → 39元 | 2张 → 70元 | 3张 → 93元 | 4张 → 108元 | 5张 → 115元 … 依此类推',
          delivery: '配送：顺丰包邮，3天内送达'
        },
        member: {
          title: '会员中心',
          features: '查询订单、物流跟踪、管理证件照历史、地址管理',
          button: '进入会员中心'
        },
        footer: {
          about: '关于我们',
          aboutUs: '品牌介绍',
          contactUs: '联系我们',
          help: '帮助中心',
          faq: '常见问题',
          afterSales: '售后客服',
          payment: '支付与配送',
          paymentMethods: '支付方式',
          delivery: '配送说明'
        }
      },
      editor: {
        selectSize: '选择证件照规格',
        specs: {
          oneInch: '一寸证件照',
          twoInch: '两寸证件照',
          hongKongPassport: '香港特区护照',
          idp: '国际驾驶许可证',
          studentId: '学生证',
          hongKongDrivingLicense: '香港驾驶执照',
          usVisa: '美国签证',
          japanVisa: '日本签证',
          taiwanVisa: '台湾签证'
        },
        upload: '上传照片',
        changePhoto: '更换照片',
        generatePreview: '生成预览',
        freeDownload: '免费下载电子版',
        addToCart: '加入购物车冲印',
        reUpload: '重新上传',
        previewFirst: '请先生成预览',
        addedToCart: '已加入购物车',
        aiEdit: 'AI智能修图',
        aiEditing: '正在修图中...',
        aiEditSuccess: '修图成功！',
        aiEditFailed: '修图失败，请重试'
      },
      checkout: {
        orderSummary: '订单摘要',
        quantity: '数量',
        price: '价格',
        total: '总计',
        paymentMethods: '支付方式',
        wechat: '微信支付',
        alipay: '支付宝',
        visa: 'Visa',
        mastercard: 'MasterCard',
        shipping: '配送方式',
        freeShipping: '顺丰包邮'
      },
      profile: {
        orders: '我的订单',
        orderHistory: '订单历史',
        personalInfo: '个人信息',
        settings: '设置',
        status: {
          pending: '待支付',
          paid: '已支付',
          processing: '处理中',
          shipped: '已发货',
          completed: '已完成',
          cancelled: '已取消'
        }
      }
    }
  },
  'zh-TW': {
    translation: {
      common: {
        home: '首頁',
        makePhoto: '製作證件照',
        pricing: '價格說明',
        faq: '常見問題',
        about: '關於我們',
        login: '登入',
        member: '會員中心',
        cart: '購物車',
        checkout: '去結算',
        language: '語言',
        save: '儲存',
        cancel: '取消',
        submit: '提交',
        download: '下載',
        print: '列印',
        pay: '支付',
        free: '免費',
        paid: '付費',
        selectedItems: '已選商品',
        enterMemberCenter: '進入會員中心',
        copyright: '版權所有 © 2026 Fotomus 保留一切權利',
        paymentMethods: '支持微信、支付寶、Visa、Master支付'
      },
      navigation: {
        home: '首頁',
        makePhoto: '製作證件照',
        pricing: '價格說明',
        faq: '常見問題',
        about: '關於我們',
        login: '登入',
        member: '會員中心',
        cart: '購物車'
      },
      home: {
        banner: {
          title: '線上自助證件照 · 在家一鍵生成',
          subtitle: '香港護照｜簽證｜一吋二吋標準照 · 免費下載電子版 · 順豐包郵配送',
          button: '立即製作'
        },
        features: {
          title1: '多國標準尺寸庫',
          desc1: '香港護照、美日台簽證、1/2寸全覆蓋',
          title2: '自由裁剪對位',
          desc2: '鼠標滾輪 / 手機縮放，黃金比例虛線框',
          title3: '免費電子版下載',
          desc3: '無水印高清保存，隨時使用',
          title4: '在線沱印+順豐速遞',
          desc4: '3日內送貨上門，全港包郵'
        },
        steps: {
          title: '使用步驟',
          step1: '上傳照片',
          step2: '選擇尺寸',
          step3: '調整裁剪位置',
          step4: '下載或訂購'
        },
        pricing: {
          title: '價格說明',
          rule: '單張沱印：39元/張；由第2張開始，每增加1張總價減8元，無上限',
          example: '1張 → 39元 | 2張 → 70元 | 3張 → 93元 | 4張 → 108元 | 5張 → 115元 … 依此類推',
          delivery: '配送：順豐包郵，3天內送達'
        },
        member: {
          title: '會員中心',
          features: '查詢訂單、物流跟蹤、管理證件照歷史、地址管理',
          button: '進入會員中心'
        },
        footer: {
          about: '關於我們',
          aboutUs: '品牌介紹',
          contactUs: '聯繫我們',
          help: '幫助中心',
          faq: '常見問題',
          afterSales: '售後客服',
          payment: '支付與配送',
          paymentMethods: '支付方式',
          delivery: '配送說明'
        }
      },
      editor: {
        selectSize: '選擇證件照規格',
        specs: {
          oneInch: '一寸證件照',
          twoInch: '兩寸證件照',
          hongKongPassport: '香港特區護照',
          idp: '國際駕駛許可證',
          studentId: '學生證',
          hongKongDrivingLicense: '香港駕駛執照',
          usVisa: '美國簽證',
          japanVisa: '日本簽證',
          taiwanVisa: '台灣簽證'
        },
        upload: '上傳照片',
        changePhoto: '更換照片',
        generatePreview: '生成預覽',
        freeDownload: '免費下載電子版',
        addToCart: '加入購物車沱印',
        reUpload: '重新上傳',
        previewFirst: '請先生成預覽',
        addedToCart: '已加入購物車',
        aiEdit: 'AI智能修圖',
        aiEditing: '正在修圖中...',
        aiEditSuccess: '修圖成功！',
        aiEditFailed: '修圖失敗，請重試'
      },
      checkout: {
        orderSummary: '訂單摘要',
        quantity: '數量',
        price: '價格',
        total: '總計',
        paymentMethods: '支付方式',
        wechat: '微信支付',
        alipay: '支付寶',
        visa: 'Visa',
        mastercard: 'MasterCard',
        shipping: '配送方式',
        freeShipping: '順豐包郵'
      },
      profile: {
        orders: '我的訂單',
        orderHistory: '訂單歷史',
        personalInfo: '個人資訊',
        settings: '设置',
        status: {
          pending: '待支付',
          paid: '已支付',
          processing: '處理中',
          shipped: '已發貨',
          completed: '已完成',
          cancelled: '已取消'
        }
      }
    }
  },
  'en': {
    translation: {
      common: {
        home: 'Home',
        makePhoto: 'Make Photo',
        pricing: 'Pricing',
        faq: 'FAQ',
        about: 'About',
        login: 'Login',
        member: 'Member',
        cart: 'Cart',
        checkout: 'Checkout',
        language: 'Language',
        save: 'Save',
        cancel: 'Cancel',
        submit: 'Submit',
        download: 'Download',
        print: 'Print',
        pay: 'Pay',
        free: 'Free',
        paid: 'Paid',
        selectedItems: 'Selected Items',
        enterMemberCenter: 'Enter Member Center',
        copyright: 'Copyright © 2026 Fotomus. All Rights Reserved.',
        paymentMethods: 'Support WeChat Pay, Alipay, Visa, Mastercard'
      },
      navigation: {
        home: 'Home',
        makePhoto: 'Make Photo',
        pricing: 'Pricing',
        faq: 'FAQ',
        about: 'About',
        login: 'Login',
        member: 'Member',
        cart: 'Cart'
      },
      home: {
        banner: {
          title: 'Online DIY ID Photo • Generate in Minutes',
          subtitle: 'Hong Kong Passport • Visa • 1&2 Inch Standard • Free Digital Download • SF Express Free Shipping',
          button: 'Get Started Now'
        },
        features: {
          title1: 'Multi-Country Standard Sizes',
          desc1: 'HK Passport, US/Japan/Taiwan Visa, 1&2 Inch Coverage',
          title2: 'Free Cropping & Alignment',
          desc2: 'Mouse Wheel/Mobile Pinch, Golden Ratio Dashed Frame',
          title3: 'Free Digital Download',
          desc3: 'Watermark-Free HD Save, Ready to Use Anytime',
          title4: 'Online Printing + SF Express',
          desc4: 'Door-to-Door Delivery in 3 Days, Free Shipping HK Wide'
        },
        steps: {
          title: 'How to Use',
          step1: 'Upload Photo',
          step2: 'Select Size',
          step3: 'Adjust Crop Position',
          step4: 'Download or Order'
        },
        pricing: {
          title: 'Pricing',
          rule: 'Single Print: 39 RMB/Sheet; From the 2nd sheet, total price decreases by 8 RMB per additional sheet, no upper limit',
          example: '1 Sheet → 39 RMB | 2 Sheets → 70 RMB | 3 Sheets → 93 RMB | 4 Sheets → 108 RMB | 5 Sheets → 115 RMB … and so on',
          delivery: 'Delivery: SF Express Free Shipping, Arrival in 3 Days'
        },
        member: {
          title: 'Member Center',
          features: 'Check Orders, Track Logistics, Manage Photo History, Address Management',
          button: 'Enter Member Center'
        },
        footer: {
          about: 'About Us',
          aboutUs: 'About Us',
          contactUs: 'Contact Us',
          help: 'Help Center',
          faq: 'FAQ',
          afterSales: 'After-Sales Service',
          payment: 'Payment & Delivery',
          paymentMethods: 'Payment Methods',
          delivery: 'Delivery Instructions'
        }
      },
      editor: {
        selectSize: 'Select ID Photo Size',
        specs: {
          oneInch: '1 Inch ID Photo',
          twoInch: '2 Inch ID Photo',
          hongKongPassport: 'HK Special Administrative Region Passport',
          idp: 'International Driving Permit',
          studentId: 'Student ID',
          hongKongDrivingLicense: 'HK Driving License',
          usVisa: 'US Visa',
          japanVisa: 'Japan Visa',
          taiwanVisa: 'Taiwan Visa'
        },
        upload: 'Upload Photo',
        changePhoto: 'Change Photo',
        generatePreview: 'Generate Preview',
        freeDownload: 'Free Download',
        addToCart: 'Add to Cart for Printing',
        reUpload: 'Re-upload',
        previewFirst: 'Please generate preview first',
        addedToCart: 'Added to cart',
        aiEdit: 'AI Smart Photo Editing',
        aiEditing: 'Editing in progress...',
        aiEditSuccess: 'Editing successful!',
        aiEditFailed: 'Editing failed, please try again'
      },
      checkout: {
        orderSummary: 'Order Summary',
        quantity: 'Quantity',
        price: 'Price',
        total: 'Total',
        paymentMethods: 'Payment Methods',
        wechat: 'WeChat Pay',
        alipay: 'Alipay',
        visa: 'Visa',
        mastercard: 'MasterCard',
        shipping: 'Shipping',
        freeShipping: 'SF Express Free Shipping'
      },
      profile: {
        orders: 'My Orders',
        orderHistory: 'Order History',
        personalInfo: 'Personal Information',
        settings: 'Settings',
        status: {
          pending: 'Pending',
          paid: 'Paid',
          processing: 'Processing',
          shipped: 'Shipped',
          completed: 'Completed',
          cancelled: 'Cancelled'
        }
      }
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh-TW',
    fallbackLng: 'zh-TW',
    interpolation: {
      escapeValue: false
    }
  })

export default i18n