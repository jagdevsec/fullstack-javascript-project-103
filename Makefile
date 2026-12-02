install:
	npm install

gendiff:
	node bin/gendiff.js -h

lint:
	npx eslint .

test:
	npm test

test-coverage:
	npm run test:coverage

publish:
	npm publish --dry-run

.PHONY: install gendiff lint test test-coverage publish
