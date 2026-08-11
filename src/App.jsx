import { useState } from "react";
import "./App.css";

/*
  Default HTML shown when the application starts
*/
const DEFAULT_HTML = `<div class="container">
  <h1>Hello World</h1>
  <p>Welcome to my website</p>
  <button>Click Me</button>
</div>`;


/*
  Convert a DOM node into our own tree object.
*/
function convertDOMNode(node) {

  // TEXT NODE
  if (node.nodeType === Node.TEXT_NODE) {

    const text = node.textContent.trim();

    if (!text) {
      return null;
    }

    return {
      id: crypto.randomUUID(),
      type: "text",
      tagName: "#text",
      textContent: text,
      attributes: [],
      children: []
    };
  }


  // ELEMENT NODE
  if (node.nodeType === Node.ELEMENT_NODE) {

    const attributes = Array.from(node.attributes).map(
      (attribute) => ({
        name: attribute.name,
        value: attribute.value
      })
    );

    const children = Array.from(node.childNodes)
      .map(convertDOMNode)
      .filter(Boolean);

    return {
      id: crypto.randomUUID(),
      type: "element",
      tagName: node.tagName.toLowerCase(),
      textContent: "",
      attributes,
      children
    };
  }

  return null;
}


/*
  Convert complete HTML string into a DOM tree.
*/
function parseHTML(html) {

  const parser = new DOMParser();

  const document = parser.parseFromString(
    html,
    "text/html"
  );

  const bodyChildren = Array.from(
    document.body.childNodes
  );

  return bodyChildren
    .map(convertDOMNode)
    .filter(Boolean);
}


/*
  MAIN APPLICATION
*/
function App() {

  const [htmlCode, setHtmlCode] =
    useState(DEFAULT_HTML);

  const [domTree, setDomTree] =
    useState([]);

  const [selectedNode, setSelectedNode] =
    useState(null);

  const [error, setError] =
    useState("");


  /*
    Generate DOM Tree
  */
  const generateDOMTree = () => {

    setError("");
    setSelectedNode(null);

    if (!htmlCode.trim()) {

      setDomTree([]);

      setError(
        "Please enter some HTML code first."
      );

      return;
    }

    try {

      const tree = parseHTML(htmlCode);

      if (tree.length === 0) {

        setDomTree([]);

        setError(
          "No valid HTML elements were found."
        );

        return;
      }

      setDomTree(tree);

    } catch (err) {

      console.error(err);

      setDomTree([]);

      setError(
        "Unable to parse the HTML code."
      );
    }
  };


  /*
    Clear everything
  */
  const clearAll = () => {

    setHtmlCode("");

    setDomTree([]);

    setSelectedNode(null);

    setError("");
  };


  /*
    Load sample HTML
  */
  const loadSample = () => {

    setHtmlCode(DEFAULT_HTML);

    setDomTree([]);

    setSelectedNode(null);

    setError("");
  };


  return (
    <div className="app">

      {/* ================= HEADER ================= */}

      <header className="top-header">

        <div className="brand-section">

          <div className="logo">
            &lt;/&gt;
          </div>

          <div>

            <h1>
              HTML to DOM Tree Visualizer
            </h1>

            <p>
              Convert HTML structure into a visual DOM tree
            </p>

          </div>

        </div>


        <div className="technology-badge">
          React + DOMParser
        </div>

      </header>


      {/* ================= MAIN CONTENT ================= */}

      <main className="main-content">


        {/* ================= HTML EDITOR ================= */}

        <section className="editor-card">

          <div className="section-header">

            <div>

              <h2>
                HTML Code Editor
              </h2>

              <p>
                Enter your HTML structure below
              </p>

            </div>

            <div className="editor-actions">

              <button
                className="secondary-button"
                onClick={loadSample}
              >
                Load Sample
              </button>

              <button
                className="clear-button"
                onClick={clearAll}
              >
                Clear
              </button>

            </div>

          </div>


          <div className="editor-wrapper">

            <div className="line-numbers">

              {htmlCode.split("\n").map(
                (_, index) => (
                  <span key={index}>
                    {index + 1}
                  </span>
                )
              )}

            </div>


            <textarea
              className="html-editor"
              value={htmlCode}
              onChange={(event) =>
                setHtmlCode(event.target.value)
              }
              spellCheck="false"
              placeholder="Enter HTML code here..."
            />

          </div>


          {error && (
            <div className="error-message">
              ⚠ {error}
            </div>
          )}


          <button
            className="generate-button"
            onClick={generateDOMTree}
          >
            <span>⚡</span>
            Generate DOM Tree
          </button>

        </section>


        {/* ================= DOM TREE ================= */}

        <section className="tree-card">

          <div className="section-header">

            <div>

              <h2>
                DOM Tree
              </h2>

              <p>
                Visual representation of your HTML
              </p>

            </div>


            <div className="tree-status">

              <span
                className={
                  domTree.length > 0
                    ? "status-dot active"
                    : "status-dot"
                }
              />

              {domTree.length > 0
                ? "DOM Generated"
                : "Waiting"}

            </div>

          </div>


          <div className="tree-view">

            {domTree.length === 0 ? (

              <div className="empty-tree">

                <div className="empty-tree-icon">
                  🌳
                </div>

                <h3>
                  No DOM Tree Available
                </h3>

                <p>
                  Enter HTML code and click
                  <strong>
                    {" "}Generate DOM Tree
                  </strong>
                </p>

              </div>

            ) : (

              <div className="tree-root">

                {domTree.map((node) => (

                  <DOMNode
                    key={node.id}
                    node={node}
                    level={0}
                    selectedNode={selectedNode}
                    setSelectedNode={setSelectedNode}
                  />

                ))}

              </div>

            )}

          </div>

        </section>


        {/* ================= NODE INFORMATION ================= */}

        <section className="information-card">

          <div className="information-header">

            <div>

              <h2>
                Selected Node Information
              </h2>

              <p>
                Click any node in the DOM tree
                to inspect its details
              </p>

            </div>

          </div>


          {!selectedNode ? (

            <div className="no-selection">

              <div className="selection-icon">
                ⓘ
              </div>

              <p>
                Select a DOM node to view
                its information
              </p>

            </div>

          ) : (

            <NodeInformation
              node={selectedNode}
            />

          )}

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <p>
          HTML to DOM Tree Visualizer
        </p>

        <span>
          Built with React.js
        </span>

      </footer>

    </div>
  );
}


