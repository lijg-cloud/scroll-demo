import { useState, useRef, useEffect } from "react";
import "./Mine.css";

interface ProfileItem {
  id: string;
  name: string;
  desc?: string;
  render?: () => React.ReactNode;
}

const profileItems: ProfileItem[] = [
  {
    id: "project1",
    name: "最右一面",
    desc: "",
    render: () => {
      return (
        <div>
          <h2 style={{ textAlign: "left" }}>先问项目里的东西</h2>
          <h3 style={{ textAlign: "left" }}>
            我在东方甄选三年，主要是做东方甄选小程序相关的、和东方甄选H5相关的项目
          </h3>
          <p style={{ textAlign: "left" }}>
            1.
            其中，小程序我主要负责的是直播间相关需求，都是我独自开发的，包括直播间福袋、直播间送礼、直播间弹幕等功能，还有小程序视频图文，以及分享功能、会员中心、送礼功能等等
          </p>
          <br />
          <p style={{ textAlign: "left" }}>
            2.
            H5我主要负责的是东方甄选APP和小程序需要的中间页：入福袋记录、送礼记录等，还有app分享落地页、微信送礼功能分享等等
          </p>
          <br />
          <h2 style={{ textAlign: "left" }}>重点开发项目难点</h2>
          <h3 style={{ textAlign: "left" }}>一、直播间小黄车重构</h3>
          <p style={{ textAlign: "left", marginBottom: "8px" }}>
            最开始直播间打开小黄车，是直接全量返回商品数据，基本上每个直播间关联的商品就是200条，数据量很大，可能是为了更好实现腾讯
            im 处理所以最开始是这样设计的。腾讯 im
            长链接主要作用就是实时推送商品信息变化，比如商品讲解要放在第一位，商品排序变更要调换顺序这些操作。所以初版接口设计为了方便，就选择了全量返回。
          </p>
          <p style={{ textAlign: "left", marginBottom: "8px" }}>
            平时正常访问没什么影响，不过到了东方甄选第一次做会员直播的时候，那时候第一次直播间人数10万+，因为当天有比较多人优惠商品活动，免费送书、折扣商品等等，
            都是喊321上架的那种方式，这就导致很多用户在同一时间打开小黄车，直接把后端给打崩了。接口崩了，然后小黄车都展示了兜底页面。
          </p>
          <p style={{ textAlign: "left", marginBottom: "8px" }}>
            整体重构小黄车，第一步就是分页加载配合 im
            更新，因为小黄车列表是一个实时更新的列表，不是一直下滑滚动就行的，打个比方，用户分页请求只请求了第一页15条数据，这时候
            im
            通知，第20条商品要提升到第二条，这时候就要处理小黄车数据，还要再下拉请求时候也一并处理等等，所以这也可能是最开始初版直接全量返回的原因，就是不需要再处理任何请求相关的东西，只处理
            im 相关的。
          </p>
          <p style={{ textAlign: "left", marginBottom: "8px" }}>
            小黄车可配置化，尽量减少每一项商品的数据，提炼共有数据，这个是当时前后端
            app
            开发直播负责人一起对于数据讨论了很久，每一个商品都有很多标签，最开始就是每个商品有什么就直接返回，但其实很多标签、卖点这些都是相同的，比如5元券，会员价这些等等，我们就单独维护一个标签对象
            couponConfig，里面有整个小黄车用到的标签，然后再每一项里，只需要一个对应标签
            id，请求回来之后，我们在单独处理，这样全部数据处理之后，返回的大小还是减少了很多的，包括我们还做了样式可配置化，有一个接口单独维护了一份
            themeConfig，小黄车所有用到的样式，全部固定在这个配置里面，哪一个标签、标题、卖点这些，需要用什么样式，直接返回
            themeId，我们就直接用这个 themeId
            所返回的样式即可，在后续迭代中，这个配置作用就体现出来了，因为后续增加的几种样式，我们都不需要再开开发，只需要
            UI 出样式，然后后端返回新样式即可，我们本地也会配置一下兜底的样式。
          </p>
          <p style={{ textAlign: "left", marginBottom: "8px" }}>
            整体这一套重构下来，小黄车就非常的稳定了，基本没有在出过问题了
          </p>
        </div>
      );
    },
  },
  {
    id: "project2",
    name: "设置",
    desc: "应用设置和偏好",
  },
  {
    id: "project3",
    name: "收藏",
    desc: "收藏的内容",
  },
  {
    id: "project4",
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
      element.scrollIntoView({ behavior: "smooth", block: "start" });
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
        block: "start",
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
              {item.desc && <div className="mine-item-desc">{item.desc}</div>}
              {item.render && (
                <div className="mine-item-content">{item.render()}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
