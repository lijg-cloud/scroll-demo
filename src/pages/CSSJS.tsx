import { useState, useRef, useEffect } from "react";
import "./CSSJS.css";
import CodeBlock from "../components/CodeBlock";

interface KnowledgePoint {
  id: string;
  name: string;
  desc: string;
  category: string;
  code: string;
  demo?: React.ReactNode;
}

function DialogDemo() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleOpen = () => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
    }
  };

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  return (
    <div className="demo-container">
      <dialog
        ref={dialogRef}
        onClick={handleBackdropClick}
        style={{
          borderRadius: "12px",
          border: "none",
          padding: "24px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          maxWidth: "400px",
          position: "fixed",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <h3 style={{ margin: "0 0 16px 0", color: "#333" }}>原生对话框</h3>
        <p style={{ margin: "0 0 20px 0", color: "#666", lineHeight: "1.6" }}>
          这是使用 HTML5 dialog 元素创建的原生模态对话框。
        </p>
        <button
          onClick={handleClose}
          style={{
            padding: "8px 20px",
            background: "#667eea",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          关闭
        </button>
      </dialog>
      <button
        onClick={handleOpen}
        style={{
          padding: "10px 24px",
          background: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        打开对话框
      </button>
    </div>
  );
}

const knowledgePoints: KnowledgePoint[] = [
  {
    id: "center-horizontal-vertical",
    name: "水平垂直居中（3种常用方案）",
    desc: "三种常用的水平垂直居中方案，包括flex布局、定位+transform、grid布局。",
    category: "CSS",
    code: `/* 方案1：flex布局（最常用，简洁易记） */
.parent {
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  height: 100vh; /* 父容器必须有高度，否则垂直居中无效 */
}
.child {
  /* 无需额外样式 */
}

/* 方案2：定位 + transform（兼容旧浏览器） */
.parent {
  position: relative;
  height: 100vh;
}
.child {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); /* 抵消自身宽高的一半 */
}

/* 方案3：grid布局（简洁，适合单元素居中） */
.parent {
  display: grid;
  place-items: center; /* 同时实现水平+垂直居中 */
  height: 100vh;
}`,
    demo: (
      <div className="demo-container">
        <h4>方案1: Flex布局</h4>
        <div className="demo-box demo-flex">
          <div className="demo-child">居中元素</div>
        </div>
        <h4>方案2: 定位 + Transform</h4>
        <div className="demo-box demo-position">
          <div className="demo-child">居中元素</div>
        </div>
        <h4>方案3: Grid布局</h4>
        <div className="demo-box demo-grid">
          <div className="demo-child">居中元素</div>
        </div>
      </div>
    ),
  },
  {
    id: "flying-wing-layout",
    name: "双飞翼布局（三栏自适应，经典面试题）",
    desc: "经典三栏布局，左右固定宽度，中间自适应宽度。",
    category: "CSS",
    code: `<!-- HTML结构 -->
<div class="container">
  <div class="middle">中间栏（自适应）</div>
  <div class="left">左栏（固定200px）</div>
  <div class="right">右栏（固定200px）</div>
</div>

<!-- CSS样式 -->
.container {
  padding-left: 200px;
  padding-right: 200px;
}

.middle {
  float: left;
  width: 100%;
  height: 200px;
  background: #ccc;
}

.left {
  float: left;
  width: 200px;
  height: 200px;
  margin-left: -100%;
  position: relative;
  left: -200px;
  background: #f66;
}

.right {
  float: left;
  width: 200px;
  height: 200px;
  margin-left: -200px;
  position: relative;
  right: -200px;
  background: #6f6;
}`,
    demo: (
      <div className="demo-container">
        <h4>双飞翼布局效果</h4>
        <div className="flying-wing-container">
          <div className="flying-wing-middle">中间栏（自适应）</div>
          <div className="flying-wing-left">左栏（固定200px）</div>
          <div className="flying-wing-right">右栏（固定200px）</div>
        </div>
      </div>
    ),
  },
  {
    id: "box-model",
    name: "盒模型",
    desc: "CSS盒模型核心考点：content-box（标准）vs border-box（IE模型）。",
    category: "CSS",
    code: `/* 盒模型 */
/* content-box（标准，width=内容宽） */
.element {
  box-sizing: content-box;
  width: 100px; /* 仅内容宽度 */
  padding: 10px; /* 会增加总宽度 */
  border: 2px solid black; /* 会增加总宽度 */
  /* 总宽度 = 100 + 20 + 4 = 124px */
}

/* border-box（IE模型，width=内容+padding+border） */
.element {
  box-sizing: border-box;
  width: 100px; /* 包含内容、padding、border */
  padding: 10px;
  border: 2px solid black;
  /* 总宽度 = 100px（内容宽度变为74px） */
}`,
    demo: (
      <div className="demo-container">
        <h4>content-box（标准盒模型）</h4>
        <div className="box-model-content-box">
          <span>width: 100px, padding: 10px, border: 2px</span>
        </div>
        <h4>border-box（IE盒模型）</h4>
        <div className="box-model-border-box">
          <span>width: 100px, padding: 10px, border: 2px</span>
        </div>
      </div>
    ),
  },
  {
    id: "selector-priority",
    name: "选择器优先级",
    desc: "CSS选择器优先级规则：!important > 内联样式 > ID选择器 > 类/伪类 > 元素选择器。",
    category: "CSS",
    code: `/* 选择器优先级（从高到低） */
/* !important（最高） */
.text {
  color: red !important;
}

/* 内联样式 */
<div style="color: blue;">文字</div>

/* ID选择器 */
#header {
  color: green;
}

/* 类/伪类选择器 */
.header {
  color: orange;
}

/* 元素选择器 */
div {
  color: purple;
}

/* 优先级：!important > 内联 > ID > 类/伪类 > 元素 */`,
  },
  {
    id: "display-property",
    name: "display属性",
    desc: "display属性核心考点：none（隐藏不占位）、visibility:hidden（隐藏占位）、inline、block、inline-block。",
    category: "CSS",
    code: `/* display属性值 */

/* none：隐藏，不占位置 */
.hidden {
  display: none;
}

/* visibility:hidden：隐藏，占位置 */
.invisible {
  visibility: hidden;
}

/* inline：不独占一行，不能设宽高 */
.inline {
  display: inline;
}

/* block：独占一行，可设宽高 */
.block {
  display: block;
}

/* inline-block：兼具两者，可设宽高且不独占一行 */
.inline-block {
  display: inline-block;
}`,
    demo: (
      <div className="demo-container">
        <h4>display: block（独占一行）</h4>
        <div className="demo-block">块级元素1</div>
        <div className="demo-block">块级元素2</div>
        <h4>display: inline-block（不独占一行）</h4>
        <div className="demo-inline-block">内联块元素1</div>
        <div className="demo-inline-block">内联块元素2</div>
        <div className="demo-inline-block">内联块元素3</div>
      </div>
    ),
  },
  {
    id: "position",
    name: "定位",
    desc: "position属性核心考点：static（默认）、relative（相对自身）、absolute（绝对定位）、fixed（固定定位）。",
    category: "CSS",
    code: `/* 定位（position） */

/* static：默认，不能用top/left */
.static {
  position: static;
}

/* relative：相对自身，占文档流 */
.relative {
  position: relative;
  top: 10px;
  left: 10px;
}

/* absolute：绝对定位，脱离文档流，相对于最近定位父级 */
.absolute {
  position: absolute;
  top: 0;
  left: 0;
}

/* fixed：固定定位，相对于视口，不随滚动移动 */
.fixed {
  position: fixed;
  top: 0;
  right: 0;
}`,
    demo: (
      <div className="demo-container">
        <h4>relative定位（相对自身）</h4>
        <div className="position-demo-box">
          <div className="position-relative">相对定位</div>
        </div>
        <h4>absolute定位（相对于父级）</h4>
        <div className="position-demo-box position-parent">
          <div className="position-absolute">绝对定位</div>
        </div>
      </div>
    ),
  },
  {
    id: "flex-core",
    name: "Flex核心",
    desc: "Flexbox核心属性：justify-content（主轴对齐）、align-items（交叉轴对齐）、flex:1（占满剩余空间）。",
    category: "CSS",
    code: `.container {
  display: flex;
  
  /* 主轴对齐 */
  justify-content: flex-start; /* flex-start, center, flex-end, space-between, space-around, space-evenly */
  
  /* 交叉轴对齐 */
  align-items: stretch; /* stretch, center, flex-start, flex-end, baseline */
  
  /* 方向 */
  flex-direction: row; /* row, column, row-reverse, column-reverse */
  
  /* 换行 */
  flex-wrap: nowrap; /* nowrap, wrap, wrap-reverse */
}

.item {
  /* 占满剩余空间 */
  flex: 1;
  
  /* 单独对齐 */
  align-self: auto; /* auto, flex-start, flex-end, center, baseline, stretch */
}`,
    demo: (
      <div className="demo-container">
        <h4>justify-content: center（水平居中）</h4>
        <div className="flex-demo flex-center">
          <div className="flex-item">2</div>
        </div>
        <h4>justify-content: space-between（两端对齐）</h4>
        <div className="flex-demo flex-between">
          <div className="flex-item">1</div>
          <div className="flex-item">2</div>
        </div>
        <h4>align-items: center（垂直居中）</h4>
        <div className="flex-demo flex-align-center">
          <div className="flex-item">1</div>
          <div className="flex-item">2</div>
        </div>
      </div>
    ),
  },
  {
    id: "grid-core",
    name: "Grid核心",
    desc: "CSS Grid核心属性：grid-template-columns、grid-template-rows、gap、grid-template-areas。",
    category: "CSS",
    code: `.container {
  display: grid;
  
  /* 定义列和行 */
  grid-template-columns: 1fr 2fr 1fr; /* 或 repeat(3, 1fr) */
  grid-template-rows: auto 1fr auto;
  
  /* 间距 */
  gap: 20px; /* 或 grid-gap */
  column-gap: 10px;
  row-gap: 15px;
  
  /* 网格区域 */
  grid-template-areas: 
    "header header header"
    "sidebar main aside"
    "footer footer footer";
}

.item {
  /* 定位元素 */
  grid-column: 1 / 3; /* 从第1列到第3列 */
  grid-row: 2; /* 第2行 */
  
  /* 命名区域 */
  grid-area: header;
  
  /* 对齐 */
  justify-self: center; /* 网格单元格内对齐 */
  align-self: center;
}`,
    demo: (
      <div className="demo-container">
        <h4>Grid基础布局（3列）</h4>
        <div className="grid-demo">
          <div className="grid-item">1</div>
          <div className="grid-item">2</div>
          <div className="grid-item">3</div>
          <div className="grid-item">4</div>
          <div className="grid-item">5</div>
          <div className="grid-item">6</div>
          <div className="grid-item">7</div>
          <div className="grid-item">8</div>
          <div className="grid-item">9</div>
        </div>
      </div>
    ),
  },
  {
    id: "gap-property",
    name: "gap",
    desc: "gap属性用于设置flex和grid容器中项目之间的间距。",
    category: "CSS",
    code: `/* gap属性 */

/* Grid */
.grid-container {
  display: grid;
  gap: 20px; /* 等同于 grid-gap */
  column-gap: 10px;
  row-gap: 15px;
}

/* Flexbox（现代浏览器） */
.flex-container {
  display: flex;
  gap: 15px;
  column-gap: 10px;
  row-gap: 5px;
}

/* 多值 */
.container {
  gap: 10px 20px; /* row-gap column-gap */
}`,
    demo: (
      <div className="demo-container">
        <h4>gap: 10px（Flex）</h4>
        <div className="gap-demo">
          <div className="gap-item">1</div>
          <div className="gap-item">2</div>
          <div className="gap-item">3</div>
        </div>
        <h4>gap: 15px（Grid）</h4>
        <div className="gap-demo gap-grid">
          <div className="gap-item">1</div>
          <div className="gap-item">2</div>
          <div className="gap-item">3</div>
        </div>
      </div>
    ),
  },
  {
    id: "inset-property",
    name: "inset",
    desc: "inset是top、right、bottom、left的简写属性。",
    category: "CSS",
    code: `/* inset属性 */

/* 传统写法 */
.traditional {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

/* 使用inset简写 */
.modern {
  position: absolute;
  inset: 0; /* 等同于 top: 0; right: 0; bottom: 0; left: 0; */
}

/* 不同值 */
.center {
  position: absolute;
  inset: 10px 20px; /* top/bottom: 10px, left/right: 20px */
}

.custom {
  position: absolute;
  inset: 10px 20px 30px 40px; /* top: 10px, right: 20px, bottom: 30px, left: 40px */
}`,
    demo: (
      <div className="demo-container">
        <h4>inset: 10px（四边相同）</h4>
        <div className="inset-demo">
          <div className="inset-child">inset: 10px</div>
        </div>
        <h4>inset: 10px 20px（上下10px，左右20px）</h4>
        <div className="inset-demo">
          <div className="inset-child inset-custom">inset: 10px 20px</div>
        </div>
      </div>
    ),
  },
  {
    id: "float",
    name: "浮动",
    desc: "float属性使元素脱离文档流，需要清除浮动：clear:both、overflow:hidden、::after伪元素。",
    category: "CSS",
    code: `/* 浮动 */

.left {
  float: left;
  width: 200px;
}

.right {
  float: right;
  width: 200px;
}

/* 清除浮动方法 */

/* 方法1：clear属性 */
.clearfix {
  clear: both; /* left, right, both, none */
}

/* 方法2：overflow hidden */
.container {
  overflow: hidden; /* 创建块级格式化上下文 */
}

/* 方法3：现代clearfix */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}`,
    demo: (
      <div className="demo-container">
        <h4>float: left</h4>
        <div className="float-demo clearfix">
          <div className="float-left">左浮动</div>
          <div className="float-right">右浮动</div>
          <div className="float-content">
            内容内容内容内容内容内容内容内容内容内容内容内容
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "responsive-basics",
    name: "响应式基础",
    desc: "媒体查询@media实现响应式设计，常用断点：768px（平板）、480px（手机）。",
    category: "CSS",
    code: `/* 响应式设计 */

/* 基础样式 */
.container {
  width: 1200px;
  margin: 0 auto;
}

/* 平板样式 */
@media (max-width: 768px) {
  .container {
    width: 100%;
    padding: 0 20px;
  }
}

/* 手机样式 */
@media (max-width: 480px) {
  .container {
    padding: 0 10px;
  }
  
  .column {
    width: 100%;
  }
}

/* 常用断点 */
/* 手机：320px - 480px */
/* 平板：481px - 768px */
/* 桌面：769px - 1024px */
/* 大屏：1025px+ */`,
  },
  {
    id: "aspect-ratio",
    name: "aspect-ratio",
    desc: "CSS aspect-ratio属性用于保持元素的宽高比。",
    category: "CSS",
    code: `/* aspect-ratio属性 */

/* 正方形 */
.square {
  width: 200px;
  aspect-ratio: 1; /* 1:1比例 */
}

/* 16:9视频 */
.video {
  width: 100%;
  aspect-ratio: 16 / 9;
}

/* 4:3图片 */
.image {
  width: 300px;
  aspect-ratio: 4 / 3;
}

/* 配合object-fit */
.img-container {
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
}

.img-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}`,
    demo: (
      <div className="demo-container">
        <h4>aspect-ratio: 1（正方形）</h4>
        <div className="aspect-demo aspect-square">
          <span>1:1</span>
        </div>
        <h4>aspect-ratio: 16/9（视频比例）</h4>
        <div className="aspect-demo aspect-video">
          <span>16:9</span>
        </div>
        <h4>aspect-ratio: 4/3（图片比例）</h4>
        <div className="aspect-demo aspect-image">
          <span>4:3</span>
        </div>
      </div>
    ),
  },
  {
    id: "intersection-observer",
    name: "IntersectionObserver",
    desc: "IntersectionObserver API用于检测元素是否进入视口，常用于懒加载、无限滚动等场景。",
    category: "JavaScript",
    code: `// Intersection Observer API

// 基础用法
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log('元素可见:', entry.target);
      // 开始动画、加载懒内容等
    } else {
      console.log('元素不可见:', entry.target);
    }
  });
}, {
  threshold: 0.5, // 50%可见
  rootMargin: '10px' // 根元素边距
});

// 观察元素
const element = document.querySelector('.target');
observer.observe(element);

// 懒加载图片
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('lazy');
      imageObserver.unobserve(img);
    }
  });
});

// 无限滚动示例
const loadMoreObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      loadMoreContent();
    }
  });
}, { threshold: 0.1 });

loadMoreObserver.observe(document.querySelector('.load-more-trigger'));`,
  },
  {
    id: "resize-observer",
    name: "ResizeObserver",
    desc: "ResizeObserver API用于检测元素尺寸变化，常用于响应式布局、图表自适应等场景。",
    category: "JavaScript",
    code: `// Resize Observer API

// 基础用法
const resizeObserver = new ResizeObserver((entries) => {
  entries.forEach(entry => {
    const { width, height } = entry.contentRect;
    console.log(\`元素大小变化: \${width}px x \${height}px\`);
    
    // 响应尺寸变化
    if (width < 768) {
      entry.target.classList.add('mobile-layout');
    } else {
      entry.target.classList.remove('mobile-layout');
    }
  });
});

// 观察元素
const element = document.querySelector('.responsive-container');
resizeObserver.observe(element);

// 响应式字体
const textObserver = new ResizeObserver((entries) => {
  entries.forEach(entry => {
    const width = entry.contentRect.width;
    const fontSize = Math.max(12, Math.min(24, width / 40));
    entry.target.style.fontSize = \`\${fontSize}px\`;
  });
});

// 图表自适应
const chartObserver = new ResizeObserver((entries) => {
  entries.forEach(entry => {
    const { width, height } = entry.contentRect;
    myChart.resize(width, height);
  });
});

// 停止观察
resizeObserver.unobserve(element);
resizeObserver.disconnect(); // 停止所有观察`,
  },
  {
    id: "scroll-into-view",
    name: "scrollIntoView",
    desc: "Element.scrollIntoView()方法用于平滑滚动到指定元素。",
    category: "JavaScript",
    code: `// Element.scrollIntoView()

// 基础用法
document.querySelector('#section2').scrollIntoView();

// 平滑滚动
document.querySelector('#target').scrollIntoView({
  behavior: 'smooth',
  block: 'start', // 'start', 'center', 'end', 'nearest'
  inline: 'nearest' // 'start', 'center', 'end', 'nearest'
});

// 滚动到顶部
document.querySelector('#header').scrollIntoView({
  behavior: 'smooth',
  block: 'start'
});

// 滚动到中心
document.querySelector('.card').scrollIntoView({
  behavior: 'smooth',
  block: 'center'
});

// 表单验证 - 滚动到第一个错误
function scrollToFirstError() {
  const firstError = document.querySelector('.error-field');
  if (firstError) {
    firstError.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
    firstError.focus();
  }
}

// 目录导航
document.querySelectorAll('[data-scroll-to]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.dataset.scrollTo;
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});`,
  },
  {
    id: "dialog-element",
    name: "dialog原生弹窗",
    desc: "HTML5 dialog元素用于原生模态对话框，支持showModal()和show()方法。",
    category: "JavaScript",
    code: `<!-- HTML Dialog元素 -->
<dialog id="myDialog">
  <h2>对话框标题</h2>
  <p>对话框内容</p>
  <button id="closeDialog">关闭</button>
</dialog>

<button id="openDialog">打开对话框</button>

// JavaScript Dialog API
const dialog = document.getElementById('myDialog');
const openBtn = document.getElementById('openDialog');
const closeBtn = document.getElementById('closeDialog');

// 打开对话框（模态）
openBtn.addEventListener('click', () => {
  dialog.showModal(); // showModal()模态，show()非模态
});

// 关闭对话框
closeBtn.addEventListener('click', () => {
  dialog.close();
});

// 点击外部关闭
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) {
    dialog.close();
  }
});

// 关闭事件
dialog.addEventListener('close', () => {
  console.log('对话框已关闭');
  // 清理、重置表单等
});

// 检查是否打开
if (dialog.open) {
  console.log('对话框已打开');
}

// 返回值
const confirmDialog = document.getElementById('confirmDialog');
const confirmBtn = document.getElementById('confirmBtn');

confirmBtn.addEventListener('click', () => {
  if (confirmDialog.showModal()) {
    console.log('已确认');
  }
});

// 表单对话框
const formDialog = document.getElementById('formDialog');
const form = formDialog.querySelector('form');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formDialog.close('submitted');
});

formDialog.addEventListener('close', () => {
  if (formDialog.returnValue === 'submitted') {
    console.log('表单提交成功');
  }
});`,
    demo: <DialogDemo />,
  },
  {
    id: "show-picker",
    name: "showPicker原生输入框弹出",
    desc: "showPicker()方法用于原生弹出日期、颜色、文件、时间选择器。",
    category: "JavaScript",
    code: `// showPicker()方法

// 日期选择器
const dateInput = document.getElementById('dateInput');
const showDateBtn = document.getElementById('showDateBtn');

showDateBtn.addEventListener('click', async () => {
  try {
    await dateInput.showPicker(); // 打开原生日期选择器
  } catch (error) {
    console.error('打开日期选择器失败:', error);
    dateInput.focus();
    dateInput.showPicker?.();
  }
});

// 颜色选择器
const colorInput = document.getElementById('colorInput');
const showColorBtn = document.getElementById('showColorBtn');

showColorBtn.addEventListener('click', async () => {
  try {
    await colorInput.showPicker(); // 打开原生颜色选择器
  } catch (error) {
    console.error('打开颜色选择器失败:', error);
    colorInput.focus();
  }
});

// 文件选择器
const fileInput = document.getElementById('fileInput');
const showFileBtn = document.getElementById('showFileBtn');

showFileBtn.addEventListener('click', async () => {
  try {
    await fileInput.showPicker(); // 打开原生文件选择器
  } catch (error) {
    console.error('打开文件选择器失败:', error);
    fileInput.click(); // 降级方案
  }
});

// 时间选择器
const timeInput = document.getElementById('timeInput');
const showTimeBtn = document.getElementById('showTimeBtn');

showTimeBtn.addEventListener('click', async () => {
  try {
    await timeInput.showPicker(); // 打开原生时间选择器
  } catch (error) {
    console.error('打开时间选择器失败:', error);
    timeInput.focus();
  }
});

// 检查浏览器支持
if ('showPicker' in HTMLInputElement.prototype) {
  console.log('showPicker()支持');
} else {
  console.log('showPicker()不支持');
}

// 自定义按钮
document.querySelectorAll('[data-show-picker]').forEach(button => {
  button.addEventListener('click', async (e) => {
    const inputId = button.dataset.showPicker;
    const input = document.getElementById(inputId);
    
    if (input && 'showPicker' in input) {
      try {
        await input.showPicker();
      } catch (error) {
        input.focus();
      }
    }
  });
});

// HTML结构
/*
<input type="date" id="dateInput">
<button data-show-picker="dateInput">选择日期</button>

<input type="color" id="colorInput">
<button data-show-picker="colorInput">选择颜色</button>

<input type="file" id="fileInput">
<button data-show-picker="fileInput">选择文件</button>

<input type="time" id="timeInput">
<button data-show-picker="timeInput">选择时间</button>
*/`,
    demo: (
      <div className="demo-container">
        <h4>日期选择器</h4>
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <input
            type="date"
            id="demoDateInput"
            style={{
              padding: "8px 12px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          />
          <button
            id="demoDateBtn"
            style={{
              padding: "8px 16px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            选择日期
          </button>
        </div>
        <h4>颜色选择器</h4>
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <input
            type="color"
            id="demoColorInput"
            value="#667eea"
            style={{
              width: "60px",
              height: "40px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          />
          <button
            id="demoColorBtn"
            style={{
              padding: "8px 16px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            选择颜色
          </button>
        </div>
        <h4>时间选择器</h4>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <input
            type="time"
            id="demoTimeInput"
            style={{
              padding: "8px 12px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          />
          <button
            id="demoTimeBtn"
            style={{
              padding: "8px 16px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            选择时间
          </button>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const dateInput = document.getElementById('demoDateInput');
                const dateBtn = document.getElementById('demoDateBtn');
                const colorInput = document.getElementById('demoColorInput');
                const colorBtn = document.getElementById('demoColorBtn');
                const timeInput = document.getElementById('demoTimeInput');
                const timeBtn = document.getElementById('demoTimeBtn');

                dateBtn.addEventListener('click', async () => {
                  try {
                    await dateInput.showPicker();
                  } catch (error) {
                    dateInput.showPicker?.();
                  }
                });

                colorBtn.addEventListener('click', async () => {
                  try {
                    await colorInput.showPicker();
                  } catch (error) {
                    colorInput.showPicker?.();
                  }
                });

                timeBtn.addEventListener('click', async () => {
                  try {
                    await timeInput.showPicker();
                  } catch (error) {
                    timeInput.showPicker?.();
                  }
                });
              })();
            `,
          }}
        />
      </div>
    ),
  },
];

export default function CSSJS() {
  const [activeId, setActiveId] = useState<string>(knowledgePoints[0].id);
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

      for (let i = elements.length - 1; i >= 0; i--) {
        const [id, element] = elements[i];
        if (element) {
          const rect = element.getBoundingClientRect();
          const rightRect = rightRef.current!.getBoundingClientRect();
          const elementTop = rect.top - rightRect.top;

          if (elementTop - 100 <= 0) {
            setActiveId(id);
            setTimeout(() => {
              const leftElement = document.querySelector(
                `.cssjs-left-item[data-id="${id}"]`,
              );
              if (leftElement) {
                const leftList = document.querySelector(
                  ".cssjs-left-list",
                ) as HTMLElement;
                if (leftList) {
                  const leftRect = leftElement.getBoundingClientRect();
                  const listRect = leftList.getBoundingClientRect();
                  const scrollOffset =
                    leftRect.top -
                    listRect.top -
                    listRect.height / 2 +
                    leftElement.clientHeight / 2;
                  leftList.scrollTop += scrollOffset;
                }
              }
            }, 0);
            break;
          }
        }
      }
    };

    const rightElement = rightRef.current;
    if (rightElement) {
      rightElement.addEventListener("scroll", handleScroll);
      handleScroll();
      return () => rightElement.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div className="page-cssjs">
      {/* 左侧列表 */}
      <div className="cssjs-left" ref={leftRef}>
        <div className="cssjs-left-header">
          <h3>CSS/JS知识点</h3>
        </div>
        <div className="cssjs-left-list">
          {knowledgePoints.map((item) => (
            <div
              key={item.id}
              data-id={item.id}
              className={`cssjs-left-item ${activeId === item.id ? "active" : ""}`}
              onClick={() => handleLeftClick(item.id)}
            >
              <span className="cssjs-left-item-name">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 右侧内容 */}
      <div className="cssjs-right" ref={rightRef}>
        {/* 手机端：顶部横滑选项 */}
        <div className="cssjs-mobile-header">
          <div className="cssjs-mobile-tabs">
            {knowledgePoints.map((item) => (
              <div
                key={item.id}
                className={`cssjs-mobile-tab ${activeId === item.id ? "active" : ""}`}
                onClick={() => handleLeftClick(item.id)}
              >
                <span className="cssjs-mobile-tab-name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cssjs-right-content">
          {knowledgePoints.map((item) => (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              className="cssjs-item"
            >
              <h3 className="cssjs-item-title">{item.name}</h3>
              <div className="cssjs-item-desc">{item.desc}</div>

              {item.demo && <div className="cssjs-item-demo">{item.demo}</div>}

              <CodeBlock code={item.code} language="css" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
