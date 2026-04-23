import { useState, useRef, useEffect } from "react";
import "./Algorithm.css";
import CodeBlock from "../components/CodeBlock";

interface AlgorithmItem {
  id: string;
  name: string;
  data: string;
  desc: string;
  category: string;
}

const algorithms: AlgorithmItem[] = [
  {
    id: "debounce",
    name: "防抖(Debounce)",
    data: `function debounce(fn, delay) {
    let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}`,
    desc: "核心场景：搜索输入、表单验证、窗口resize、滚动停止后执行操作。",
    category: "基础算法",
  },
  {
    id: "throttle",
    name: "节流(Throttle)",
    data: `function throttle(fn, delay) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= delay) {
      fn.apply(this, args);
      last = now;
    }
  };
}`,
    desc: "核心场景：滚动加载、高频点击防重复、游戏技能冷却。",
    category: "基础算法",
  },
  {
    id: "deepClone",
    name: "深拷贝(Deep Clone)",
    data: `function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  const res = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      res[key] = deepClone(obj[key]);
    }
  }
  return res;
}`,
    desc: "核心要点：处理null、区分数组/对象、过滤继承属性、递归深拷贝。",
    category: "基础算法",
  },
  {
    id: "promiseAll",
    name: "Promise.all 手写",
    data: `function MyPromiseAll(arr) {
  return new Promise((resolve, reject) => {
    if (!arr || arr.length === 0) return resolve([]);
    const result = [];
    let count = 0;
    arr.forEach((p, index) => {
      Promise.resolve(p)
        .then((res) => {
          result[index] = res;
          count++;
          if (count === arr.length) {
            resolve(result);
          }
        })
        .catch(reject);
    });
  });
}`,
    desc: "核心要点：接收Promise数组、全部成功返回结果数组、任意失败直接reject、兼容普通值。",
    category: "基础算法",
  },
  {
    id: "threeSum",
    name: "三数之和(3Sum)",
    data: `function threeSum(nums) {
  if (!nums || nums.length < 3) return [];
  nums.sort((a, b) => a - b);
  const res = [];
  const len = nums.length;
  for (let i = 0; i < len - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue; // 去重
    let l = i + 1;
    let r = len - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        res.push([nums[i], nums[l], nums[r]]);
        // 去重
        while (l < r && nums[l] === nums[l + 1]) l++;
        while (l < r && nums[r] === nums[r - 1]) r--;
        l++;
        r--;
      } else if (sum < 0) {
        l++; // 和偏小，左指针右移
      } else {
        r--; // 和偏大，右指针左移
      }
    }
  }
  return res;
}`,
    desc: "核心要点：排序后双指针，去重处理，时间复杂度O(n²)。",
    category: "数组算法",
  },
  {
    id: "levelOrder",
    name: "层序遍历(BFS)",
    data: `function levelOrder(root) {
  if (!root) return [];
  const queue = [root];
  const res = [];
  while (queue.length) {
    const size = queue.length;
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    res.push(level);
  }
  return res;
}`,
    desc: "核心要点：使用队列实现广度优先搜索，按层遍历二叉树。",
    category: "二叉树算法",
  },
  {
    id: "rightSideView",
    name: "二叉树右视图",
    data: `function rightSideView(root) {
  if (!root) return [];
  const queue = [root];
  const res = [];
  while (queue.length) {
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      if (i === size - 1) {
        // 只取每一层最后一个节点（右视图）
        res.push(node.val);
      }
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return res;
}`,
    desc: "核心要点：层序遍历，取每一层最后一个节点。",
    category: "二叉树算法",
  },
  {
    id: "maxDepth",
    name: "二叉树的最大深度",
    data: `// 递归解法（最简洁，面试优先写）
function maxDepth(root) {
  if (!root) return 0;
  // 左子树深度 + 右子树深度，取最大值 + 当前节点（1）
  return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1;
}

// 迭代解法（BFS，适配不想写递归的场景）  
function maxDepth(root) {
  if (!root) return 0;
  const queue = [root];
  let depth = 0;
  while (queue.length) {
    const size = queue.length;
    depth++; // 每遍历一层，深度+1
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return depth;
}`,
    desc: "核心要点：递归核心是“分治思想”，迭代用层序遍历统计层数。",
    category: "二叉树算法",
  },
  {
    id: "twoSum",
    name: "两数之和",
    data: `// 哈希表解法(时间复杂度O(n)，面试最优)
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    // 找到互补数，直接返回下标
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    // 没找到，将当前数和下标存入哈希表
    map.set(nums[i], i);
  }
  return []; // 无匹配项（题目一般保证有解）
}`,
    desc: "核心要点：用哈希表减少查找时间，避免双重循环（O(n²)）。",
    category: "数组算法",
  },
  {
    id: "reverseList",
    name: "反转链表",
    data: `// 解法1：迭代（推荐，易理解、无递归栈溢出风险）
function reverseList(head) {
  let prev = null; // 前驱节点
  let curr = head; // 当前节点
  while (curr) {
    const next = curr.next; // 保存下一个节点
    curr.next = prev; // 反转当前节点指针
    prev = curr; // 前驱节点后移
    curr = next; // 当前节点后移
  }
  return prev; // 反转后prev是新的头节点
}

// 解法2：递归（简洁，面试可补充）
function reverseList(head) {
  if (!head || !head.next) return head;
  const newHead = reverseList(head.next); // 递归反转后续节点
  head.next.next = head; // 反转当前节点与下一个节点的指针
  head.next = null; // 避免循环
  return newHead;
}`,
    desc: "核心要点：迭代记住“保存next、反转指针、双指针后移”三步；递归记住“从最后一个节点开始反转”。",
    category: "链表算法",
  },
  {
    id: "inorderTraversal",
    name: "二叉树的中序遍历",
    data: `// 解法1：递归（最简洁，面试优先说思路，写代码最快）
function inorderTraversal(root) {
  const res = [];
  // 递归函数：左 → 根 → 右
  const dfs = (node) => {
    if (!node) return;
    dfs(node.left); // 先遍历左子树
    res.push(node.val); // 再访问根节点
    dfs(node.right); // 最后遍历右子树
  };
  dfs(root);
  return res;
}

// 解法2：迭代（面试常考，需掌握思路）
function inorderTraversal(root) {
  const res = [];
  const stack = [];
  let curr = root;
  // 栈不为空 或 当前节点不为空，继续遍历
  while (stack.length || curr) {
    // 先把左子树所有节点压入栈（优先遍历左）
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    // 弹出栈顶节点（根），加入结果
    curr = stack.pop();
    res.push(curr.val);
    // 遍历右子树
    curr = curr.right;
  }
  return res;
}`,
    desc: "核心要点：中序遍历的核心是“左子树 → 根节点 → 右子树”。",
    category: "二叉树算法",
  },
  {
    id: "mergeTwoLists",
    name: "合并两个有序链表",
    data: `// 定义链表节点（面试时可直接用，无需重新定义）
function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}

// 解法1：迭代（推荐，思路清晰，易写易说）
function mergeTwoLists(l1, l2) {
  // 虚拟头节点（简化边界处理，不用判断头节点为空的情况）
  const dummy = new ListNode(0);
  let curr = dummy; // 指针，用于拼接链表
  // 两个链表都不为空时，对比节点值，小的先拼接
  while (l1 && l2) {
    if (l1.val < l2.val) {
      curr.next = l1;
      l1 = l1.next; // l1指针后移
    } else {
      curr.next = l2;
      l2 = l2.next; // l2指针后移
    }
    curr = curr.next; // 拼接指针后移
  }
  // 其中一个链表遍历完，拼接剩下的节点（剩下的都是有序的）
  curr.next = l1 || l2;
  return dummy.next; // 虚拟头节点的下一个节点，就是合并后的头节点
}

// 解法2：递归（简洁，思路可补充）
function mergeTwoLists(l1, l2) {
  // 边界处理：其中一个链表为空，直接返回另一个
  if (!l1) return l2;
  if (!l2) return l1;
  // 递归拼接：取较小的节点，后续节点递归合并
  if (l1.val < l2.val) {
    l1.next = mergeTwoLists(l1.next, l2);
    return l1;
  } else {
    l2.next = mergeTwoLists(l1, l2.next);
    return l2;
  }
}`,
    desc: "核心要点：使用虚拟头节点简化边界处理，逐个对比两个链表的节点。",
    category: "链表算法",
  },
  {
    id: "hasPathSum",
    name: "二叉树的路径总和",
    data: `// 递归解法（面试优先说，易理解）
function hasPathSum(root, targetSum) {
  // 边界：根节点为空，直接返回false
  if (!root) return false;
  // 叶子节点：判断当前节点值是否等于剩余目标和
  if (!root.left && !root.right) {
    return root.val === targetSum;
  }
  // 递归左子树和右子树，目标和减去当前节点值
  return (
    hasPathSum(root.left, targetSum - root.val) ||
    hasPathSum(root.right, targetSum - root.val)
  );
}

// 迭代解法（BFS，思路可补充）
function hasPathSum(root, targetSum) {
  if (!root) return false;
  // 用两个栈（或一个栈存数组），分别存节点和当前路径和
  const nodeStack = [root];
  const sumStack = [root.val];
  while (nodeStack.length) {
    const currNode = nodeStack.pop();
    const currSum = sumStack.pop();
    // 叶子节点，判断当前路径和是否等于目标和
    if (!currNode.left && !currNode.right && currSum === targetSum) {
      return true;
    }
    // 右节点先入栈（栈是先进后出，保证左节点先处理）
    if (currNode.right) {
      nodeStack.push(currNode.right);
      sumStack.push(currSum + currNode.right.val);
    }
    if (currNode.left) {
      nodeStack.push(currNode.left);
      sumStack.push(currSum + currNode.left.val);
    }
  }
  return false;
}`,
    desc: "核心要点：遍历二叉树，累加路径和，判断叶子节点的路径和是否等于目标值。",
    category: "二叉树算法",
  },
  {
    id: "bubbleSort",
    name: "冒泡排序",
    data: `// 冒泡排序：相邻元素对比，大的往后移，每轮冒出一个最大值
function bubbleSort(arr) {
  const len = arr.length;
  // 外层循环：控制排序轮数，共 len-1 轮（最后一个元素无需对比）
  for (let i = 0; i < len - 1; i++) {
    // 内层循环：每轮对比相邻元素，已排序的尾部无需对比（i轮后，尾部i个元素已有序）
    for (let j = 0; j < len - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        // 交换相邻元素
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
    desc: "核心要点：相邻对比、逐步冒泡，时间复杂度O(n²)，空间复杂度O(1)。",
    category: "排序算法",
  },
  {
    id: "quickSort",
    name: "快速排序",
    data: `// 快速排序：分治思想，选基准值，将数组分成两部分，递归排序
function quickSort(arr) {
  // 终止条件：数组长度<=1，无需排序
  if (arr.length <= 1) return arr;
  const pivot = arr[0]; // 选第一个元素作为基准值（简单易记，面试可用）
  const left = []; // 存放比基准值小的元素
  const right = []; // 存放比基准值大的元素
  // 遍历数组，按基准值分成左右两部分
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }
  // 递归排序左右两部分，再和基准值拼接
  return quickSort(left).concat(pivot, quickSort(right));
}`,
    desc: "核心要点：分治+递归，时间复杂度O(nlogn)（平均），空间复杂度O(logn)。",
    category: "排序算法",
  },
];

export default function Algorithm() {
  const [activeId, setActiveId] = useState<string>(algorithms[0].id);
  const rightRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  // 点击左侧选项，定位到右侧对应算法
  const handleLeftClick = (id: string) => {
    setActiveId(id);
    const element = itemRefs.current[id];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // 右侧滚动时，同步左侧选中状态
  useEffect(() => {
    const handleScroll = () => {
      if (!rightRef.current) return;

      const elements = Object.entries(itemRefs.current);

      for (let i = elements.length - 1; i >= 0; i--) {
        const [id, element] = elements[i];
        if (element) {
          // 计算元素相对于右侧容器的偏移量
          const rect = element.getBoundingClientRect();
          const rightRect = rightRef.current!.getBoundingClientRect();
          const elementTop = rect.top - rightRect.top;

          if (elementTop - 100 <= 0) {
            setActiveId(id);
            // 左侧滚动到对应选项
            setTimeout(() => {
              const leftElement = document.querySelector(
                `.algorithm-left-item[data-id="${id}"]`,
              );
              if (leftElement) {
                // 直接使用左侧列表的 scrollTop 来控制滚动，更加可靠
                const leftList = document.querySelector(
                  ".algorithm-left-list",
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
      // 初始化时触发一次，确保初始状态正确
      handleScroll();
      return () => rightElement.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div className="page-algorithm">
      {/* 左侧算法列表 */}
      <div className="algorithm-left" ref={leftRef}>
        <div className="algorithm-left-header">
          <h3>算法列表</h3>
        </div>
        <div className="algorithm-left-list">
          {algorithms.map((item) => (
            <div
              key={item.id}
              data-id={item.id}
              className={`algorithm-left-item ${activeId === item.id ? "active" : ""}`}
              onClick={() => handleLeftClick(item.id)}
            >
              <span className="algorithm-left-item-name">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 右侧算法内容 */}
      <div className="algorithm-right" ref={rightRef}>
        {/* 手机端：顶部横滑选项 */}
        <div className="algorithm-mobile-header">
          <div className="algorithm-mobile-tabs">
            {algorithms.map((item) => (
              <div
                key={item.id}
                className={`algorithm-mobile-tab ${activeId === item.id ? "active" : ""}`}
                onClick={() => handleLeftClick(item.id)}
              >
                <span className="algorithm-mobile-tab-name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="algorithm-right-content">
          {algorithms.map((item) => (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              className="algorithm-item"
            >
              <h3 className="algorithm-item-title">{item.name}</h3>
              <div className="algorithm-item-desc">{item.desc}</div>
              <CodeBlock code={item.data} language="javascript" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
