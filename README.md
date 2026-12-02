# Calculadora de diferencias

[![hexlet-check](https://github.com/jagdevsec/fullstack-javascript-project-103/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-103/actions)
[![ci](https://github.com/jagdevsec/fullstack-javascript-project-103/actions/workflows/ci.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-103/actions/workflows/ci.yml)

Aprenderás a crear aplicaciones de línea de comandos (CLI), analizar y formatear datos en JSON y YAML. Además, explorarás el diseño de la arquitectura de aplicaciones y la escritura de pruebas unitarias.

Proyecto de aprendizaje de Códica: https://app.codica.la/programs/fullstack-javascript
Así debería funcionar: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Stack

- JavaScript

## Instalación

```bash
git clone https://github.com/jagdevsec/fullstack-javascript-project-103.git
cd fullstack-javascript-project-103
npm ci
npm link
```

## Uso

```bash
gendiff -h
gendiff [options] <filepath1> <filepath2>
```

Opciones:

- `-f, --format <type>`: formato de salida
- `-V, --version`: muestra la versión
- `-h, --help`: muestra la ayuda

## Desarrollo

```bash
make install        # instala las dependencias
make lint           # ejecuta ESLint
make test           # ejecuta las pruebas con Vitest
make test-coverage  # ejecuta las pruebas y comprueba el umbral de cobertura
```

### Ejemplo: formato `stylish` (por defecto)

Compara estructuras anidadas en archivos JSON y YAML (`.json`, `.yml`, `.yaml`), que también se pueden mezclar:

```bash
gendiff __fixtures__/file1.json __fixtures__/file2.json
gendiff --format stylish __fixtures__/file1.yml __fixtures__/file2.yaml
```

```
{
    common: {
      + follow: false
        setting1: Value 1
      - setting2: 200
      - setting3: true
      + setting3: null
      + setting4: blah blah
      + setting5: {
            key5: value5
        }
        setting6: {
            doge: {
              - wow: 
              + wow: so much
            }
            key: value
          + ops: vops
        }
    }
    group1: {
      - baz: bas
      + baz: bars
        foo: bar
      - nest: {
            key: value
        }
      + nest: str
    }
  - group2: {
        abc: 12345
        deep: {
            id: 45
        }
    }
  + group3: {
        deep: {
            id: {
                number: 45
            }
        }
        fee: 100500
    }
}
```

### Grabaciones

- Comparación de estructuras anidadas (JSON y YAML) en formato `stylish`: [https://asciinema.org/a/g5cJG4CiJZg07tee](https://asciinema.org/a/g5cJG4CiJZg07tee)
- Ayuda y comparación de archivos JSON planos: [https://asciinema.org/a/eYTAUrpFCjNo2fkN](https://asciinema.org/a/eYTAUrpFCjNo2fkN)
- Comparación de archivos YAML planos: [https://asciinema.org/a/lL1u374HSSn6bUzb](https://asciinema.org/a/lL1u374HSSn6bUzb)

---

<details>
<summary>Pruebas automáticas de Códica</summary>

Las pruebas se ejecutan en cada commit. El archivo `.github/workflows/hexlet-check.yml` es el responsable de ejecutarlas: no lo elimine ni lo renombre, y no cambie el nombre del repositorio.

</details>

## Acerca de Códica

[Códica](https://app.codica.la/) es una escuela de programación: programas de aprendizaje propios con práctica, apoyo de mentores y proyectos reales que quedan en su currículum. Este repositorio es uno de esos proyectos.