/*
  ======================================================
  DOM NODE COMPONENT
  ======================================================
*/

function DOMNode({
  node,
  level,
  selectedNode,
  setSelectedNode
}) {

  const [expanded, setExpanded] =
    useState(true);


  const hasChildren =
    node.children.length > 0;


  const isSelected =
    selectedNode?.id === node.id;


  const toggleExpanded = (event) => {

    event.stopPropagation();

    setExpanded(
      (previous) => !previous
    );
  };


  const selectNode = () => {

    setSelectedNode(node);
  };


  /*
    TEXT NODE
  */

  if (node.type === "text") {

    return (

      <div
        className={`tree-node text-tree-node ${
          isSelected
            ? "selected-node"
            : ""
        }`}
        style={{
          marginLeft:
            `${level * 32}px`
        }}
        onClick={selectNode}
      >

        <span className="tree-line">
          └──
        </span>

        <span className="text-icon">
          T
        </span>

        <span className="text-content">
          "{node.textContent}"
        </span>

      </div>

    );
  }


  /*
    ELEMENT NODE
  */

  return (

    <div className="dom-node-wrapper">

      <div
        className={`tree-node ${
          isSelected
            ? "selected-node"
            : ""
        }`}
        style={{
          marginLeft:
            `${level * 32}px`
        }}
        onClick={selectNode}
      >


        {hasChildren ? (

          <button
            className="expand-button"
            onClick={toggleExpanded}
            aria-label={
              expanded
                ? "Collapse node"
                : "Expand node"
            }
          >
            {expanded ? "▼" : "▶"}
          </button>

        ) : (

          <span className="expand-placeholder" />

        )}


        {level > 0 && (

          <span className="tree-line">
            ├──
          </span>

        )}


        <span className="element-icon">
          &lt;&gt;
        </span>


        <span className="tag-name">
          {node.tagName}
        </span>


        {node.attributes.length > 0 && (

          <div className="attribute-list">

            {node.attributes.map(
              (attribute) => (

                <span
                  className="attribute"
                  key={
                    `${node.id}-${attribute.name}`
                  }
                >

                  {attribute.name}=
                  <span className="attribute-value">
                    "{attribute.value}"
                  </span>

                </span>

              )
            )}

          </div>

        )}

      </div>


      {expanded && hasChildren && (

        <div className="children-container">

          {node.children.map((child) => (

            <DOMNode
              key={child.id}
              node={child}
              level={level + 1}
              selectedNode={selectedNode}
              setSelectedNode={setSelectedNode}
            />

          ))}

        </div>

      )}

    </div>

  );
}


/*
  ======================================================
  NODE INFORMATION COMPONENT
  ======================================================
*/

function NodeInformation({
  node
}) {

  return (

    <div className="node-information">


      <div className="info-item">

        <span className="info-label">
          Node Type
        </span>

        <span className="info-value type-value">
          {node.type === "element"
            ? "Element Node"
            : "Text Node"}
        </span>

      </div>


      <div className="info-item">

        <span className="info-label">
          Tag Name
        </span>

        <span className="info-value">
          {node.tagName}
        </span>

      </div>


      <div className="info-item">

        <span className="info-label">
          Children
        </span>

        <span className="info-value">
          {node.children.length}
        </span>

      </div>


      <div className="info-item attributes-info">

        <span className="info-label">
          Attributes
        </span>


        {node.attributes.length === 0 ? (

          <span className="no-attributes">
            No attributes
          </span>

        ) : (

          <div className="selected-attributes">

            {node.attributes.map(
              (attribute) => (

                <div
                  className="selected-attribute"
                  key={attribute.name}
                >

                  <span>
                    {attribute.name}
                  </span>

                  <strong>
                    "{attribute.value}"
                  </strong>

                </div>

              )
            )}

          </div>

        )}

      </div>


      {node.type === "text" && (

        <div className="info-item">

          <span className="info-label">
            Text Content
          </span>

          <span className="info-value">
            "{node.textContent}"
          </span>

        </div>

      )}

    </div>

  );
}


export default App;