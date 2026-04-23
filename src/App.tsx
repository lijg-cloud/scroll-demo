import { BrowserRouter, Routes, Route } from "react-router-dom";
import Projects from "./pages/Projects";
import Algorithm from "./pages/Algorithm";
import CSSJS from "./pages/CSSJS";
import Mine from "./pages/Mine";
import TabBar from "./components/TabBar";
import "./App.css";

document.title = "🚀 前端效果案例";

function App() {
  return (
    <div className="app-shell">
      {/* 路由内容区 */}
      <div className="route-content">
        <Routes>
          <Route path="/" element={<Projects />} />
          <Route path="/algorithm" element={<Algorithm />} />
          <Route path="/cssjs" element={<CSSJS />} />
          <Route path="/mine" element={<Mine />} />
        </Routes>
      </div>

      {/* 底部 TabBar */}
      <TabBar />
    </div>
  );
}

// 用 BrowserRouter 包裹（在 main.tsx 中使用）
export default function AppWithRouter() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
