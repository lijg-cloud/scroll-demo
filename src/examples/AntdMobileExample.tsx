import { useState } from "react";
import { List } from "antd-mobile";

const AntdMobileExample = () => {
  const [data, setData] = useState<number[]>(
    Array.from({ length: 20 }, (_, i) => i + 1),
  );
  const [loading, setLoading] = useState(false);
  const [finished, setFinished] = useState(false);

  const loadMore = async () => {
    if (loading || finished) return;

    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newData = Array.from({ length: 10 }, (_, i) => data.length + i + 1);
    setData([...data, ...newData]);
    setLoading(false);

    if (data.length >= 100) {
      setFinished(true);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const { scrollTop, scrollHeight, clientHeight } = target;

    if (
      scrollHeight - scrollTop - clientHeight < 100 &&
      !loading &&
      !finished
    ) {
      loadMore();
    }
  };

  return (
    <div
      className="antd-mobile-example"
      onScroll={handleScroll}
      style={{ height: "100%", overflowY: "auto" }}
    >
      <List mode="card">
        {data.map((item) => (
          <List.Item key={item}>
            <div className="list-item-content">
              <div className="list-item-title">项目 {item}</div>
              <div className="list-item-desc">
                这是 antd-mobile List 组件的第 {item} 项
              </div>
            </div>
          </List.Item>
        ))}
      </List>
      <div style={{ padding: "15px 0", textAlign: "center" }}>
        {loading ? "加载中..." : finished ? "没有更多数据了" : "上拉加载更多"}
      </div>
    </div>
  );
};

export default AntdMobileExample;
