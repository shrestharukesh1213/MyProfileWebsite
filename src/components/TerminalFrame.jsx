import React from "react";

function TerminalFrame({ path, children }) {
  return (
    <div className="terminal-window">
      <div className="terminal-header">
        <div className="terminal-buttons">
          <span className="dot dot-close"></span>
          <span className="dot dot-minimize"></span>
          <span className="dot dot-maximize"></span>
        </div>
        <div className="terminal-title">{path}</div>
        <div className="terminal-placeholder"></div>
      </div>
      <div className="terminal-content">
        {children}
      </div>
    </div>
  );
}

export default TerminalFrame;
