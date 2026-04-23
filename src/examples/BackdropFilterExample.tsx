import { useState } from 'react';

/**
 * backdrop-filter 毛玻璃效果演示
 *
 * 核心属性：
 * backdrop-filter: blur(Npx)           — 背景模糊
 * backdrop-filter: saturate(N%)       — 色彩饱和度
 * backdrop-filter: brightness(N%)     — 亮度调节
 * backdrop-filter: blur() saturate()  — 可组合使用
 *
 * 注意：需要配合半透明背景色 (background: rgba(...)) 才能看见效果
 */

const cards = [
  { id: 1, name: 'iOS 控制中心', icon: '🎛️' },
  { id: 2, name: '微信浮窗', icon: '💬' },
  { id: 3, name: '音乐播放器', icon: '🎵' },
  { id: 4, name: '导航栏', icon: '📍' },
  { id: 5, name: '通知弹窗', icon: '🔔' },
  { id: 6, name: '底部抽屉', icon: '📤' },
];

const BackdropFilterExample = () => {
  const [blurValue, setBlurValue] = useState(12);
  const [saturationValue, setSaturationValue] = useState(120);
  const [opacityValue, setOpacityValue] = useState(70);

  return (
    <div className="example-wrapper">
      {/* 标题和描述已移至顶部 InfoPopover 按钮 */}      {/* ====== 案例1：实时调参预览 ====== */}
      <section className="glass-section">
        <h3 className="section-title">🎛️ 实时参数调节</h3>
        <p style={{ color: '#999', fontSize: 13, marginBottom: 12 }}>
          拖动滑块调整毛玻璃参数，实时观察效果变化
        </p>

        <div className="preview-area">
          {/* 背景装饰 */}
          <div className="bg-decorations">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="blob blob-3"></div>
            <div className="blob blob-4"></div>
            <div className="grid-pattern"></div>
          </div>

          {/* 毛玻璃面板 */}
          <div
            className="glass-panel"
            style={{
              backdropFilter: `blur(${blurValue}px) saturate(${saturationValue}%)`,
              WebkitBackdropFilter: `blur(${blurValue}px) saturate(${saturationValue}%)`,
              backgroundColor: `rgba(255, 255, 255, ${opacityValue / 100})`,
            }}
          >
            <h3>✨ 毛玻璃面板111</h3>
            <p>这是一个实时可调的毛玻璃效果</p>
            <p className="current-value">
              blur({blurValue}px) saturate({saturationValue}%)
              <br />bg: rgba(255,255,255,{(opacityValue / 100).toFixed(2)})
            </p>
          </div>
        </div>

        {/* 控制滑块 */}
        <div className="controls">
          <label className="control-label">
            <span>模糊程度 blur()</span>
            <input
              type="range"
              min="0"
              max="30"
              value={blurValue}
              onChange={(e) => setBlurValue(Number(e.target.value))}
            />
            <span className="value-badge">{blurValue}px</span>
          </label>

          <label className="control-label">
            <span>饱和度 saturate()</span>
            <input
              type="range"
              min="50"
              max="200"
              value={saturationValue}
              onChange={(e) => setSaturationValue(Number(e.target.value))}
            />
            <span className="value-badge">{saturationValue}%</span>
          </label>

          <label className="control-label">
            <span>背景不透明度</span>
            <input
              type="range"
              min="10"
              max="95"
              value={opacityValue}
              onChange={(e) => setOpacityValue(Number(e.target.value))}
            />
            <span className="value-badge">{opacityValue}%</span>
          </label>
        </div>
      </section>

      {/* ====== 案例2：应用场景模拟 ====== */}
      <section className="glass-section">
        <h3 className="section-title">📱 常见应用场景</h3>

        <div className="scenes-grid">
          {/* 场景A：顶部导航栏 */}
          <div className="scene-card">
            <div className="scene-preview scene-nav">
              <div className="scene-bg">
                <div className="nav-hero-img"></div>
              </div>
              <div className="glass-navbar">
                <span>← 返回</span>
                <span className="glass-nav-title">发现</span>
                <span>⋯</span>
              </div>
              <div className="glass-nav-hint">固定导航栏</div>
            </div>
            <h4>📍 固定导航栏</h4>
            <p>页面滚动时背景透过模糊显示</p>
          </div>

          {/* 场景B：底部弹出层 */}
          <div className="scene-card">
            <div className="scene-preview scene-sheet">
              <div className="scene-bg sheet-bg">
                <div className="sheet-list">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="sheet-row">
                      <span className="sheet-avatar">{['红','黄','蓝','绿','紫'][i-1]}</span>
                      <span>联系人 {i}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-sheet">
                <div className="sheet-handle"></div>
                <div className="sheet-options">
                  <div className="sheet-opt">📷 拍照</div>
                  <div className="sheet-opt">🖼️ 从相册选择</div>
                  <div className="sheet-opt">📁 文件</div>
                </div>
              </div>
              <div className="sheet-hint">底部弹出面板</div>
            </div>
            <h4>📤 底部弹出层</h4>
            <p>iOS 风格 ActionSheet</p>
          </div>

          {/* 场景C：悬浮卡片组 */}
          <div className="scene-card">
            <div className="scene-preview scene-float">
              <div className="scene-bg float-bg"></div>
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="float-chip"
                  style={{
                    left: `${15 + (card.id % 3) * 28}%`,
                    top: `${10 + Math.floor((card.id - 1) / 3) * 45}%`,
                    animationDelay: `${card.id * 0.1}s`,
                  }}
                >
                  <span>{card.icon}</span>
                  <span className="chip-label">{card.name}</span>
                </div>
              ))}
              <div className="float-hint">悬浮快捷入口</div>
            </div>
            <h4>🎯 悬浮快捷入口</h4>
            <p>类似 iOS 控制中心按钮</p>
          </div>

          {/* 场景D：消息气泡 */}
          <div className="scene-card">
            <div className="scene-preview scene-chat">
              <div className="scene-bg chat-bg"></div>
              <div className="chat-bubble chat-bubble-left">
                你好！这个效果怎么样？😊
              </div>
              <div className="chat-bubble chat-bubble-right">
                太棒了！非常漂亮 ✨
              </div>
              <div className="chat-input-bar">
                <span>输入消息...</span>
                <span className="send-btn">发送</span>
              </div>
              <div className="chat-hint">聊天输入框</div>
            </div>
            <h4>💬 聊天输入栏</h4>
            <p>半透明模糊输入区域</p>
          </div>
        </div>
      </section>

      {/* ====== 核心代码展示 ====== */}
      <section className="code-showcase">
        <h4>🔧 核心 CSS</h4>
        <div className="code-tabs">
          <pre><b>/* 基础用法 */</b>{`
.glass-panel {
  background: rgba(255,255,255, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);  /* Safari */
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.3);
}`}</pre>
          <pre><b>/* 组合用法 */</b>{`
.glass-strong {
  background: rgba(255,255,255, 0.45);
  backdrop-filter:
    blur(20px)
    saturate(150%)
    brightness(1.05);
}`}</pre>
        </div>
        <p style={{ color: '#aaa', fontSize: 12, marginTop: 8 }}>
          💡 提示：<code>backdrop-filter</code> 只对元素<strong>背后</strong>的内容生效，
          必须搭配半透明 <code>background</code> 才能看到效果
        </p>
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

        .glass-section {
          margin-bottom: 28px;
        }
        .section-title {
          font-size: 15px;
          color: #444;
          margin-bottom: 10px;
          padding-left: 8px;
          border-left: 3px solid #667eea;
        }

        /* ====== 预览区 ====== */
        .preview-area {
          position: relative;
          height: 260px;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 16px;
        }

        /* 背景装饰 */
        .bg-decorations {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(30px);
          animation: blob-float 8s ease-in-out infinite;
        }
        .blob-1 {
          width: 160px; height: 160px; background: #FF6B6B; top: -20px; left: -20px;
          animation-delay: 0s;
        }
        .blob-2 {
          width: 140px; height: 140px; background: #4ECDC4; bottom: -10px; right: 20%;
          animation-delay: -2s;
        }
        .blob-3 {
          width: 120px; height: 120px; background: #a29bfe; top: 30%; right: -10px;
          animation-delay: -4s;
        }
        .blob-4 {
          width: 100px; height: 100px; background: #FFEAA7; bottom: 20%; left: 30%;
          animation-delay: -6s;
        }
        @keyframes blob-float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(20px, -15px) scale(1.08); }
          66% { transform: translate(-10px, 10px) scale(0.95); }
        }
        .grid-pattern {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(102,126,234,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(102,126,234,0.08) 1px, transparent 1px);
          background-size: 30px 30px;
        }

        /* 毛玻璃面板 */
        .glass-panel {
          position: absolute;
          z-index: 1;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 70%;
          padding: 32px 24px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.35);
          box-shadow:
            0 8px 32px rgba(0,0,0,0.1),
            inset 0 1px 0 rgba(255,255,255,0.4);
          text-align: center;
        }
        .glass-panel h3 {
          font-size: 20px;
          color: #333;
          margin-bottom: 8px;
        }
        .glass-panel p {
          font-size: 13px;
          color: #666;
        }
        .current-value {
          margin-top: 12px !important;
          font-family: 'SF Mono', Monaco, monospace;
          font-size: 11px !important;
          color: #999;
          background: rgba(0,0,0,0.04);
          display: inline-block;
          padding: 4px 12px;
          border-radius: 8px;
        }

        /* 控制滑块 */
        .controls {
          background: #fafafa;
          border-radius: 12px;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .control-label {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          color: #555;
        }
        .control-label span:first-child {
          width: 110px;
          flex-shrink: 0;
        }
        .control-label input[type="range"] {
          flex: 1;
          accent-color: #667eea;
          cursor: pointer;
        }
        .value-badge {
          width: 52px;
          text-align: center;
          font-weight: 600;
          color: #667eea;
          font-size: 13px;
          background: #f0edff;
          padding: 2px 8px;
          border-radius: 6px;
        }

        /* ====== 场景网格 ====== */
        .scenes-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }
        @media (max-width: 600px) {
          .scenes-grid {
            grid-template-columns: 1fr;
          }
        }

        .scene-card h4 {
          font-size: 14px;
          color: #333;
          margin: 8px 0 4px;
        }
        .scene-card p {
          font-size: 12px;
          color: #999;
        }

        /* 场景通用 */
        .scene-preview {
          position: relative;
          height: 200px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #eee;
        }
        .scene-bg {
          position: absolute;
          inset: 0;
        }

        /* 场景A：导航栏 */
        .scene-nav .scene-bg {
          background: linear-gradient(135deg, #667eea, #764ba2);
        }
        .scene-nav .nav-hero-img {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 60%;
          background: linear-gradient(transparent, rgba(0,0,0,0.3));
        }
        .glass-navbar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(20px) saturate(150%);
          -webkit-backdrop-filter: blur(20px) saturate(150%);
          color: white;
          font-size: 14px;
        }
        .glass-nav-title {
          font-weight: 600;
        }
        .glass-nav-hint {
          position: absolute;
          bottom: 8px;
          right: 10px;
          background: rgba(0,0,0,0.45);
          backdrop-filter: blur(8px);
          color: white;
          font-size: 10px;
          padding: 3px 8px;
          border-radius: 8px;
        }

        /* 场景B：底部弹出 */
        .scene-sheet .sheet-bg {
          background: linear-gradient(#f5f5f5, #e8e8e8);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sheet-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 20px;
        }
        .sheet-row {
          display: flex;
          align-items: center;
          gap: 10px;
          background: white;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 13px;
        }
        .sheet-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
        }
        .glass-sheet {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 2;
          background: rgba(255,255,255,0.72);
          backdrop-filter: blur(24px) saturate(140%);
          -webkit-backdrop-filter: blur(24px) saturate(140%);
          border-radius: 20px 20px 0 0;
          padding: 10px 20px 24px;
          box-shadow: 0 -4px 30px rgba(0,0,0,0.1);
        }
        .sheet-handle {
          width: 36px;
          height: 4px;
          background: #ddd;
          border-radius: 2px;
          margin: 0 auto 14px;
        }
        .sheet-options {
          display: flex;
          justify-content: space-around;
        }
        .sheet-opt {
          text-align: center;
          font-size: 13px;
          color: #007aff;
          padding: 8px 16px;
          cursor: pointer;
          border-radius: 10px;
          transition: background 0.2s;
        }
        .sheet-opt:hover {
          background: rgba(0,122,255,0.08);
        }
        .sheet-hint {
          position: absolute;
          top: 8px;
          right: 8px;
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(6px);
          color: white;
          font-size: 10px;
          padding: 3px 8px;
          border-radius: 8px;
        }

        /* 场景C：悬浮 */
        .scene-float .float-bg {
          background: linear-gradient(135deg, #ffecd2, #fcb69f);
        }
        .float-chip {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          background: rgba(255,255,255,0.55);
          backdrop-filter: blur(16px) saturate(130%);
          -webkit-backdrop-filter: blur(16px) saturate(130%);
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.4);
          box-shadow: 0 4px 16px rgba(0,0,0,0.1);
          font-size: 13px;
          color: #333;
          animation: chip-pop 0.4s ease-out both;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .float-chip:hover {
          transform: scale(1.06);
          box-shadow: 0 6px 24px rgba(0,0,0,0.15);
        }
        @keyframes chip-pop {
          from { opacity: 0; transform: scale(0.7); }
          to { opacity: 1; transform: scale(1); }
        }
        .chip-label {
          font-size: 12px;
          white-space: nowrap;
        }
        .float-hint {
          position: absolute;
          bottom: 8px;
          left: 8px;
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(6px);
          color: white;
          font-size: 10px;
          padding: 3px 8px;
          border-radius: 8px;
        }

        /* 场景D：聊天 */
        .scene-chat .chat-bg {
          background: linear-gradient(180deg, #d4fc79 0%, #96e6a1 100%);
        }
        .chat-bubble {
          position: absolute;
          z-index: 1;
          max-width: 70%;
          padding: 10px 14px;
          border-radius: 14px;
          font-size: 13px;
          line-height: 1.5;
        }
        .chat-bubble-left {
          top: 30px;
          left: 12px;
          background: rgba(255,255,255,0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom-left-radius: 4px;
        }
        .chat-bubble-right {
          top: 80px;
          right: 12px;
          background: rgba(255,255,255,0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom-right-radius: 4px;
        }
        .chat-input-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          background: rgba(255,255,255,0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-top: 1px solid rgba(255,255,255,0.3);
          font-size: 13px;
          color: #999;
        }
        .send-btn {
          color: #07c160;
          font-weight: 600;
          cursor: pointer;
        }
        .chat-hint {
          position: absolute;
          top: 8px;
          right: 8px;
          background: rgba(0,0,0,0.35);
          backdrop-filter: blur(6px);
          color: white;
          font-size: 10px;
          padding: 3px 8px;
          border-radius: 8px;
        }

        /* 代码展示 */
        .code-showcase {
          background: #1e1e2e;
          border-radius: 12px;
          padding: 16px;
          margin-top: 4px;
        }
        .code-showcase h4 {
          color: #cdd6f4;
          font-size: 14px;
          margin-bottom: 12px;
        }
        .code-tabs {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .code-tabs pre {
          color: #a6adc8;
          font-family: 'SF Mono', Monaco, monospace;
          font-size: 12px;
          line-height: 1.6;
          white-space: pre-wrap;
          background: rgba(255,255,255,0.04);
          padding: 12px;
          border-radius: 8px;
        }
        .code-tabs b {
          color: #89b4fa;
        }
      `}</style>
    </div>
  );
};

export default BackdropFilterExample;
