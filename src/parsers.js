import { load as parseYaml } from "js-yaml";

const parsers = {
  json: JSON.parse,
  yaml: parseYaml,
};

export default function parse(content, format) {
  const parser = parsers[format];

  if (!parser) {
    throw new Error(`Formato no soportado: ${format}`);
  }

  return parser(content);
}
