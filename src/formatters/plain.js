import _ from "lodash";

const formatValue = (value) => {
  if (_.isPlainObject(value) || Array.isArray(value)) {
    return "[complex value]";
  }
  if (typeof value === "string") {
    return `'${value}'`;
  }
  return String(value);
};

const iter = (nodes, parentPath) => nodes.flatMap((node) => {
  const property = [...parentPath, node.key].join(".");

  switch (node.type) {
    case "added":
      return `Property '${property}' was added with value: ${formatValue(node.value)}`;
    case "removed":
      return `Property '${property}' was removed`;
    case "changed":
      return `Property '${property}' was updated. From ${formatValue(node.value1)} to ${formatValue(node.value2)}`;
    case "unchanged":
      return [];
    case "nested":
      return iter(node.children, [...parentPath, node.key]);
    default:
      throw new Error(`Tipo de nodo desconocido: ${node.type}`);
  }
});

const formatPlain = (tree) => iter(tree, []).join("\n");

export default formatPlain;
