import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

interface Spec {
  id: string
  name: string
  width: number
  height: number
  mmSize: string
}

const specs: Spec[] = [
  { id: 'oneInch', name: 'oneInch', width: 25, height: 35, mmSize: '25mm×35mm' },
  { id: 'twoInch', name: 'twoInch', width: 35, height: 49, mmSize: '35mm×49mm' },
  { id: 'hongKongPassport', name: 'hongKongPassport', width: 40, height: 50, mmSize: '40mm×50mm' },
  { id: 'idp', name: 'idp', width: 40, height: 50, mmSize: '40mm×50mm' },
  { id: 'studentId', name: 'studentId', width: 40, height: 50, mmSize: '40mm×50mm' },
  { id: 'hongKongDrivingLicense', name: 'hongKongDrivingLicense', width: 22, height: 32, mmSize: '22mm×32mm' },
  { id: 'usVisa', name: 'usVisa', width: 51, height: 51, mmSize: '51mm×51mm' },
  { id: 'japanVisa', name: 'japanVisa', width: 45, height: 45, mmSize: '45mm×45mm' },
  { id: 'taiwanVisa', name: 'taiwanVisa', width: 35, height: 45, mmSize: '35mm×45mm' }
]

const backgrounds = [
  { id: 'white', name: '白底', color: '#FFFFFF' },
  { id: 'blue', name: '蓝底', color: '#0066CC' },
  { id: 'red', name: '红底', color: '#CC0000' }
]

