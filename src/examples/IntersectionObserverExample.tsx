import { useState, useRef, useCallback, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

// 生成模拟数据
const generateData = (page: number) => {
  return Array.from({ length: 8 }, (_, i) => ({
    id: (page - 1) * 8 + i + 1,
    name: `商品 ${(page - 1) * 8 + i + 1}`,
    desc: `使用 IntersectionObserver 实现的懒加载`,
    price: Math.floor(Math.random() * 1000) + 99,
  }));
};

/**
 * react-intersection-observer 滚动触底加载
 *
 * 核心思路：
 * 1. 在列表底部放一个"哨兵"元素（sentinel）
 * 2. 使用 useInView Hook 监听哨兵是否进入视口
 * 3. inView 变为 true 且非 loading 时触发 loadMore()
 */
const IntersectionObserverExample = () => {
  const [list, setList] = useState<Array<{id: number; name: string; desc: string; price: number}>>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const pageRef = useRef(1);

  // 使用 react-intersection-observer 监听底部哨兵元素
  const { ref: sentinelRef, inView } = useInView({
    threshold: 0,
    rootMargin: '150px',
  });

  // 加载逻辑
  const loadMore = useCallback(async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    const newData = generateData(pageRef.current);

    if (pageRef.current >= 6) {
      setHasMore(false);
    } else {
      setList((prev) => [...prev, ...newData]);
      pageRef.current += 1;
    }
    setLoading(false);
  }, []);

  // 初始加载 + 哨兵触发加载
  const [initialized, setInitialized] = useState(false);
  useEffect(() => {
    if (!initialized) {
      setInitialized(true);
      return;
    }
    if (!loading && hasMore && inView) {
      loadMore();
    }
  }, [initialized, inView, loading, hasMore, loadMore]);

  return (
    <div className="example-wrapper">
      {/* 标题和描述已移至顶部 InfoPopover 按钮 */}

      {/* 列表容器 */}
      <div className="observer-list-container">
        {list.map((item) => (
          <div key={item.id} className="list-item">
            <div className="item-avatar">{String.fromCharCode(64 + (item.id % 26))}</div>
            <div className="item-content">
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>¥{item.price}</span>
            </div>
          </div>
        ))}

        {/* 哨兵元素 - 进入视口时触发加载 */}
        <div ref={sentinelRef} style={{ minHeight: '20px' }}>
          {loading ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>加载中...</p>
            </div>
          ) : hasMore ? (
            <div className="loading-text">↓ 下拉加载更多 ↓</div>
          ) : (
            <div className="no-more-text">—— 我是有底线的 ——</div>
          )}
        </div>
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
          font-size: 18px;
          color: #333;
        }
        code {
          background: #f0f0f0;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 13px;
          color: #e74c3c;
        }

        .observer-list-container {
          height: 100%;
          overflow-y: auto;
          border: 1px solid #ebedf0;
          border-radius: 12px;
          background: #fff;
          padding: 14px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }

        .spinner {
          width: 24px;
          height: 24px;
          border: 3px solid #f0f0f0;
          border-top-color: #3498db;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin: 0 auto 10px;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .loading-text,
        .no-more-text {
          text-align: center;
          padding: 18px;
          color: #c8c9cc;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
};

export default IntersectionObserverExample;
