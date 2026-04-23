import { useState, useEffect, useRef, useCallback } from 'react';
import lozad from 'lozad';

// 图片占位服务
const getImageUrl = (id: number, w = 300, h = 200) => 
  `https://picsum.photos/id/${id % 100}/${w}/${h}`;

// 生成图片数据
const generateImageData = (page: number) => {
  const startId = (page - 1) * 9 + 1;
  return Array.from({ length: 9 }, (_, i) => ({
    id: startId + i,
    src: getImageUrl(startId + i),
    title: `精美图片 ${startId + i}`,
    alt: `使用 Lozad 懒加载的图片 ${startId + i}`,
  }));
};

const LozadExample = () => {
  const [images, setImages] = useState<Array<{id: number; src: string; title: string; alt: string}>>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const pageRef = useRef(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 初始化 lozad 观察器
    const observer = lozad('.lazy-image', {
      rootMargin: '100px 0px',
      threshold: 0.1,
      loaded: (el: HTMLElement) => {
        el.classList.add('loaded');
      },
    });
    observer.observe();
    
    return () => {
      // lozad 不需要显式销毁，GC 会自动回收
    };
  }, [images]); // 当 images 变化时重新初始化观察器

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    
    // 模拟异步请求
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const newImages = generateImageData(pageRef.current);
    
    if (pageRef.current >= 5) {
      setHasMore(false);
    } else {
      setImages((prev) => [...prev, ...newImages]);
      pageRef.current += 1;
    }
    setLoading(false);
  }, [loading, hasMore]);

  // 监听滚动事件
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || loading || !hasMore) return;
      
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      
      // 距离底部 100px 时触发加载
      if (scrollHeight - scrollTop - clientHeight < 100) {
        loadMore();
      }
    };

    const container = containerRef.current;
    container?.addEventListener('scroll', handleScroll);
    
    return () => {
      container?.removeEventListener('scroll', handleScroll);
    };
  }, [loadMore, loading, hasMore]);

  // 初始加载
  useEffect(() => {
    if (images.length === 0) {
      loadMore();
    }
  }, []);

  return (
    <div className="example-wrapper">
      {/* 标题和描述已移至顶部 InfoPopover 按钮 */}
      
      <div className="lozad-list-container" ref={containerRef}>
        <div className="image-grid">
          {images.map((img) => (
            <div key={img.id} className="image-card">
              <img
                data-src={img.src}
                data-srcset={`${img.src}?w=400 400w, ${img.src}?w=600 600w`}
                data-sizes="(max-width: 320px) 280px, (max-width: 480px) 400px, 300px"
                alt={img.alt}
                className="lazy-image"
                style={{
                  opacity: 0,
                  transition: 'opacity 0.5s ease-in-out',
                  width: '100%',
                  borderRadius: '8px',
                  minHeight: '180px',
                  objectFit: 'cover',
                }}
              />
              {/* 占位符 */}
              <div className="placeholder" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite',
                borderRadius: '8px',
              }} />
              <div className="image-info">
                <h3>{img.title}</h3>
                <span className="lozad-badge">Lazy Loaded</span>
              </div>
            </div>
          ))}
        </div>
        
        {loading && (
          <div className="loading-section">
            <div className="dots-loader">
              <span></span><span></span><span></span>
            </div>
            <p>正在加载更多图片...</p>
          </div>
        )}
        
        {!hasMore && (
          <div className="no-more-section">
            🎉 所有图片已加载完成
          </div>
        )}
      </div>

      <style>{`
        .example-wrapper {
          padding: 16px;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .example-wrapper h2 {
          margin-bottom: 8px;
        }
        .lozad-list-container {
          height: 100%;
          overflow-y: auto;
          border: 1px solid #eee;
          border-radius: 8px;
          padding: 16px;
        }
        .image-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        @media (max-width: 600px) {
          .image-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .image-card {
          position: relative;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .image-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.12);
        }
        .image-card.loaded .placeholder {
          display: none;
        }
        .lazy-image.loaded {
          opacity: 1 !important;
        }
        .image-info {
          padding: 10px;
        }
        .image-info h3 {
          font-size: 13px;
          color: #333;
          margin-bottom: 4px;
        }
        .lozad-badge {
          display: inline-block;
          font-size: 10px;
          padding: 2px 8px;
          background: #e8f5e9;
          color: #4caf50;
          border-radius: 10px;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .loading-section {
          text-align: center;
          padding: 30px;
          color: #666;
        }
        .dots-loader span {
          display: inline-block;
          width: 10px;
          height: 10px;
          margin: 0 4px;
          background: #667eea;
          border-radius: 50%;
          animation: bounce 1.4s infinite ease-in-out both;
        }
        .dots-loader span:nth-child(1) { animation-delay: -0.32s; }
        .dots-loader span:nth-child(2) { animation-delay: -0.16s; }
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
        .no-more-section {
          text-align: center;
          padding: 30px;
          color: #999;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
};

export default LozadExample;
