import React, { useEffect, useRef } from "react";
import hljs from "highlight.js";
import "highlight.js/styles/atom-one-dark.css";

interface CodeBlockProps {
  code: string;
  language?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = "javascript",
}) => {
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current) {
      hljs.highlightElement(codeRef.current);
    }
  }, [code, language]);

  // 关键：去除代码的多余缩进，保证顶格对齐
  const formatCode = (str: string) => {
    const lines = str.trim().split("\n");
    // 找到非空行的最小缩进
    const minIndent = lines
      .filter((line) => line.trim())
      .reduce((min, line) => {
        const indent = line.match(/^\s*/)?.[0].length || 0;
        return Math.min(min, indent);
      }, Infinity);
    return lines.map((line) => line.slice(minIndent)).join("\n");
  };

  const formattedCode = formatCode(code);

  return (
    <div
      className="code-block"
      style={{
        width: "100%",
        overflowX: "auto", // 横向滚动，避免强制换行
        textAlign: "left", // 强制左对齐，解决“居中”问题
      }}
    >
      <pre
        style={{
          margin: 0,
          padding: "16px",
          borderRadius: "8px",
          fontSize: "13px",
          lineHeight: "1.6",
          background: "#282c34",
          color: "#abb2bf",
          fontFamily: "Menlo, Monaco, Consolas, monospace",
          textAlign: "left", // 再次强制左对齐
          whiteSpace: "pre", // 关键：保留所有空格和换行，不自动换行
        }}
      >
        <code ref={codeRef} className={`language-${language}`}>
          {formattedCode}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;
