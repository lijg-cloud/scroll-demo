import { useState } from 'react';

/**
 * CSS Scroll Snap - 滚动吸附（纯CSS实现）
 * 
 * 核心思路：
 * 1. 容器设置 scroll-snap-type: x mandatory 强制横向吸附
 * 2. 子项设置 scroll-snap-align: center 居中吸附
 * 3. 零JS依赖，浏览器原生处理滚动动画和定位
 * 
 * 适用场景：轮播图、横向商品列表、相册浏览、步骤条等
 */
const ScrollSnapExample = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // 数据
  const slides = [
    { id: 1, title: '🌅 日出东方', desc: '晨光熹微，万物复苏', color: '#FF6B6B', bg: '#fff5f5' },
    { id: 2, title: '🌊 海阔天空', desc: '碧海蓝天，心旷神怡', color: '#4ECDC4', bg: '#f0fffe' },
    { id: 3, title: '🏔️ 高山流水', desc: '山川秀美，气势磅礴', color: '#45B7D1', bg: '#f5fbff' },
    { id: 4, title: '🌸 春暖花开', desc: '繁花似锦，生机盎然', color: '#96CEB4', bg: '#f6fff8' },
    { id: 5, title: '🍂 秋意浓情', desc: '金风送爽，落叶纷飞', color: '#FFEAA7', bg: '#fffef5' },
    { id: 6, title: '❄️ 冰雪奇缘', desc: '银装素裹，纯净世界', color: '#DDA0DD', base: '#fdf8ff' },
    { id: 7, title: '🌙 星空璀璨', desc: '银河浩渺，宇宙无垠', color: '#a29bfe', bg: '#f8f5ff' },
    { id: 8, title: '🔥 热血青春', desc: '激情燃烧，逐梦前行', color: '#fd79a8', bg: '#fff5f9' },
  ];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const itemWidth = container.scrollWidth / slides.length;
    setActiveIndex(Math.round(container.scrollLeft / itemWidth));
  };

  return (
    <div className="example-wrapper">
      {/* 标题和描述已移至顶部 InfoPopover 按钮 */}
      {/* ========== 案例1：全屏轮播 ========== */}
      <section className="snap-section">
        <h3 className="section-title">📱 全屏轮播模式</h3>
        <div
          className="snap-container snap-full"
          onScroll={handleScroll}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="snap-item snap-full-item"
              style={{ background: `linear-gradient(135deg, ${slide.bg} 0%, white 100%)` }}
            >
              <span className="snap-icon" style={{ fontSize: 64 }}>{slide.title.split(' ')[0]}</span>
              <h2>{slide.title.slice(2)}</h2>
              <p>{slide.desc}</p>
            </div>
          ))}
        </div>
        {/* 指示点 */}
        <div className="snap-dots">
          {slides.map((_, i) => (
            <span key={i} className={`dot ${i === activeIndex ? 'active' : ''}`} />
          ))}
        </div>
        <p className="tip">← 左右滑动或拖动 →</p>
      </section>

      {/* ========== 案例2：卡片列表（带触底加载） ========== */}
      <section className="snap-section">
        <h3 className="section-title">🃏 卡片列表模式（含触底加载）</h3>
        <p style={{ color: '#999', fontSize: 13, marginBottom: 10 }}>
          横向滑动卡片，每张自动居中吸附，适合产品展示
        </p>
        <div className="snap-container snap-cards">
          {[...slides, ...slides].map((slide, i) => (
            <div
              key={i}
              className="snap-card"
              style={{
                borderTop: `4px solid ${slide.color}`,
                background: slide.bg,
              }}
            >
              <div className="snap-card-icon">{slide.title.split(' ')[0]}</div>
              <h4>{slide.title.slice(2)}</h4>
              <p>{slide.desc}</p>
              <button
                className="snap-card-btn"
                style={{ background: slide.color }}
              >
                了解详情
              </button>
            </div>
          ))}
        </div>
        <p className="tip">← 左右滑动 → · 卡片自动居中吸附</p>
      </section>

      {/* ========== 案例3：垂直分页 ========== */}
      <section className="snap-section">
        <h3 className="section-title">📄 垂直翻页模式</h3>
        <div className="snap-container snap-vertical">
          {slides.slice(0, 5).map((slide) => (
            <div
              key={slide.id}
              className="snap-page"
              style={{
                background: `linear-gradient(180deg, ${slide.color}22 0%, white 100%)`,
              }}
            >
              <div className="page-number">#{String(slide.id).padStart(2, '0')}</div>
              <div className="page-content">
                <span style={{ fontSize: 56 }}>{slide.title.split(' ')[0]}</span>
                <h2>{slide.title.slice(2)}</h2>
                <p>{slide.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="tip">↑↓ 上下滚动能感受到每一页的吸附效果</p>
      </section>

      {/* 核心CSS代码展示 */}
      <section className="css-code-block">
        <h4>🔧 核心 CSS 代码</h4>
        <pre>{`/* 容器：开启强制吸附 */
.container {
  scroll-snap-type: x mandatory; /* 或 y mandatory */
  overflow-x: auto;
  scroll-behavior: smooth; /* 可选：平滑滚动 */
}

/* 子项：吸附目标 */
.item {
  scroll-snap-align: center; /* start | center | end */
  flex-shrink: 0;
}`}</pre>
      </section>

      <style>{`
        .example-wrapper {
          padding: 16px;
        }
        .example-wrapper h2 {
          font-size: 18px;
          color: #333;
          margin-bottom: 4px;
        }

        code {
          background: #f0f0f0;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 13px;
          color: #e74c3c;
        }

        .snap-section {
          margin-bottom: 28px;
        }

        .section-title {
          font-size: 15px;
          color: #444;
          margin-bottom: 10px;
          padding-left: 8px;
          border-left: 3px solid #667eea;
        }

        /* ====== 通用容器 ====== */
        .snap-container {
          display: flex;
          gap: 0;
          overflow: auto;
          scrollbar-width: thin;
          scrollbar-color: #ccc transparent;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          -webkit-overflow-scrolling: touch;
        }
        .snap-container::-webkit-scrollbar {
          height: 6px;
          width: 6px;
        }
        .snap-container::-webkit-scrollbar-thumb {
          background: #ccc;
          border-radius: 3px;
        }

        /* ====== 全屏轮播 ====== */
        .snap-full {
          width: 100%;
          height: 280px;
          scroll-snap-type: x mandatory;   /* 核心！横向强制吸附 */
          scroll-behavior: smooth;
        }
        .snap-full-item {
          min-width: 100%;
          height: 100%;
          scroll-snap-align: center;       /* 核心！居中吸附 */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .snap-full-item h2 {
          font-size: 24px;
          color: #333;
        }
        .snap-full-item p {
          font-size: 14px;
          color: #888;
        }

        /* 指示点 */
        .snap-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 12px;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ddd;
          transition: all 0.3s;
        }
        .dot.active {
          width: 24px;
          border-radius: 4px;
          background: #667eea;
        }

        /* ====== 卡片列表 ====== */
        .snap-cards {
          scroll-snap-type: x proximity;   /* proximity: 接近时才吸附 */
          padding: 20px 40px;
          gap: 16px;
        }
        .snap-card {
          min-width: 200px;
          max-width: 220px;
          scroll-snap-align: center;
          flex-shrink: 0;
          border-radius: 14px;
          padding: 24px 18px;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .snap-card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 12px 30px rgba(0,0,0,0.15);
        }
        .snap-card-icon {
          font-size: 36px;
          margin-bottom: 12px;
        }
        .snap-card h4 {
          font-size: 16px;
          color: #333;
          margin-bottom: 6px;
        }
        .snap-card p {
          font-size: 12px;
          color: #888;
          margin-bottom: 14px;
          line-height: 1.5;
        }
        .snap-card-btn {
          border: none;
          color: white;
          padding: 8px 20px;
          border-radius: 20px;
          font-size: 13px;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .snap-card-btn:hover {
          opacity: 0.85;
        }

        /* ====== 垂直翻页 ====== */
        .snap-vertical {
          flex-direction: column;
          height: 360px;
          scroll-snap-type: y mandatory;
          scroll-behavior: smooth;
        }
        .snap-page {
          min-height: 100%;
          scroll-snap-align: start;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .page-number {
          position: absolute;
          top: 20px;
          right: 24px;
          font-size: 48px;
          font-weight: 900;
          color: rgba(0,0,0,0.06);
        }
        .page-content {
          text-align: center;
        }
        .page-content h2 {
          font-size: 28px;
          color: #333;
          margin: 10px 0 6px;
        }
        .page-content p {
          font-size: 15px;
          color: #888;
        }

        .tip {
          text-align: center;
          color: #bbb;
          font-size: 12px;
          margin-top: 8px;
        }

        .css-code-block {
          background: #1e1e2e;
          border-radius: 10px;
          padding: 16px;
          margin-top: 8px;
        }
        .css-code-block h4 {
          color: #cdd6f4;
          font-size: 14px;
          margin-bottom: 10px;
        }
        .css-code-block pre {
          color: #a6adc8;
          font-family: 'SF Mono', Monaco, monospace;
          font-size: 13px;
          line-height: 1.6;
          white-space: pre-wrap;
          overflow-x: auto;
        }
      `}</style>
    </div>
  );
};

export default ScrollSnapExample;
