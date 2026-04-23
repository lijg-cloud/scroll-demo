import { useState, useRef, useEffect } from "react";
import VantExample from "../examples/VantExample";
import IntersectionObserverExample from "../examples/IntersectionObserverExample";
import LozadExample from "../examples/LozadExample";
import ScrollSnapExample from "../examples/ScrollSnapExample";
import BackdropFilterExample from "../examples/BackdropFilterExample";
import AntdMobileExample from "../examples/AntdMobileExample";
import "./Projects.css";

type TabType = "vant" | "observer" | "lozad" | "snap" | "glass" | "antd";

const tabs: { key: TabType; label: string; icon: string; desc: string }[] = [
  {
    key: "antd",
    label: "Antd Mobile",
    icon: "📱",
    desc: "Antd Mobile List 组件实现滚动加载功能",
  },
  {
    key: "vant",
    label: "Vant List",
    icon: "📦",
    desc: "模拟 Vant List 组件 API：loading / finished / onLoad 状态机模式",
  },
  {
    key: "observer",
    label: "IntersectionObserver",
    icon: "🔍",
    desc: "useInView Hook 监控底部哨兵元素进入视口自动触发加载",
  },
  {
    key: "lozad",
    label: "Lozad.js",
    icon: "🖼️",
    desc: "图片懒加载 + shimmer 占位动画 + 滚动触底加载",
  },
  {
    key: "snap",
    label: "Scroll Snap",
    icon: "🎯",
    desc: "纯 CSS scroll-snap 实现轮播吸附，零 JS 依赖",
  },
  {
    key: "glass",
    label: "Backdrop Filter",
    icon: "💎",
    desc: "backdrop-filter blur 毛玻璃效果，实时调参 + 多场景演示",
  },
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState<TabType>("antd");
  const leftRef = useRef<HTMLDivElement>(null);

  const renderContent = () => {
    switch (activeTab) {
      case "vant":
        return <VantExample />;
      case "observer":
        return <IntersectionObserverExample />;
      case "lozad":
        return <LozadExample />;
      case "antd":
        return <AntdMobileExample />;
      case "snap":
        return <ScrollSnapExample />;
      case "glass":
        return <BackdropFilterExample />;
      default:
        return <VantExample />;
    }
  };

  return (
    <div className="page-projects">
      {/* 电脑端：左侧固定宽度列表 */}
      <div className="projects-left" ref={leftRef}>
        <div className="projects-left-header">
          <h3>项目列表</h3>
        </div>
        <div className="projects-left-list">
          {tabs.map((tab) => (
            <div
              key={tab.key}
              data-id={tab.key}
              className={`projects-left-item ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <span className="projects-left-item-icon">{tab.icon}</span>
              <span className="projects-left-item-name">{tab.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 手机端：顶部横滑选项 */}
      <div className="projects-mobile-header">
        <div className="projects-mobile-tabs">
          {tabs.map((tab) => (
            <div
              key={tab.key}
              className={`projects-mobile-tab ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <span className="projects-mobile-tab-icon">{tab.icon}</span>
              <span className="projects-mobile-tab-label">{tab.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 内容区 */}
      <div className="projects-content">{renderContent()}</div>
    </div>
  );
}
