import { useState, useRef, useCallback, useEffect } from 'react';

// 生成模拟数据
const generateData = (page: number) => {
  return Array.from({ length: 10 }, (_, i) => ({
    id: (page - 1) * 10 + i + 1,
    name: `用户 ${(page - 1) * 10 + i + 1}`,
    desc: `这是第 ${page} 页的第 ${i + 1} 条数据~`,
    avatar: String.fromCharCode(65 + ((page - 1) * 10 + i) % 26),
  }));
};

/**
 * 模拟 Vant List 组件的无限滚动加载
 * 
 * 核心思路：
 * 1. 使用滚动事件监听，当距离底部 < threshold 时触发 onLoad
 * 2. 维护 loading / finished 状态控制加载行为
 * 3. API 设计对齐 Vant List 的 v-model:loading / finished / onLoad
 */
const VantExample = () => {
  const [list, setList] = useState<Array<{id: number; name: string; desc: string; avatar: string}>>([]);
  const [loading, setLoading] = useState(false);
  const [finished, setFinished] = useState(false);
  const pageRef = useRef(1);
  const containerRef = useRef<HTMLDivElement>(null);

  // 加载更多数据（模拟 Vant 的 onLoad 回调）
  const loadMore = useCallback(async () => {
    if (loading || finished) return;

    setLoading(true);

    // 模拟异步请求
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newData = generateData(pageRef.current);

    if (pageRef.current >= 5) {
      setFinished(true); // 加载完毕
    } else {
      setList((prev) => [...prev, ...newData]);
      pageRef.current += 1;
    }
    setLoading(false);
  }, [loading, finished]);

  // 监听容器滚动事件，实现触底检测
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (loading || finished) return;

      const { scrollTop, scrollHeight, clientHeight } = container;
      
      // 距离底部 50px 时触发加载
      if (scrollHeight - scrollTop - clientHeight < 50) {
        loadMore();
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [loading, finished, loadMore]);

  // 初始加载第一页
  useEffect(() => {
    loadMore();
  }, []);

  return (
    <div className="example-wrapper">
      {/* 标题和描述已移至顶部 InfoPopover 按钮 */}

      {/* 列表容器 */}
      <div className="vant-list-container" ref={containerRef}>
        {list.map((item) => (
          <div key={item.id} className="vant-cell">
            <div className="vant-cell__avatar">{item.avatar}</div>
            <div className="vant-cell__content">
              <div className="vant-cell__title">{item.name}</div>
              <div className="vant-cell__label">{item.desc}</div>
            </div>
            <div className="vant-cell__arrow">›</div>
          </div>
        ))}

        {/* 底部状态区 */}
        <div className="vant-list__footer">
          {loading && (
            <div className="vant-loading">
              <span className="van-spinner"></span>
              <span>加载中...</span>
            </div>
          )}
          {!loading && finished && (
            <div className="vant-finished">没有更多了</div>
          )}
          {!loading && !finished && list.length > 0 && (
            <div className="vant-hint">上拉加载更多</div>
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
        
        /* 列表容器 */
        .vant-list-container {
          height: 100%;
          overflow-y: auto;
          border: 1px solid #ebedf0;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }

        /* 单元格样式（模拟 Vant Cell） */
        .vant-cell {
          display: flex;
          align-items: center;
          padding: 14px 16px;
          border-bottom: 1px solid #f5f5f5;
          transition: background-color 0.2s;
          cursor: pointer;
        }
        .vant-cell:hover {
          background-color: #fafafa;
        }

        .vant-cell__avatar {
          width: 44px;
          height: 44px;
          border-radius: 22px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          font-weight: bold;
          margin-right: 14px;
          flex-shrink: 0;
        }

        .vant-cell__content {
          flex: 1;
        }

        .vant-cell__title {
          font-size: 15px;
          color: #323233;
          font-weight: 500;
          margin-bottom: 4px;
        }

        .vant-cell__label {
          font-size: 13px;
          color: #969799;
        }

        .vant-cell__arrow {
          color: #c8c9cc;
          font-size: 20px;
          margin-left: 8px;
        }

        /* 底部状态区（模拟 Vant List footer） */
        .vant-list__footer {
          padding: 16px;
          text-align: center;
        }

        .vant-loading {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #969799;
          font-size: 14px;
        }

        .van-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid #ebedf0;
          border-top-color: #1989fa;
          border-radius: 50%;
          animation: van-spin 0.8s linear infinite;
          display: inline-block;
        }

        @keyframes van-spin {
          to { transform: rotate(360deg); }
        }

        .vant-finished,
        .vant-hint {
          color: #c8c9cc;
          font-size: 13px;
          padding: 8px 0;
        }

        .vant-finished::before,
        .vant-finished::after {
          content: '';
          display: inline-block;
          width: 30px;
          height: 1px;
          background: #ebedf0;
          vertical-align: middle;
          margin: 0 10px;
        }
      `}</style>
    </div>
  );
};

export default VantExample;
