import _ from "lodash";

const SPACES_PER_LEVEL = 4;
const SIGN_WIDTH = 2;

const getIndent = (depth) => " ".repeat(depth * SPACES_PER_LEVEL);
const getSignIndent = (depth) => " ".repeat(depth * SPACES_PER_LEVEL - SIGN_WIDTH);

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) {
    return String(value);
  }

  const lines = Object.entries(value).map(
    ([key, nestedValue]) => `${getIndent(depth + 1)}${key}: ${stringify(nestedValue, depth + 1)}`,
  );

  return ["{", ...lines, `${getIndent(depth)}}`].join("\n");
};

const formatLine = (depth, sign, key, value) =>
  `${getSignIndent(depth)}${sign} ${key}: ${stringify(value, depth)}`;

const iter = (nodes, depth) => nodes.flatMap((node) => {
  switch (node.type) {
    case "added":
      return formatLine(depth, "+", node.key, node.value);
    case "removed":
      return formatLine(depth, "-", node.key, node.value);
    case "unchanged":
      return formatLine(depth, " ", node.key, node.value);
    case "changed":
      return [
        formatLine(depth, "-", node.key, node.value1),
        formatLine(depth, "+", node.key, node.value2),
      ];
    case "nested":
      return [
        `${getSignIndent(depth)}  ${node.key}: {`,
        ...iter(node.children, depth + 1),
        `${getIndent(depth)}}`,
      ];
    default:
      throw new Error(`Tipo de nodo desconocido: ${node.type}`);
  }
});

const formatStylish = (tree) => ["{", ...iter(tree, 1), "}"].join("\n");

export default formatStylish;
