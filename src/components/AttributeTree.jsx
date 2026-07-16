function createNode(name) {
  return {
    name,
    children: new Map(),
    attributes: [],
  }
}

function buildAttributeTree(attributes, groups) {
  const root = createNode('root')
  const groupMap = new Map(
    groups.map((group) => [group.id, group.name]),
  )

  attributes.forEach((attribute) => {
    const groupName =
      groupMap.get(attribute.group) ?? attribute.group

    const fullPath = [groupName, ...attribute.path]

    let currentNode = root

    fullPath.forEach((pathName) => {
      if (!currentNode.children.has(pathName)) {
        currentNode.children.set(
          pathName,
          createNode(pathName),
        )
      }

      currentNode = currentNode.children.get(pathName)
    })

    currentNode.attributes.push(attribute)
  })

  return root
}

function AttributeIcon({ attribute }) {
  if (attribute.icon) {
    return (
      <img
        className="tree-attribute-icon"
        src={attribute.icon}
        alt=""
      />
    )
  }

  return (
    <span className="tree-attribute-placeholder">
      {attribute.index}
    </span>
  )
}

function TreeNode({
  node,
  vector,
  depth = 0,
}) {
  const childNodes = Array.from(node.children.values())

  return (
    <div
      className="attribute-tree-node"
      style={{
        '--tree-depth': depth,
      }}
    >
      {node.name !== 'root' && (
        <div className="attribute-tree-heading">
          {node.name}
        </div>
      )}

      {node.attributes.map((attribute) => {
        const value = vector[attribute.index - 1]
        const active = value === 1

        return (
          <div
            key={attribute.id}
            className={`tree-attribute-row ${
              active ? 'active' : ''
            }`}
          >
            <span className="tree-attribute-index">
              {attribute.index}
            </span>

            <AttributeIcon attribute={attribute} />

            <div className="tree-attribute-text">
              <strong>{attribute.name}</strong>
            </div>

            <span className="tree-attribute-value">
              {value}
            </span>
          </div>
        )
      })}

      {childNodes.map((childNode) => (
        <TreeNode
          key={`${depth}-${childNode.name}`}
          node={childNode}
          vector={vector}
          depth={depth + 1}
        />
      ))}
    </div>
  )
}

function AttributeTree({
  attributes,
  groups,
  vector,
}) {
  const tree = buildAttributeTree(attributes, groups)

  return (
    <div className="attribute-tree">
      <TreeNode
        node={tree}
        vector={vector}
      />
    </div>
  )
}

export default AttributeTree