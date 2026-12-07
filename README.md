# Calculadora de diferencias

[![hexlet-check](https://github.com/jagdevsec/fullstack-javascript-project-103/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-103/actions)
[![ci](https://github.com/jagdevsec/fullstack-javascript-project-103/actions/workflows/ci.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-103/actions/workflows/ci.yml)

`gendiff` es una utilidad de línea de comandos que compara dos archivos de configuración y muestra qué cambió entre ellos. Admite JSON y YAML, estructuras anidadas y tres formatos de salida. También se puede usar como biblioteca.

[![Comparación de dos archivos anidados en formato stylish](https://asciinema.org/a/g5cJG4CiJZg07tee.svg)](https://asciinema.org/a/g5cJG4CiJZg07tee)

## Funcionalidades

- Compara archivos `.json`, `.yml` y `.yaml`, que se pueden mezclar entre sí.
- Recorre estructuras anidadas de cualquier profundidad.
- Tres formatos de salida: `stylish` (por defecto), `plain` y `json`.
- Se puede importar como función desde otro programa.

## Stack

- JavaScript (módulos ES) sobre Node.js
- [commander](https://www.npmjs.com/package/commander) para la interfaz de línea de comandos
- [js-yaml](https://www.npmjs.com/package/js-yaml) y [lodash](https://lodash.com/)
- Vitest con umbral de cobertura del 80 %, ESLint y GitHub Actions

## Cómo está hecho

El programa tiene tres etapas independientes:

1. **Lectura.** `src/parsers.js` elige el parser por la extensión del archivo.
2. **Árbol de diferencias.** `src/buildDiff.js` compara los dos objetos y devuelve un árbol donde cada nodo tiene una clave y un tipo: `added`, `removed`, `unchanged`, `changed` o `nested`.
3. **Formato.** Cada archivo de `src/formatters/` convierte ese árbol en texto.

El árbol no sabe nada de cómo se va a mostrar, así que añadir un formato de entrada o de salida consiste en registrar una función más, sin tocar el resto.

```text
bin/gendiff.js      interfaz de línea de comandos
src/
  index.js          función principal
  parsers.js        JSON y YAML
  buildDiff.js      árbol de diferencias
  formatters/       stylish, plain y json
__tests__/          pruebas con Vitest
__fixtures__/       archivos de ejemplo y salidas esperadas
```

## Instalación

Requisitos: Node.js 22 o superior y npm.

```bash
git clone https://github.com/jagdevsec/fullstack-javascript-project-103.git
cd fullstack-javascript-project-103
npm ci
npm link
```

## Uso

```bash
gendiff [options] <filepath1> <filepath2>
```

| Opción | Descripción |
| --- | --- |
| `-f, --format <type>` | Formato de salida: `stylish` (por defecto), `plain` o `json`. |
| `-V, --version` | Muestra la versión. |
| `-h, --help` | Muestra la ayuda. |

Como biblioteca:

```js
import genDiff from "@hexlet/code";

console.log(genDiff("file1.json", "file2.yml", "plain"));
```

### Formato `stylish`

```bash
gendiff __fixtures__/file1.json __fixtures__/file2.json
```

```text
{
    common: {
      + follow: false
        setting1: Value 1
      - setting2: 200
      - setting3: true
      + setting3: null
        setting6: {
            doge: {
              - wow: 
              + wow: so much
            }
            key: value
          + ops: vops
        }
    }
  - group2: {
        abc: 12345
    }
    ...
}
```

### Formato `plain`

```bash
gendiff --format plain __fixtures__/file1.json __fixtures__/file2.json
```

```text
Property 'common.follow' was added with value: false
Property 'common.setting2' was removed
Property 'common.setting3' was updated. From true to null
Property 'common.setting5' was added with value: [complex value]
Property 'group1.nest' was updated. From [complex value] to 'str'
Property 'group2' was removed
...
```

### Formato `json`

Devuelve el árbol de diferencias como JSON, para que lo usen otros programas.

```bash
gendiff --format json __fixtures__/file1.json __fixtures__/file2.json
```

```text
[
  {
    "key": "common",
    "type": "nested",
    "children": [
      {
        "key": "follow",
        "type": "added",
        "value": false
      },
      ...
    ]
  },
  ...
]
```

### Grabaciones

- [Estructuras anidadas (JSON y YAML) en formato `stylish`](https://asciinema.org/a/g5cJG4CiJZg07tee)
- [Formato `plain`](https://asciinema.org/a/bIJXrBSTYmMS9TnU)
- [Formato `json`](https://asciinema.org/a/hPj4hUGXgYc953L6)
- [Ayuda y comparación de archivos JSON planos](https://asciinema.org/a/eYTAUrpFCjNo2fkN)
- [Comparación de archivos YAML planos](https://asciinema.org/a/lL1u374HSSn6bUzb)

## Desarrollo

```bash
make install        # instala las dependencias
make lint           # ejecuta ESLint
make test           # ejecuta las pruebas con Vitest
make test-coverage  # ejecuta las pruebas y comprueba el umbral de cobertura
```

---

<details>
<summary>Pruebas automáticas de Códica</summary>

Las pruebas se ejecutan en cada commit. El archivo `.github/workflows/hexlet-check.yml` es el responsable de ejecutarlas: no lo elimine ni lo renombre, y no cambie el nombre del repositorio.

</details>

## Acerca de Códica

Este repositorio es uno de los proyectos del programa [Desarrollo Fullstack con JavaScript](https://app.codica.la/programs/fullstack-javascript) de [Códica](https://app.codica.la/), una escuela de programación con práctica, apoyo de mentores y proyectos reales.
