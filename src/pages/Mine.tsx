import { useState, useRef, useEffect } from "react";
import "./Mine.css";

interface ProfileItem {
  id: string;
  name: string;
  desc: string;
  content?: React.ReactNode;
}

const profileItems: ProfileItem[] = [
  {
    id: "profile",
    name: "个人资料",
    desc: "查看和编辑个人信息",
  },
  {
    id: "settings",
    name: "设置",
    desc: "应用设置和偏好",
  },
  {
    id: "favorites",
    name: "收藏",
    desc: "收藏的内容",
  },
  {
    id: "history",
    name: "历史记录",
    desc: "浏览历史",
  },
];

export default function Mine() {
  const [activeId, setActiveId] = useState<string>(profileItems[0].id);
  const rightRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const handleLeftClick = (id: string) => {
    setActiveId(id);
    const element = itemRefs.current[id];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!rightRef.current) return;

      const elements = Object.entries(itemRefs.current);
      const scrollTop = rightRef.current.scrollTop;
      const containerHeight = rightRef.current.clientHeight;

      for (let i = elements.length - 1; i >= 0; i--) {
        const [id, element] = elements[i];
        if (!element) continue;

        const offsetTop = element.offsetTop;
        const offsetBottom = offsetTop + element.offsetHeight;

        if (
          scrollTop + containerHeight / 2 >= offsetTop &&
          scrollTop + containerHeight / 2 < offsetBottom
        ) {
          setActiveId(id);
          break;
        }
      }
    };

    const rightElement = rightRef.current;
    if (rightElement) {
      rightElement.addEventListener("scroll", handleScroll);
      return () => {
        rightElement.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  useEffect(() => {
    if (activeId && itemRefs.current[activeId]) {
      itemRefs.current[activeId].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [activeId]);

  return (
    <div className="page-mine">
      {/* 左侧列表 */}
      <div className="mine-left" ref={leftRef}>
        <div className="mine-left-header">
          <h3>我的</h3>
        </div>
        <div className="mine-left-list">
          {profileItems.map((item) => (
            <div
              key={item.id}
              data-id={item.id}
              className={`mine-left-item ${activeId === item.id ? "active" : ""}`}
              onClick={() => handleLeftClick(item.id)}
            >
              <span className="mine-left-item-name">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 右侧内容 */}
      <div className="mine-right" ref={rightRef}>
        {/* 手机端：顶部横滑选项 */}
        <div className="mine-mobile-header">
          <div className="mine-mobile-tabs">
            {profileItems.map((item) => (
              <div
                key={item.id}
                className={`mine-mobile-tab ${activeId === item.id ? "active" : ""}`}
                onClick={() => handleLeftClick(item.id)}
              >
                <span className="mine-mobile-tab-name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mine-right-content">
          {profileItems.map((item) => (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              className="mine-item"
            >
              <h3 className="mine-item-title">{item.name}</h3>
              <div className="mine-item-desc">{item.desc}</div>
              {item.content && (
                <div className="mine-item-content">{item.content}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