export default function Editor() {
  const { t } = useTranslation()
  const [selectedSpec, setSelectedSpec] = useState<Spec>(specs[0])
  const [selectedBackground, setSelectedBackground] = useState('white')
  const [image, setImage] = useState<string | null>(null)
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [showPreview, setShowPreview] = useState(false)
  const [isAiEditing, setIsAiEditing] = useState(false)
  const [aiEditResult, setAiEditResult] = useState<string | null>(null)
  
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImage(event.target?.result as string)
        setScale(0.5)
        setPosition({ x: 0, y: 0 })
        setShowPreview(false)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setScale(prev => Math.max(0.05, Math.min(2, prev * delta)))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isDragging || !image) return
    setIsDragging(true)
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleGeneratePreview = () => {
    if (!image) return
    setShowPreview(true)
  }

  const handleDownload = () => {
    if (!canvasRef.current || !image) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // 重新绘制正确的内容用于下载
    const img = new Image()
    img.onload = () => {
      // 根据选择的规格计算canvas尺寸，保持比例
      const aspectRatio = selectedSpec.width / selectedSpec.height
      const maxWidth = 300
      const maxHeight = 420
      
      let canvasWidth: number
      let canvasHeight: number
      
      if (aspectRatio > maxWidth / maxHeight) {
        canvasWidth = maxWidth
        canvasHeight = maxWidth / aspectRatio
      } else {
        canvasHeight = maxHeight
        canvasWidth = maxHeight * aspectRatio
      }
      
      canvas.width = canvasWidth
      canvas.height = canvasHeight
      
      // 绘制背景
      ctx.fillStyle = backgrounds.find(b => b.id === selectedBackground)?.color || '#FFFFFF'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // 绘制图片
      const imgWidth = img.width * scale
      const imgHeight = img.height * scale
      const imgX = position.x + (canvas.width - imgWidth) / 2
      const imgY = position.y + (canvas.height - imgHeight) / 2
      
      ctx.drawImage(img, imgX, imgY, imgWidth, imgHeight)
      
      // 下载图片
      const link = document.createElement('a')
      link.download = `证件照_${t(`editor.specs.${selectedSpec.name}`)}_${new Date().getTime()}.jpg`
      link.href = canvas.toDataURL('image/jpeg', 0.95)
      link.click()
    }
    img.src = image
  }

  const handleAddToCart = () => {
    if (!image) return
    
    const cartItem = {
      id: Date.now().toString(),
      name: t(`editor.specs.${selectedSpec.name}`),
      spec: {
        width: selectedSpec.width,
        height: selectedSpec.height,
        mmSize: selectedSpec.mmSize
      },
      quantity: 1,
      price: 39,
      total: 39
    }
    
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    cart.push(cartItem)
    localStorage.setItem('cart', JSON.stringify(cart))
    
    alert(t('editor.addedToCart'))
  }

  const handleReUpload = () => {
    setImage(null)
    setScale(1)
    setPosition({ x: 0, y: 0 })
    setShowPreview(false)
    setAiEditResult(null)
  }

  const handleAiEdit = async () => {
    if (!image) return
    
    setIsAiEditing(true)
    
    try {
      // 调用GEMINI API进行照片修复
      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent?key=YOUR_API_KEY', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: '请按照香港护照照片标准修复这张证件照，严格保持原样，不允许过度美化导致失真。具体要求：1. 调整人像位置居中，确保由下颚至头顶的尺寸在32-36毫米之间，头顶保留适当空位；2. 如果背景非纯白色，抠图人像并生成纯白色背景；3. 如果发现眼镜遮挡眼睛、头发遮挡眼睛或眉毛、戴帽子、浓妆等问题，请在结果中明确提醒客户重新拍摄；4. 自动修正面部/眼镜反光，消除反光并使光线自然；5. 自动修正阴影、过亮或过暗问题，使光线自然；6. 如果穿着太浅色衣服，自动调整为中等深色；7. 保持证件照正式感，不进行过度美化；8. 输出JPEG格式，文件大小小于5MB；9. 检查分辨率，数码相机拍摄需至少1200×1600像素，不够则提醒重新拍摄'
                },
                {
                  inline_data: {
                    mime_type: 'image/jpeg',
                    data: image.split(',')[1]
                  }
                }
              ]
            }
          ]
        })
      })
      
      const result = await response.json()
      
      if (result.candidates && result.candidates[0] && result.candidates[0].content) {
        // 这里需要根据API返回格式处理结果
        // 假设API返回了修复后的图片URL或base64数据
        // 这里暂时使用原图片作为示例
        setAiEditResult(image)
        alert(t('editor.aiEditSuccess'))
      } else {
        throw new Error('API返回格式错误')
      }
    } catch (error) {
      console.error('AI修图失败:', error)
      alert(t('editor.aiEditFailed'))
    } finally {
      setIsAiEditing(false)
    }
  }

  useEffect(() => {
    if (!image || !canvasRef.current) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.onload = () => {
      // 根据选择的规格计算canvas尺寸，保持比例
      const aspectRatio = selectedSpec.width / selectedSpec.height
      const maxWidth = 300
      const maxHeight = 420
      
      let canvasWidth: number
      let canvasHeight: number
      
      if (aspectRatio > maxWidth / maxHeight) {
        canvasWidth = maxWidth
        canvasHeight = maxWidth / aspectRatio
      } else {
        canvasHeight = maxHeight
        canvasWidth = maxHeight * aspectRatio
      }
      
      canvas.width = canvasWidth
      canvas.height = canvasHeight
      
      ctx.fillStyle = backgrounds.find(b => b.id === selectedBackground)?.color || '#FFFFFF'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      const imgWidth = img.width * scale
      const imgHeight = img.height * scale
      const imgX = position.x + (canvas.width - imgWidth) / 2
      const imgY = position.y + (canvas.height - imgHeight) / 2
      
      ctx.drawImage(img, imgX, imgY, imgWidth, imgHeight)

      // 绘制人像黄金位置虚线
      const faceAreaWidth = canvas.width * 0.8
      const faceAreaHeight = canvas.height * 0.6
      const faceAreaX = (canvas.width - faceAreaWidth) / 2
      const faceAreaY = (canvas.height - faceAreaHeight) / 3
      
      ctx.setLineDash([5, 5])
      ctx.strokeStyle = '#CCCCCC'
      ctx.lineWidth = 1
      ctx.strokeRect(faceAreaX, faceAreaY, faceAreaWidth, faceAreaHeight)
      ctx.setLineDash([])
    }
    img.src = aiEditResult || image
  }, [image, aiEditResult, selectedSpec, selectedBackground, scale, position])

  return (
    <div style={{
      width: '100%',
      height: '650px',
      background: '#FFFFFF',
      marginTop: '80px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '20px',
      padding: '0 40px'
    }}>
      {/* 左侧：规格选择面板 */}
      <div style={{
        width: '240px',
        height: '550px',
        background: '#F5F7FA',
        borderRadius: '8px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#1D2129'
        }}>
          {t('editor.selectSize')}
        </h3>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          {specs.map(spec => (
            <button
            key={spec.id}
            style={{
              width: '100%',
              height: '40px',
              fontSize: '14px',
              color: selectedSpec.id === spec.id ? '#FFFFFF' : '#1D2129',
              backgroundColor: selectedSpec.id === spec.id ? '#1890FF' : 'transparent',
              borderRadius: '4px',
              border: 'none',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              if (selectedSpec.id !== spec.id) {
                e.currentTarget.style.background = '#E6F7FF'
              }
            }}
            onMouseLeave={(e) => {
              if (selectedSpec.id !== spec.id) {
                e.currentTarget.style.background = 'transparent'
              }
            }}
            onClick={() => setSelectedSpec(spec)}
          >
              {t(`editor.specs.${spec.name}`)} {spec.mmSize}
            </button>
          ))}
        </div>
      </div>

      {/* 中间：编辑画布 */}
      <div style={{
        width: '600px',
        height: '550px',
        background: '#F8F8F8',
        borderRadius: '8px',
        border: '1px solid #E5E6EB',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative'
      }}>
        {showPreview && (
          <div style={{
            position: 'absolute',
            top: '-60px',
            left: '50%',
            transform: 'translateX(-50%)',
            border: '1px solid #E5E6EB',
            borderRadius: '4px',
            overflow: 'hidden',
            width: `${selectedSpec.width}px`,
            height: `${selectedSpec.height}px`
          }}>
            <canvas
              ref={canvasRef}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        )}
        
        {image ? (
          <div
            ref={containerRef}
            style={{
              width: '400px',
              height: '500px',
              position: 'relative',
              overflow: 'hidden'
            }}
            onWheel={handleWheel}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <canvas
              ref={canvasRef}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                border: '2px dashed #999999'
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: '10px',
              right: '10px',
              fontSize: '14px',
              color: '#666666'
            }}>
              当前尺寸：{selectedSpec.width} × {selectedSpec.height} mm
            </div>
          </div>
        ) : (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '15px',
            fontSize: '16px',
            color: '#666666'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              color: '#CCCCCC',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span>{t('editor.upload')}</span>
            <button
              onClick={() => document.getElementById('file-input')?.click()}
              style={{
                padding: '8px 16px',
                background: '#165DFF',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
                transition: 'background 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#1450E0'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#165DFF'}
            >
              {t('editor.upload')}
            </button>
          </div>
        )}

        {image && (
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '10px'
          }}>
            {backgrounds.map((bg) => (
              <button
                key={bg.id}
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  border: selectedBackground === bg.id ? '2px solid #165DFF' : '1px solid #E5E6EB',
                  backgroundColor: bg.color,
                  cursor: 'pointer'
                }}
                onClick={() => setSelectedBackground(bg.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* 右侧：操作按钮区 */}
      <div style={{
        width: '360px',
        height: '550px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '25px'
      }}>
        <button
          onClick={() => document.getElementById('file-input')?.click()}
          style={{
            width: '320px',
            height: '50px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s',
            textAlign: 'center',
            lineHeight: '50px',
            background: '#FFFFFF',
            color: '#1890FF',
            border: '1px solid #1890FF'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#E6F7FF'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#FFFFFF'}
        >
          {t('editor.changePhoto')}
        </button>

        <button
          onClick={handleGeneratePreview}
          disabled={!image}
          style={{
            width: '320px',
            height: '50px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '4px',
            transition: 'all 0.3s',
            textAlign: 'center',
            lineHeight: '50px',
            background: '#1890FF',
            color: '#FFFFFF',
            border: 'none',
            opacity: !image ? 0.6 : 1,
            cursor: !image ? 'not-allowed' : 'pointer'
          }}
          onMouseEnter={(e) => {
            if (image) e.currentTarget.style.background = '#096DD9'
          }}
          onMouseLeave={(e) => {
            if (image) e.currentTarget.style.background = '#1890FF'
          }}
        >
          {t('editor.generatePreview')}
        </button>

        <button
          onClick={handleAiEdit}
          disabled={!image || isAiEditing}
          style={{
            width: '320px',
            height: '50px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '4px',
            transition: 'all 0.3s',
            textAlign: 'center',
            lineHeight: '50px',
            background: '#52C41A',
            color: '#FFFFFF',
            border: 'none',
            opacity: (!image || isAiEditing) ? 0.6 : 1,
            cursor: (!image || isAiEditing) ? 'not-allowed' : 'pointer'
          }}
          onMouseEnter={(e) => {
            if (image && !isAiEditing) e.currentTarget.style.background = '#389E0D'
          }}
          onMouseLeave={(e) => {
            if (image && !isAiEditing) e.currentTarget.style.background = '#52C41A'
          }}
        >
          {isAiEditing ? t('editor.aiEditing') : t('editor.aiEdit')}
        </button>

        <button
          onClick={handleDownload}
          disabled={!image || !showPreview}
          style={{
            width: '320px',
            height: '50px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '4px',
            transition: 'all 0.3s',
            textAlign: 'center',
            lineHeight: '50px',
            background: '#1890FF',
            color: '#FFFFFF',
            border: 'none',
            opacity: (!image || !showPreview) ? 0.6 : 1,
            cursor: (!image || !showPreview) ? 'not-allowed' : 'pointer'
          }}
          onMouseEnter={(e) => {
            if (image && showPreview) e.currentTarget.style.background = '#096DD9'
          }}
          onMouseLeave={(e) => {
            if (image && showPreview) e.currentTarget.style.background = '#1890FF'
          }}
        >
          {t('editor.freeDownload')}
        </button>

        <button
          onClick={handleAddToCart}
          disabled={!image}
          style={{
            width: '320px',
            height: '50px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '4px',
            transition: 'all 0.3s',
            textAlign: 'center',
            lineHeight: '50px',
            background: '#1890FF',
            color: '#FFFFFF',
            border: 'none',
            opacity: !image ? 0.6 : 1,
            cursor: !image ? 'not-allowed' : 'pointer'
          }}
          onMouseEnter={(e) => {
            if (image) e.currentTarget.style.background = '#096DD9'
          }}
          onMouseLeave={(e) => {
            if (image) e.currentTarget.style.background = '#1890FF'
          }}
        >
          {t('editor.addToCart')}
        </button>

        <button
          onClick={handleReUpload}
          disabled={!image}
          style={{
            width: '320px',
            height: '50px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '4px',
            transition: 'all 0.3s',
            textAlign: 'center',
            lineHeight: '50px',
            background: '#FFFFFF',
            color: '#1890FF',
            border: '1px solid #1890FF',
            opacity: !image ? 0.6 : 1,
            cursor: !image ? 'not-allowed' : 'pointer'
          }}
          onMouseEnter={(e) => {
            if (image) e.currentTarget.style.background = '#E6F7FF'
          }}
          onMouseLeave={(e) => {
            if (image) e.currentTarget.style.background = '#FFFFFF'
          }}
        >
          {t('editor.reUpload')}
        </button>
      </div>

      <input
        id="file-input"
        type="file"
        accept=".jpg, .png"
        onChange={handleImageUpload}
        style={{ display: 'none' }}
      />
    </div>
  )
}