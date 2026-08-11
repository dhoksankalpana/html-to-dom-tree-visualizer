import { useState } from "react";
import "./App.css";

function App() {
  const [htmlCode, setHtmlCode] = useState(
`<div class="container">
  <h1>Hello World</h1>
  <p>This is my DOM Tree.</p>
  <button>Click Me</button>
</div>`
  );

  const [domTree, setDomTree] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);

  const createDOMTree = () => {
    const parser = new DOMParser();
    const document = parser.parseFromString(htmlCode, "text/html");

    const root = document.body.firstElementChild;

    if (!root) {
      setDomTree(null);
      return;
    }

    const convertNode = (node) => {
      const treeNode = {
        type: node.nodeType === Node.TEXT_NODE ? "text" : "element",
        name:
          node.nodeType === Node.TEXT_NODE
            ? node.textContent.trim()
            : node.tagName.toLowerCase(),
        attributes: {},
        children: [],
      };

      if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.attributes).forEach((attribute) => {
          treeNode.attributes[attribute.name] = attribute.value;
        });

        Array.from(node.childNodes).forEach((child) => {
          if (
            child.nodeType === Node.ELEMENT_NODE ||
            (child.nodeType === Node.TEXT_NODE &&
              child.textContent.trim() !== "")
          ) {
            treeNode.children.push(convertNode(child));
          }
        });
      }

      return treeNode;
    };

    setDomTree(convertNode(root));
  };

  const clearEditor = () => {
    setHtmlCode("");
    setDomTree(null);
    setSelectedNode(null);
  };

  return (
    <div className="app">

      <header className="header">
        <div>
          <h1>DOM Tree Visualizer</h1>
          <p>Convert HTML structure into a visual DOM tree</p>
        </div>

        <div className="header-badge">
          React Project
        </div>
      </header>

      <main className="main-container">

        {/* HTML EDITOR */}

        <section className="panel editor-panel">

          <div className="panel-header">
            <div>
              <h2>HTML Code</h2>
              <span>Enter your HTML structure</span>
            </div>

            <button
              className="clear-button"
              onClick={clearEditor}
            >
              Clear
            </button>
          </div>

          <textarea
            value={htmlCode}
            onChange={(e) => setHtmlCode(e.target.value)}
            className="code-editor"
            spellCheck="false"
          />

          <button
            className="generate-button"
            onClick={createDOMTree}
          >
            Generate DOM Tree
          </button>

        </section>

        {/* DOM TREE */}

        <section className="panel tree-panel">

          <div className="panel-header">
            <div>
              <h2>DOM Tree</h2>
              <span>Visual representation of your HTML</span>
            </div>

            <div className="dom-status">
              {domTree ? "DOM Created" : "Waiting"}
            </div>
          </div>

          <div className="tree-container">

            {!domTree && (
              <div className="empty-state">
                <div className="empty-icon">
                  &lt;/&gt;
                </div>

                <h3>No DOM Tree Yet</h3>

                <p>
                  Enter HTML on the left and click
                  <strong> Generate DOM Tree</strong>
                </p>
              </div>
            )}

            {domTree && (
              <DOMNode
                node={domTree}
                level={0}
                selectedNode={selectedNode}
                setSelectedNode={setSelectedNode}
              />
            )}

          </div>

        </section>

      </main>

      <section className="info-section">

        <div className="info-card">
          <span className="info-number">01</span>

          <div>
            <h3>Write HTML</h3>
            <p>
              Enter HTML elements in the code editor.
            </p>
          </div>
        </div>

        <div className="info-card">
          <span className="info-number">02</span>

          <div>
            <h3>Parse HTML</h3>
            <p>
              DOMParser converts the HTML into DOM nodes.
            </p>
          </div>
        </div>

        <div className="info-card">
          <span className="info-number">03</span>

          <div>
            <h3>View DOM</h3>
            <p>
              The HTML structure is displayed as a tree.
            </p>
          </div>
        </div>

      </section>

      {selectedNode && (
        <section className="selected-section">

          <h2>Selected Node</h2>

          <div className="selected-content">

            <div>
              <span>Type</span>
              <strong>{selectedNode.type}</strong>
            </div>

            <div>
              <span>Element</span>
              <strong>{selectedNode.name}</strong>
            </div>

            <div>
              <span>Children</span>
              <strong>
                {selectedNode.children.length}
              </strong>
            </div>

          </div>

        </section>
      )}

    </div>
  );
}


/* DOM TREE NODE */

function DOMNode({
  node,
  level,
  selectedNode,
  setSelectedNode
}) {

  const [expanded, setExpanded] = useState(true);

  const hasChildren = node.children.length > 0;

  const isSelected = selectedNode === node;

  if (node.type === "text") {
    return (
      <div
        className={`tree-text ${
          isSelected ? "selected" : ""
        }`}
        style={{
          marginLeft: `${level * 28}px`
        }}
        onClick={() => setSelectedNode(node)}
      >

        <span className="branch">
          └──
        </span>

        <span className="text-node">
          "{node.name}"
        </span>

      </div>
    );
  }

  return (
    <div className="dom-node">

      <div
        className={`node-row ${
          isSelected ? "selected" : ""
        }`}
        style={{
          marginLeft: `${level * 28}px`
        }}
        onClick={() => setSelectedNode(node)}
      >

        {hasChildren ? (
          <button
            className="expand-button"
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
          >
            {expanded ? "▼" : "▶"}
          </button>
        ) : (
          <span className="empty-arrow"></span>
        )}

        <span className="branch">
          {level === 0 ? "" : "├──"}
        </span>

        <span className="element-icon">
          &lt;&gt;
        </span>

        <span className="element-name">
          {node.name}
        </span>

        {Object.entries(node.attributes).map(
          ([key, value]) => (
            <span
              className="attribute"
              key={key}
            >
              {key}="{value}"
            </span>
          )
        )}

      </div>

      {expanded &&
        node.children.map((child, index) => (
          <DOMNode
            key={index}
            node={child}
            level={level + 1}
            selectedNode={selectedNode}
            setSelectedNode={setSelectedNode}
          />
        ))}

    </div>
  );
}

export default App;