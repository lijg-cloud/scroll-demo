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
  {
    id: "closure",
    name: "闭包",
    desc: "函数嵌套，内部函数访问外部函数的变量（私有变量）。作用：私有化变量、延长变量生命周期。风险：滥用会导致内存泄漏（需及时释放引用）。",
    category: "JavaScript",
    code: `// 闭包基础示例

// 示例1：私有化变量（最常见应用）
function createCounter() {
  let count = 0; // 私有变量，外部无法直接访问
  
  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount());  // 2
console.log(counter.count);       // undefined（无法直接访问私有变量）

// 示例2：延长变量生命周期
function outerFunction() {
  let outerVar = '外部变量';
  
  function innerFunction() {
    console.log(outerVar); // 访问外部函数的变量
  }
  
  return innerFunction;
}

const inner = outerFunction();
inner(); // '外部变量' - 即使outerFunction已执行完，outerVar仍被inner引用

// 示例3：闭包陷阱（常见面试题）
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // 输出 3, 3, 3（var是函数作用域）
  }, 100);
}

// 解决方案1：使用let（块级作用域）
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // 输出 0, 1, 2
  }, 100);
}

// 解决方案2：使用闭包
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(() => {
      console.log(j); // 输出 0, 1, 2
    }, 100);
  })(i);
}

// 示例4：函数柯里化（闭包应用）
function add(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log(add(1)(2)(3)); // 6

// 示例5：单例模式（闭包应用）
const singleton = (function() {
  let instance = null;
  
  function createInstance() {
    return {
      data: '单例数据',
      method() {
        console.log('单例方法');
      }
    };
  }
  
  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    }
  };
})();

const obj1 = singleton.getInstance();
const obj2 = singleton.getInstance();
console.log(obj1 === obj2); // true

// 示例6：内存泄漏风险及解决
function createLeak() {
  const bigData = new Array(1000000).fill('data');
  
  return function() {
    console.log('使用闭包');
    // 如果这里引用了bigData，会导致内存泄漏
  };
}

const leak = createLeak();
// 解决：及时释放引用
leak = null;`,
  },
  {
    id: "this-pointer",
    name: "this指向",
    desc: "普通函数：谁调用，this就指向谁。箭头函数：继承外层this，自身没有this（无法通过call/apply/bind修改）。全局环境：this指向window（浏览器）/ globalThis（Node）。事件绑定：this指向触发事件的DOM元素。",
    category: "JavaScript",
    code: `// this指向详解

// 1. 普通函数：谁调用，this指向谁
const obj = {
  name: '张三',
  sayName() {
    console.log(this.name);
  }
};

obj.sayName(); // '张三' - this指向obj

const fn = obj.sayName;
fn(); // undefined - this指向window（严格模式为undefined）

// 2. 箭头函数：继承外层this
const obj2 = {
  name: '李四',
  sayName: () => {
    console.log(this.name); // this继承自外层（window/globalThis）
  }
};

obj2.sayName(); // undefined - this不是obj2

// 箭头函数的正确用法
const obj3 = {
  name: '王五',
  init() {
    // 箭头函数继承外层this（即obj3）
    const sayName = () => {
      console.log(this.name); // '王五'
    };
    sayName();
  }
};

obj3.init();

// 3. 全局环境
console.log(this); // 浏览器：window，Node：globalThis
console.log(globalThis === this); // true

// 4. 事件绑定
const button = document.querySelector('button');
button.addEventListener('click', function() {
  console.log(this); // this指向button元素
});

button.addEventListener('click', () => {
  console.log(this); // this不指向button，继承外层this
});

// 5. call/apply/bind修改this
function greet(greeting) {
  console.log(\`\${greeting}, \${this.name}\`);
}

const person = { name: '赵六' };

greet.call(person, '你好'); // '你好, 赵六'
greet.apply(person, ['你好']); // '你好, 赵六'
const boundGreet = greet.bind(person);
boundGreet('你好'); // '你好, 赵六'

// 箭头函数无法通过call/apply/bind修改this
const arrowFn = () => {
  console.log(this.name);
};
arrowFn.call(person); // 仍继承外层this

// 6. 构造函数中的this
function Person(name) {
  this.name = name;
}

const p = new Person('钱七');
console.log(p.name); // '钱七' - this指向新创建的实例

// 7. 类中的this
class MyClass {
  constructor() {
    this.name = '孙八';
  }
  
  // 普通方法
  method1() {
    console.log(this.name); // this指向实例
  }
  
  // 箭头方法（推荐）
  method2 = () => {
    console.log(this.name); // this始终指向实例
  };
}

const obj = new MyClass();
const method1 = obj.method1;
const method2 = obj.method2;

method1(); // undefined - this丢失
method2(); // '孙八' - this正确

// 8. 数组方法中的this
const numbers = [1, 2, 3];
const obj4 = { multiplier: 10 };

const doubled = numbers.map(function(num) {
  return num * this.multiplier;
}, obj4);

console.log(doubled); // [10, 20, 30]

// 使用箭头函数更简洁
const doubled2 = numbers.map(num => num * obj4.multiplier);`,
  },
  {
    id: "call-apply-bind",
    name: "call / apply / bind 区别",
    desc: "共性：都能改变函数的this指向。call：参数逐个传递（例：fn.call(this, a, b, c)）。apply：参数以数组形式传递（例：fn.apply(this, [a, b, c])）。bind：返回新函数，不立即执行，需手动调用（例：const newFn = fn.bind(this); newFn()）。",
    category: "JavaScript",
    code: `// call / apply / bind 详解

// 基础用法
function greet(greeting, punctuation) {
  console.log(\`\${greeting}, \${this.name}\${punctuation}\`);
}

const person = { name: '张三' };

// call - 参数逐个传递
greet.call(person, '你好', '！'); // '你好, 张三！'

// apply - 参数以数组形式传递
greet.apply(person, ['你好', '！']); // '你好, 张三！'

// bind - 返回新函数，不立即执行
const boundGreet = greet.bind(person, '你好', '！');
boundGreet(); // '你好, 张三！'

// 实际应用场景

// 场景1：借用方法（使用call）
const numbers = [5, 6, 2, 3, 7];
const max = Math.max.apply(null, numbers); // 7
const min = Math.min.apply(null, numbers); // 2

// ES6展开运算符更简洁
const max2 = Math.max(...numbers);
const min2 = Math.min(...numbers);

// 场景2：类数组转数组（使用call）
function sum() {
  const args = Array.from(arguments); // ES6
  const args2 = Array.prototype.slice.call(arguments); // ES5
  const args3 = [].slice.call(arguments); // 简写
  return args.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2, 3, 4)); // 10

// 场景3：继承（使用call）
function Parent(name) {
  this.name = name;
}

function Child(name, age) {
  Parent.call(this, name); // 继承Parent属性
  this.age = age;
}

const child = new Child('李四', 18);
console.log(child.name); // '李四'

// 场景4：事件处理（使用bind）
class Button {
  constructor() {
    this.count = 0;
    this.button = document.querySelector('button');
    this.button.addEventListener('click', this.handleClick.bind(this));
  }
  
  handleClick() {
    this.count++;
    console.log(this.count); // 正确的this
  }
}

// 或使用箭头函数
class Button2 {
  constructor() {
    this.count = 0;
    this.button = document.querySelector('button');
    this.button.addEventListener('click', () => this.handleClick());
  }
  
  handleClick() {
    this.count++;
    console.log(this.count);
  }
}

// 场景5：偏函数（使用bind）
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);
const triple = multiply.bind(null, 3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

// 场景6：函数柯里化
function log(date, importance, message) {
  console.log(\`[\${date}] [\${importance}] \${message}\`);
}

// 创建偏函数
const logNow = log.bind(null, new Date().toISOString());
const logError = logNow.bind(null, 'ERROR');
const logInfo = logNow.bind(null, 'INFO');

logError('服务器错误');
logInfo('用户登录');

// 场景7：借用构造函数
function Animal(name) {
  this.name = name;
}

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

const dog = new Dog('旺财', '金毛');
console.log(dog.name); // '旺财'

// 性能对比
// call和apply立即执行，bind返回新函数
// call和apply性能相近，bind由于需要创建新函数，性能稍差

// 最佳实践
// - 需要立即执行：使用call或apply
// - 需要延迟执行或多次调用：使用bind
// - 参数是数组：使用apply或展开运算符
// - 参数逐个传递：使用call`,
  },
  {
    id: "prototype-chain",
    name: "原型与原型链",
    desc: "每个函数（构造函数）都有prototype（原型对象）。每个对象都有__proto__（隐式原型）。原型链：对象 → __proto__ → 构造函数.prototype → Object.prototype → null。",
    category: "JavaScript",
    code: `// 原型与原型链详解

// 1. prototype（显式原型）
function Person(name) {
  this.name = name;
}

// 每个函数都有prototype属性
console.log(Person.prototype); // Person {}

// prototype是构造函数创建的实例的原型对象
Person.prototype.sayName = function() {
  console.log(this.name);
};

const person1 = new Person('张三');
const person2 = new Person('李四');

person1.sayName(); // '张三'
person2.sayName(); // '李四'

// 2. __proto__（隐式原型）
console.log(person1.__proto__ === Person.prototype); // true
console.log(person2.__proto__ === Person.prototype); // true

// 3. 原型链
console.log(person1.__proto__ === Person.prototype); // true
console.log(Person.prototype.__proto__ === Object.prototype); // true
console.log(Object.prototype.__proto__ === null); // true

// 原型链查找：person1 → Person.prototype → Object.prototype → null
console.log(person1.toString()); // 来自Object.prototype

// 4. constructor属性
console.log(Person.prototype.constructor === Person); // true
console.log(person1.constructor === Person); // true（继承自原型）

// 5. 原型继承
function Animal(name) {
  this.name = name;
}

Animal.prototype.eat = function() {
  console.log(\`\${this.name} 正在吃东西\`);
};

function Dog(name, breed) {
  Animal.call(this, name); // 继承属性
  this.breed = breed;
}

// 继承方法（原型链继承）
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function() {
  console.log(\`\${this.name} 正在叫\`);
};

const dog = new Dog('旺财', '金毛');
dog.eat(); // '旺财 正在吃东西'
dog.bark(); // '旺财 正在叫'

// 6. 原型链上的属性查找
function Parent() {
  this.name = '父级';
}

Parent.prototype.age = 30;

function Child() {
  this.name = '子级';
}

Child.prototype = Object.create(Parent.prototype);
Child.prototype.constructor = Child;

const child = new Child();
console.log(child.name); // '子级'（自有属性）
console.log(child.age); // 30（来自原型链）

// 7. hasOwnProperty（检查自有属性）
console.log(child.hasOwnProperty('name')); // true
console.log(child.hasOwnProperty('age')); // false

// 8. in操作符（检查原型链）
console.log('name' in child); // true
console.log('age' in child); // true

// 9. Object.getPrototypeOf（获取原型）
console.log(Object.getPrototypeOf(child) === Child.prototype); // true

// 10. Object.setPrototypeOf（设置原型）
const obj = {};
Object.setPrototypeOf(obj, Parent.prototype);
console.log(obj.age); // 30

// 11. 原型链示意图
/*
person1 (实例)
  ↓ __proto__
Person.prototype (原型对象)
  ↓ __proto__
Object.prototype
  ↓ __proto__
null
*/

// 12. ES6 class的prototype
class PersonClass {
  constructor(name) {
    this.name = name;
  }
  
  sayName() {
    console.log(this.name);
  }
}

console.log(PersonClass.prototype); // PersonClass {}
console.log(typeof PersonClass); // 'function'
console.log(PersonClass.prototype.constructor === PersonClass); // true

// 13. 静态方法（在构造函数上，不在原型上）
class MyClass {
  static staticMethod() {
    console.log('静态方法');
  }
  
  instanceMethod() {
    console.log('实例方法');
  }
}

MyClass.staticMethod(); // '静态方法'
const instance = new MyClass();
instance.instanceMethod(); // '实例方法'
// instance.staticMethod(); // 报错

// 14. 原型链的性能考虑
// 避免在原型上添加过多属性，影响查找性能
// 频繁访问的属性应放在实例上，而非原型上

// 15. 原型污染
Object.prototype.polluted = true;
console.log({}.polluted); // true（所有对象都有此属性）

// 检测原型污染
console.log({}.hasOwnProperty('polluted')); // false（原型上的属性）`,
  },
  {
    id: "scope-chain",
    name: "作用域 & 作用域链",
    desc: "作用域类型：全局作用域、函数作用域、块级作用域（let/const）。作用域链：变量查找时，先在当前作用域找，找不到就向上一层找，直到全局作用域。",
    category: "JavaScript",
    code: `// 作用域与作用域链详解

// 1. 全局作用域
const globalVar = '全局变量';

function testScope() {
  console.log(globalVar); // 可以访问全局变量
}

testScope(); // '全局变量'

// 2. 函数作用域
function outer() {
  const outerVar = '外部函数变量';
  
  function inner() {
    const innerVar = '内部函数变量';
    console.log(outerVar); // 可以访问外层函数变量
    console.log(innerVar); // 可以访问当前函数变量
  }
  
  inner();
  // console.log(innerVar); // 报错：无法访问内层函数变量
}

outer();

// 3. 块级作用域（let/const）
{
  let blockVar = '块级变量';
  const blockConst = '块级常量';
  console.log(blockVar); // '块级变量'
}
// console.log(blockVar); // 报错：块外无法访问

// var没有块级作用域
{
  var varBlock = 'var变量';
}
console.log(varBlock); // 'var变量'（可以访问）

// 4. 作用域链
const a = 1;

function outer2() {
  const b = 2;
  
  function inner2() {
    const c = 3;
    console.log(a); // 查找链：inner2 → outer2 → 全局
    console.log(b); // 查找链：inner2 → outer2
    console.log(c); // 查找链：inner2
  }
  
  inner2();
}

outer2();

// 5. 作用域链示例
const x = '全局x';

function level1() {
  const x = 'level1';
  
  function level2() {
    const x = 'level2';
    
    function level3() {
      console.log(x); // 'level2'（最近的作用域）
    }
    
    level3();
  }
  
  level2();
}

level1();

// 6. 闭包与作用域链
function createCounter() {
  let count = 0;
  
  return {
    increment() {
      count++;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.getCount()); // 1

// 7. 块级作用域的实际应用
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // 0, 1, 2（每次循环都是新的块级作用域）
  }, 100);
}

// var的问题（没有块级作用域）
for (var j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log(j); // 3, 3, 3（同一个作用域）
  }, 100);
}

// 8. 作用域与this（this不遵循作用域链）
const obj = {
  name: '张三',
  fn() {
    console.log(this.name); // this取决于调用方式
    const inner = () => {
      console.log(this.name); // 箭头函数继承外层this
    };
    inner();
  }
};

obj.fn(); // '张三', '张三'

// 9. 词法作用域（JavaScript使用词法作用域）
const name = '全局';

function sayName() {
  console.log(name); // '全局'（取决于定义位置，而非调用位置）
}

function wrapper(fn) {
  const name = '包装器';
  fn();
}

wrapper(sayName); // '全局'

// 10. 动态作用域（对比）
// JavaScript不使用动态作用域，但可以模拟
function dynamicScope() {
  console.log(this.name);
}

const obj1 = { name: '对象1', method: dynamicScope };
const obj2 = { name: '对象2', method: dynamicScope };

obj1.method(); // '对象1'
obj2.method(); // '对象2'

// 11. 作用域链的性能
// 嵌套过深会影响性能
function deeplyNested() {
  const a = 1;
  return function() {
    const b = 2;
    return function() {
      const c = 3;
      return function() {
        const d = 4;
        return function() {
          console.log(a + b + c + d); // 查找链很长
        };
      };
    };
  };
}

deeplyNested()()()()(); // 10

// 12. try-catch的作用域
try {
  const errorVar = '错误变量';
  throw new Error('测试');
} catch (e) {
  console.log(e.message); // 可以访问catch块的作用域
  // console.log(errorVar); // 报错：catch块无法访问try块变量
}

// 13. with语句（不推荐，已废弃）
// with会改变作用域链，影响性能和代码可读性
// 严格模式下禁止使用`,
  },
  {
    id: "hoisting-tdz",
    name: "变量提升 & 暂时性死区",
    desc: "var：会变量提升，声明前访问返回undefined。let/const：不会变量提升，声明前访问会报错 → 暂时性死区。",
    category: "JavaScript",
    code: `// 变量提升与暂时性死区详解

// 1. var的变量提升
console.log(varVar); // undefined（已提升，但未赋值）
var varVar = 'var变量';
console.log(varVar); // 'var变量'

// 等价于：
var varVar2; // 声明提升
console.log(varVar2); // undefined
varVar2 = 'var变量2';
console.log(varVar2); // 'var变量2'

// 2. let/const的暂时性死区
// console.log(letVar); // 报错：Cannot access 'letVar' before initialization
let letVar = 'let变量';
console.log(letVar); // 'let变量'

// console.log(constVar); // 报错：Cannot access 'constVar' before initialization
const constVar = 'const变量';
console.log(constVar); // 'const变量'

// 3. 函数提升
console.log(fn1()); // '函数声明提升'
function fn1() {
  return '函数声明提升';
}

// 函数表达式不会提升
// console.log(fn2()); // 报错：fn2 is not a function
const fn2 = function() {
  return '函数表达式不提升';
};

// 4. 暂时性死区示例
{
  // TDZ开始
  // console.log(x); // 报错：Cannot access 'x' before initialization
  
  let x = 10;
  console.log(x); // 10
  // TDZ结束
}

// 5. TDZ的实际应用
if (true) {
  // TDZ开始
  console.log(typeof x); // 报错：Cannot access 'x' before initialization
  let x = 10;
}

// 6. typeof的特殊情况
console.log(typeof notDefined); // 'undefined'（未声明的变量）
// console.log(typeof notLet); // 报错：Cannot access 'notLet' before initialization
let notLet;

// 7. 函数参数的TDZ
function testTDZ(x = y, y = 10) {
  console.log(x, y);
}
// testTDZ(); // 报错：Cannot access 'y' before initialization

// 正确写法
function testTDZ2(y = 10, x = y) {
  console.log(x, y);
}
testTDZ2(); // 10, 10

// 8. class的TDZ
// const obj = new MyClass(); // 报错：Cannot access 'MyClass' before initialization
class MyClass {}
const obj2 = new MyClass(); // 正确

// 9. var的重复声明
var a = 1;
var a = 2; // 允许重复声明
console.log(a); // 2

// let/const不允许重复声明
let b = 1;
// let b = 2; // 报错：Cannot redeclare block-scoped variable 'b'

// 10. 全局作用域的var
var globalVar = '全局var';
console.log(window.globalVar); // '全局var'（var会挂载到window）

let globalLet = '全局let';
console.log(window.globalLet); // undefined（let不会挂载到window）

// 11. 循环中的var问题
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // 3, 3, 3
  }, 100);
}

// 解决方案：使用let
for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log(j); // 0, 1, 2
  }, 100);
}

// 12. 函数声明的提升优先级
console.log(fn3()); // '函数声明'
var fn3 = function() {
  return '变量';
};
function fn3() {
  return '函数声明';
}

// 函数声明优先于变量声明，但变量赋值会覆盖
var fn4 = function() {
  return '变量';
};
function fn4() {
  return '函数声明';
}
console.log(fn4()); // '变量'

// 13. 块级作用域中的函数声明（严格模式）
'use strict';
{
  function blockFn() {
    console.log('块级函数');
  }
}
// blockFn(); // 报错：blockFn is not defined

// 14. 最佳实践
// - 优先使用let/const，避免使用var
// - 在声明前不要使用变量
// - 函数声明放在作用域顶部
// - 使用const声明不会改变的变量
// - 使用let声明会改变的变量`,
  },
  {
    id: "local-storage",
    name: "本地存储",
    desc: "localStorage：永久存储（手动清除），约5M，不随HTTP请求发送，仅本地使用。sessionStorage：页面关闭后清除，约5M，仅当前页面有效，不跨页面共享。cookie：可设置过期时间，约4K，随HTTP请求发送，可跨页面共享。",
    category: "JavaScript",
    code: `// 本地存储详解

// 1. localStorage（永久存储）
// 存储数据
localStorage.setItem('username', '张三');
localStorage.setItem('age', '25');
localStorage.setItem('user', JSON.stringify({ name: '李四', age: 30 }));

// 读取数据
const username = localStorage.getItem('username'); // '张三'
const age = localStorage.getItem('age'); // '25'
const user = JSON.parse(localStorage.getItem('user') || '{}'); // { name: '李四', age: 30 }

// 删除数据
localStorage.removeItem('username');

// 清空所有数据
localStorage.clear();

// 获取所有键
const keys = Object.keys(localStorage);
console.log(keys); // ['age', 'user']

// 遍历所有数据
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  const value = localStorage.getItem(key || '');
  console.log(key, value);
}

// 2. sessionStorage（会话存储）
// 存储数据
sessionStorage.setItem('sessionData', '会话数据');
sessionStorage.setItem('temp', JSON.stringify({ id: 1, value: 'test' }));

// 读取数据
const sessionData = sessionStorage.getItem('sessionData'); // '会话数据'
const temp = JSON.parse(sessionStorage.getItem('temp') || '{}'); // { id: 1, value: 'test' }

// 删除数据
sessionStorage.removeItem('sessionData');

// 清空所有数据
sessionStorage.clear();

// 3. cookie（HTTP请求携带）
// 设置cookie
document.cookie = 'username=张三; expires=Fri, 31 Dec 2024 23:59:59 GMT; path=/';
document.cookie = 'token=abc123; max-age=3600; path=/; secure; samesite=strict';

// 读取cookie
function getCookie(name) {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [key, value] = cookie.trim().split('=');
    if (key === name) {
      return decodeURIComponent(value);
    }
  }
  return null;
}

console.log(getCookie('username')); // '张三'

// 删除cookie
function deleteCookie(name) {
  document.cookie = \`\${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/\`;
}

deleteCookie('username');

// 4. 封装存储工具类
class Storage {
  // localStorage封装
  static setLocal(key: string, value: any) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('存储失败:', e);
    }
  }
  
  static getLocal<T>(key: string, defaultValue?: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue as T;
    } catch (e) {
      console.error('读取失败:', e);
      return defaultValue as T;
    }
  }
  
  static removeLocal(key: string) {
    localStorage.removeItem(key);
  }
  
  static clearLocal() {
    localStorage.clear();
  }
  
  // sessionStorage封装
  static setSession(key: string, value: any) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('存储失败:', e);
    }
  }
  
  static getSession<T>(key: string, defaultValue?: T): T {
    try {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue as T;
    } catch (e) {
      console.error('读取失败:', e);
      return defaultValue as T;
    }
  }
  
  static removeSession(key: string) {
    sessionStorage.removeItem(key);
  }
  
  static clearSession() {
    sessionStorage.clear();
  }
}

// 使用示例
Storage.setLocal('userInfo', { name: '王五', age: 28 });
const userInfo = Storage.getLocal('userInfo', {});

// 5. 监听存储变化
window.addEventListener('storage', (e) => {
  console.log('存储变化:', e.key, e.oldValue, e.newValue, e.url, e.storageArea);
});

// 6. 存储容量检测
function checkStorageSize() {
  const data = new Array(1024 * 1024).fill('a').join('');
  let size = 0;
  try {
    while (true) {
      localStorage.setItem('test', data);
      size += data.length;
    }
  } catch (e) {
    localStorage.clear();
    console.log('存储容量:', (size / 1024 / 1024).toFixed(2), 'MB');
  }
}

// 7. IndexedDB（大容量存储）
// 用于存储大量结构化数据
const request = indexedDB.open('myDatabase', 1);

request.onerror = () => console.error('数据库打开失败');
request.onsuccess = () => console.log('数据库打开成功');

request.onupgradeneeded = (event) => {
  const db = (event.target as IDBOpenDBRequest).result;
  const objectStore = db.createObjectStore('users', { keyPath: 'id' });
  objectStore.createIndex('name', 'name', { unique: false });
};

// 8. 存储安全注意事项
// - 敏感数据不要存储在localStorage（XSS攻击风险）
// - 使用cookie时设置secure和samesite属性
// - 定期清理过期数据
// - 对存储的数据进行加密`,
  },
  {
    id: "browser-cache",
    name: "浏览器缓存",
    desc: "强缓存：通过Cache-Control/Expires控制，不向服务器发送请求，直接使用本地缓存。协商缓存：通过ETag/Last-Modified控制，向服务器发送请求，对比资源是否更新，未更新返回304。",
    category: "JavaScript",
    code: `// 浏览器缓存详解

// 1. 强缓存（Cache-Control）
// 服务端设置响应头
/*
Cache-Control: max-age=3600        // 缓存1小时
Cache-Control: no-cache            // 每次都要验证
Cache-Control: no-store            // 不缓存
Cache-Control: public              // 公共缓存（CDN可缓存）
Cache-Control: private             // 私有缓存（仅浏览器缓存）
Cache-Control: immutable           // 资源永不改变
Cache-Control: must-revalidate     // 过期后必须验证
*/

// 2. Expires（已废弃，但仍有兼容性）
/*
Expires: Wed, 21 Oct 2024 07:28:00 GMT
*/

// 3. 协商缓存（ETag）
/*
ETag: "33a64ff55a12"
*/

// 客户端下次请求时携带
/*
If-None-Match: "33a64ff55a12"
*/

// 服务端对比ETag，未修改返回304
/*
HTTP/1.1 304 Not Modified
*/

// 4. 协商缓存（Last-Modified）
/*
Last-Modified: Wed, 21 Oct 2024 07:28:00 GMT
*/

// 客户端下次请求时携带
/*
If-Modified-Since: Wed, 21 Oct 2024 07:28:00 GMT
*/

// 服务端对比时间，未修改返回304

// 5. 前端控制缓存
// 方法1：使用fetch API
fetch('/api/data', {
  cache: 'no-cache', // 'default', 'no-store', 'reload', 'no-cache', 'force-cache', 'only-if-cached'
});

// 方法2：添加时间戳（强制刷新）
const timestamp = new Date().getTime();
fetch(\`/api/data?t=\${timestamp}\`);

// 方法3：添加随机参数
fetch(\`/api/data?r=\${Math.random()}\`);

// 6. Service Worker缓存
// 注册Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').then(registration => {
    console.log('Service Worker注册成功:', registration);
  }).catch(error => {
    console.error('Service Worker注册失败:', error);
  });
}

// sw.js文件
/*
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('v1').then(cache => {
      return cache.addAll([
        '/',
        '/styles/main.css',
        '/scripts/main.js'
      ]);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
*/

// 7. 缓存策略
// 策略1：Cache First（缓存优先）
async function cacheFirst(request) {
  const cached = await caches.match(request);
  return cached || fetch(request);
}

// 策略2：Network First（网络优先）
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    const cache = await caches.open('dynamic');
    cache.put(request, networkResponse.clone());
    return networkResponse;
  } catch (error) {
    const cached = await caches.match(request);
    return cached;
  }
}

// 策略3：Stale While Revalidate（后台更新）
async function staleWhileRevalidate(request) {
  const cached = await caches.match(request);
  const fetchPromise = fetch(request).then(response => {
    const cache = caches.open('dynamic');
    cache.then(c => c.put(request, response.clone()));
    return response;
  });
  return cached || fetchPromise;
}

// 8. 清除缓存
// 方法1：清除特定缓存
caches.delete('v1');

// 方法2：清除所有缓存
caches.keys().then(names => {
  for (let name of names) {
    caches.delete(name);
  }
});

// 9. 检查缓存状态
navigator.serviceWorker.getRegistration().then(registration => {
  if (registration) {
    console.log('Service Worker状态:', registration.active?.state);
  }
});

// 10. 缓存更新
// 更新Service Worker
navigator.serviceWorker.addEventListener('controllerchange', () => {
  console.log('Service Worker已更新');
  window.location.reload();
});

// 11. 缓存最佳实践
// - 静态资源：使用强缓存（Cache-Control: max-age=31536000）
// - HTML文件：使用协商缓存（Cache-Control: no-cache）
// - API数据：根据业务需求选择缓存策略
// - 版本控制：使用文件hash或版本号
// - 渐进式增强：先显示缓存内容，后台更新

// 12. 缓存检测
function checkCacheStatus(url) {
  return fetch(url, { method: 'HEAD' }).then(response => {
    const fromCache = response.headers.get('X-Cache');
    const age = response.headers.get('Age');
    console.log('缓存状态:', fromCache, '缓存时间:', age);
  });
}

checkCacheStatus('/styles/main.css');`,
  },
  {
    id: "cors",
    name: "跨域",
    desc: "跨域定义：协议、域名、端口，三者任一不同，即为跨域（浏览器同源策略限制）。跨域解决方案：CORS（后端配置Access-Control-Allow-Origin，最常用）、代理（开发环境用webpack-dev-server/vite代理，生产环境用Nginx反向代理）、JSONP（仅支持GET请求，利用script标签跨域）。",
    category: "JavaScript",
    code: `// 跨域详解

// 1. 跨域定义
/*
同源策略：协议、域名、端口三者必须相同
以下情况都是跨域：
- http://a.com → https://a.com（协议不同）
- http://a.com → http://b.com（域名不同）
- http://a.com:80 → http://a.com:8080（端口不同）
*/

// 2. CORS（跨域资源共享）
// 服务端设置响应头
/*
Access-Control-Allow-Origin: *              // 允许所有域名
Access-Control-Allow-Origin: http://a.com    // 允许特定域名
Access-Control-Allow-Methods: GET, POST    // 允许的方法
Access-Control-Allow-Headers: Content-Type  // 允许的请求头
Access-Control-Allow-Credentials: true       // 允许携带cookie
Access-Control-Max-Age: 3600               // 预检请求缓存时间
*/

// 前端携带cookie
fetch('/api/data', {
  credentials: 'include', // 'include', 'same-origin', 'omit'
  headers: {
    'Content-Type': 'application/json',
  },
});

// 3. 预检请求（OPTIONS）
// 浏览器自动发送预检请求
/*
OPTIONS /api/data HTTP/1.1
Origin: http://a.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: Content-Type
*/

// 服务端响应
/*
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: http://a.com
Access-Control-Allow-Methods: POST, GET, OPTIONS
Access-Control-Allow-Headers: Content-Type
Access-Control-Max-Age: 3600
*/

// 4. 代理（开发环境）
// vite.config.ts
/*
export default {
  server: {
    proxy: {
      '/api': {
        target: 'http://backend.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\\/api/, ''),
      },
    },
  },
};
*/

// webpack.config.js
/*
module.exports = {
  devServer: {
    proxy: {
      '/api': {
        target: 'http://backend.com',
        changeOrigin: true,
        pathRewrite: { '^/api': '' },
      },
    },
  },
};
*/

// 5. 代理（生产环境 - Nginx）
/*
server {
  listen 80;
  server_name a.com;

  location /api/ {
    proxy_pass http://backend.com/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }
}
*/

// 6. JSONP（仅支持GET）
function jsonp(url, callbackName) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = \`\${url}?callback=\${callbackName}\`;
    
    window[callbackName] = (data) => {
      resolve(data);
      delete window[callbackName];
      document.body.removeChild(script);
    };
    
    script.onerror = () => {
      reject(new Error('JSONP请求失败'));
      delete window[callbackName];
      document.body.removeChild(script);
    };
    
    document.body.appendChild(script);
  });
}

// 使用JSONP
jsonp('http://b.com/api/data', 'handleData')
  .then(data => console.log(data))
  .catch(error => console.error(error));

// 服务端返回（示例）
/*
handleData({ name: '张三', age: 25 });
*/

// 7. postMessage（跨窗口通信）
// 发送消息
const popup = window.open('http://b.com/popup.html');
popup.postMessage({ type: 'greeting', data: '你好' }, 'http://b.com');

// 接收消息
window.addEventListener('message', (event) => {
  if (event.origin !== 'http://b.com') return; // 验证来源
  console.log('收到消息:', event.data);
});

// 8. WebSocket（无跨域限制）
const ws = new WebSocket('ws://b.com/socket');
ws.onopen = () => console.log('WebSocket连接成功');
ws.onmessage = (event) => console.log('收到消息:', event.data);
ws.send('Hello, Server!');

// 9. CORS中间件（Node.js Express）
const express = require('express');
const cors = require('cors');
const app = express();

// 简单配置
app.use(cors());

// 自定义配置
app.use(cors({
  origin: 'http://a.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

// 10. 跨域最佳实践
// - 优先使用CORS（最标准、最安全）
// - 开发环境使用代理
// - 生产环境使用Nginx反向代理
// - JSONP仅用于兼容旧浏览器
// - 敏感数据必须验证origin
// - 使用HTTPS提高安全性`,
  },
  {
    id: "http-basics",
    name: "HTTP基础",
    desc: "HTTP1.1：长连接、队头阻塞（同一连接一次只能处理一个请求）。HTTP2：多路复用（同一连接并行处理多个请求）、头部压缩。HTTPS：基于HTTP+SSL/TLS，非对称加密握手，对称加密传输（安全）。",
    category: "JavaScript",
    code: `// HTTP基础详解

// 1. HTTP1.1特性
/*
- 长连接（Connection: keep-alive）
- 管道化（Pipeline）
- 缓存控制（Cache-Control）
- 分块传输（Transfer-Encoding: chunked）
- 虚拟主机（Host头）
*/

// HTTP1.1请求示例
/*
GET /api/data HTTP/1.1
Host: example.com
Connection: keep-alive
User-Agent: Mozilla/5.0
Accept: application/json
*/

// HTTP1.1响应示例
/*
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 123
Connection: keep-alive
*/

// 2. HTTP1.1队头阻塞
// 问题：前一个请求未完成，后续请求必须等待
// 解决方案：多域名分片（但受浏览器限制）

// 3. HTTP2特性
/*
- 多路复用（Multiplexing）
- 头部压缩（HPACK）
- 服务器推送（Server Push）
- 二进制协议
- 请求优先级
*/

// HTTP2多路复用示例
// 同一TCP连接可以同时处理多个请求
// 不再需要等待前一个请求完成

// 4. HTTP2头部压缩
// 减少头部数据传输量
// 使用静态字典和动态字典

// 5. HTTP2服务器推送
// 服务端主动推送资源
/*
HTTP/2 200 OK
content-type: text/html

<link rel="stylesheet" href="style.css">
<script src="app.js"></script>
*/

// 6. HTTPS加密过程
/*
1. 客户端发送支持的加密算法
2. 服务端选择算法，发送证书
3. 客户端验证证书，生成随机数
4. 使用公钥加密随机数，发送给服务端
5. 服务端解密随机数，生成会话密钥
6. 双方使用会话密钥进行对称加密通信
*/

// 7. HTTPS配置（Nginx）
/*
server {
  listen 443 ssl;
  server_name example.com;

  ssl_certificate /path/to/cert.pem;
  ssl_certificate_key /path/to/key.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_ciphers HIGH:!aNULL:!MD5;

  location / {
    proxy_pass http://backend;
  }
}
*/

// 8. HTTP状态码
// 2xx成功
/*
200 OK - 请求成功
201 Created - 资源创建成功
204 No Content - 无内容返回
*/

// 3xx重定向
/*
301 Moved Permanently - 永久重定向
302 Found - 临时重定向
304 Not Modified - 资源未修改
*/

// 4xx客户端错误
/*
400 Bad Request - 请求错误
401 Unauthorized - 未授权
403 Forbidden - 禁止访问
404 Not Found - 资源不存在
*/

// 5xx服务端错误
/*
500 Internal Server Error - 服务器内部错误
502 Bad Gateway - 网关错误
503 Service Unavailable - 服务不可用
504 Gateway Timeout - 网关超时
*/

// 9. HTTP请求方法
fetch('/api/data', {
  method: 'GET', // GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer token',
  },
  body: JSON.stringify({ name: '张三' }),
});

// 10. HTTP头部
// 请求头
/*
Accept: application/json
Accept-Encoding: gzip, deflate
Authorization: Bearer token
Content-Type: application/json
User-Agent: Mozilla/5.0
*/

// 响应头
/*
Content-Type: application/json
Content-Encoding: gzip
Content-Length: 123
Cache-Control: max-age=3600
ETag: "33a64ff55a12"
*/

// 11. HTTP/3（QUIC协议）
/*
- 基于UDP（而非TCP）
- 解决队头阻塞
- 更快的连接建立
- 更好的网络切换支持
*/

// 12. 性能优化建议
// - 使用HTTP2或HTTP/3
// - 启用HTTPS
// - 启用压缩（gzip, brotli）
// - 使用CDN
// - 优化头部大小
// - 使用缓存策略
// - 减少请求数量
// - 使用预加载（preload, prefetch）`,
  },
  {
    id: "react-high-frequency",
    name: "React高频",
    desc: "Hooks陷阱：useState依赖闭包，需写全依赖项，或用函数式更新（setCount(prev => prev + 1)）。性能优化：React.memo（组件缓存）、useCallback（缓存函数）、useMemo（缓存计算结果）、懒加载（React.lazy）。虚拟DOM：用JS对象模拟DOM结构，diff算法同层比较，key不使用index（避免DOM复用错误）。合成事件：React自己实现的事件系统，事件委托到document上。",
    category: "JavaScript",
    code: `// React高频知识点详解

// 1. Hooks陷阱 - 闭包依赖
import { useState, useEffect, useCallback, useMemo, memo, lazy, Suspense } from 'react';

// 问题：闭包陷阱
function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count); // 永远输出0（闭包捕获初始值）
    }, 1000);
    
    return () => clearInterval(timer);
  }, []); // 空依赖数组
  
  return <div onClick={() => setCount(count + 1)}>{count}</div>;
}

// 解决方案1：添加依赖
function CounterFixed() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [count]); // 添加count依赖
}

// 解决方案2：使用函数式更新
function CounterFunctional() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => prev + 1); // 函数式更新，不依赖闭包
    }, 1000);
    
    return () => clearInterval(timer);
  }, []); // 空依赖数组
  
  return <div>{count}</div>;
}

// 2. React.memo - 组件缓存
const ExpensiveComponent = memo(({ data }: { data: any[] }) => {
  console.log('ExpensiveComponent渲染');
  return (
    <div>
      {data.map(item => <div key={item.id}>{item.name}</div>)}
    </div>
  );
});

// 使用
function Parent() {
  const [count, setCount] = useState(0);
  const data = [{ id: 1, name: '张三' }];
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      <ExpensiveComponent data={data} />
    </div>
  );
}

// 3. useCallback - 缓存函数
function ParentWithCallback() {
  const [count, setCount] = useState(0);
  
  const handleClick = useCallback(() => {
    console.log('点击');
  }, []); // 空依赖，函数不会重新创建
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      <Child onClick={handleClick} />
    </div>
  );
}

const Child = memo(({ onClick }: { onClick: () => void }) => {
  console.log('Child渲染');
  return <button onClick={onClick}>子组件</button>;
});

// 4. useMemo - 缓存计算结果
function ExpensiveCalculation({ num }: { num: number }) {
  const result = useMemo(() => {
    console.log('执行复杂计算');
    return num * 1000 + Math.random();
  }, [num]); // num变化时才重新计算
  
  return <div>结果: {result}</div>;
}

// 5. 懒加载 - React.lazy
const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  const [show, setShow] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShow(true)}>显示组件</button>
      {show && (
        <Suspense fallback={<div>加载中...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
}

// 6. 虚拟DOM - key使用index的问题
function BadKeyExample() {
  const [items, setItems] = useState([
    { id: 1, name: '张三' },
    { id: 2, name: '李四' },
    { id: 3, name: '王五' },
  ]);
  
  return (
    <div>
      {items.map((item, index) => (
        <div key={index}>
          <input />
          {item.name}
        </div>
      ))}
    </div>
  );
}

// 正确做法：使用唯一id
function GoodKeyExample() {
  const [items, setItems] = useState([
    { id: 1, name: '张三' },
    { id: 2, name: '李四' },
    { id: 3, name: '王五' },
  ]);
  
  return (
    <div>
      {items.map(item => (
        <div key={item.id}>
          <input />
          {item.name}
        </div>
      ))}
    </div>
  );
}

// 7. 合成事件
function SyntheticEventExample() {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // 阻止默认行为
    e.stopPropagation(); // 阻止事件冒泡
    
    console.log('合成事件:', e);
    console.log('原生事件:', e.nativeEvent);
  };
  
  return <button onClick={handleClick}>点击</button>;
}

// 8. 事件委托到document
// React所有事件都委托到document上
// 事件对象是SyntheticEvent，不是原生Event

// 9. 性能优化总结
/*
- 使用React.memo缓存组件
- 使用useCallback缓存函数
- 使用useMemo缓存计算结果
- 使用React.lazy懒加载组件
- 避免在render中创建函数和对象
- 使用正确的key
- 合理拆分组件
- 避免不必要的re-render
*/

// 10. Hooks规则
/*
- 只在函数组件或自定义Hook中使用
- 只在顶层调用，不要在循环、条件、嵌套函数中调用
- 自定义Hook以use开头
*/

// 11. 自定义Hook示例
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  
  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return size;
}

// 使用自定义Hook
function WindowSizeComponent() {
  const { width, height } = useWindowSize();
  
  return (
    <div>
      窗口大小: {width} x {height}
    </div>
  );
}`,
  },
  {
    id: "engineering",
    name: "工程化",
    desc: "Webpack：先打包再运行，loader处理非JS文件（css、图片等），plugin扩展功能（压缩、热更新）。Vite：开发时基于ESM按需加载，启动速度快；生产环境打包优化。打包优化：代码分包、tree-shaking（摇树优化）、缓存策略、多线程打包。",
    category: "JavaScript",
    code: `// 工程化详解

// 1. Webpack配置
// webpack.config.js
/*
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
  },
  module: {
    rules: [
      // 处理CSS
      {
        test: /\\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          'postcss-loader',
        ],
      },
      // 处理图片
      {
        test: /\\.(png|jpg|jpeg|gif)$/,
        type: 'asset/resource',
      },
      // 处理JS（Babel）
      {
        test: /\\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
    new MiniCssExtractPlugin({
      filename: 'styles.css',
    }),
  ],
  optimization: {
    splitChunks: {
      chunks: 'all',
    },
  },
  devServer: {
    hot: true,
    port: 3000,
  },
};
*/

// 2. Vite配置
// vite.config.ts
/*
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://backend.com',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
});
*/

// 3. Babel配置
// .babelrc
/*
{
  "presets": [
    "@babel/preset-env",
    "@babel/preset-react",
    "@babel/preset-typescript"
  ],
  "plugins": [
    "@babel/plugin-transform-runtime"
  ]
}
*/

// 4. 代码分包
// Webpack
/*
optimization: {
  splitChunks: {
    chunks: 'all',
    cacheGroups: {
      vendor: {
        test: /[\\\\/]node_modules[\\\\/]/,
        name: 'vendors',
        chunks: 'all',
      },
    },
  },
}
*/

// 动态导入
const LazyComponent = lazy(() => import('./LazyComponent'));

// 5. Tree Shaking（摇树优化）
// ES6模块支持tree-shaking
// CommonJS不支持

// 使用ES6模块
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

// 只导入需要的函数
import { add } from './math';
// subtract会被tree-shaking移除

// 6. 缓存策略
// Webpack缓存配置
/*
output: {
  filename: '[name].[contenthash:8].js',
  chunkFilename: '[name].[contenthash:8].js',
},
optimization: {
  runtimeChunk: 'single',
  moduleIds: 'deterministic',
}
*/

// 7. 多线程打包
// 使用thread-loader
/*
module: {
  rules: [
    {
      test: /\\.js$/,
      use: [
        'thread-loader',
        'babel-loader',
      ],
    },
  ],
}
*/

// 8. 压缩优化
// Webpack
/*
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

optimization: {
  minimize: true,
  minimizer: [
    new TerserPlugin(),
    new CssMinimizerPlugin(),
  ],
}
*/

// 9. 环境变量
// .env.development
/*
VITE_API_URL=http://localhost:3000
*/

// .env.production
/*
VITE_API_URL=https://api.example.com
*/

// 使用环境变量
const apiUrl = import.meta.env.VITE_API_URL;

// 10. ESLint配置
// .eslintrc.js
/*
module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: [
    'react',
    '@typescript-eslint',
  ],
  rules: {
    'react/react-in-jsx-scope': 'off',
    '@typescript-eslint/no-unused-vars': 'error',
  },
};
*/

// 11. Prettier配置
// .prettierrc
/*
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 80,
}
*/

// 12. Git Hooks（Husky）
// package.json
/*
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{css,scss}": [
      "prettier --write"
    ]
  }
}
*/

// 13. CI/CD配置
// .github/workflows/deploy.yml
/*
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm run build
      - run: npm test
*/

// 14. 性能监控
// Webpack Bundle Analyzer
/*
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

plugins: [
  new BundleAnalyzerPlugin(),
]
*/

// 15. 工程化最佳实践
/*
- 使用Vite替代Webpack（更快）
- 配置代码分割和懒加载
- 启用tree-shaking
- 使用缓存策略
- 配置ESLint和Prettier
- 使用Git Hooks
- 配置CI/CD
- 监控打包体积
- 优化构建速度
- 使用环境变量管理配置
*/`,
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
      element.scrollIntoView({ behavior: "smooth", block: "start" });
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
