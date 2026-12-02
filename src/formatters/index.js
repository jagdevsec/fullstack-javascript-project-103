import formatStylish from "./stylish.js";
import formatPlain from "./plain.js";

const formatters = {
  stylish: formatStylish,
  plain: formatPlain,
};

export default function format(tree, formatName) {
  const formatter = formatters[formatName];

  if (!formatter) {
    throw new Error(`Formato de salida no soportado: ${formatName}`);
  }

  return formatter(tree);
}
