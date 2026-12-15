.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara598 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara598 demo

grafico:
	./bin/ara598 grafico > assets/grafico.svg

serve:
	./bin/ara598 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara598 grafico > /tmp/ara598-grafico-check.svg
	diff assets/grafico.svg /tmp/ara598-grafico-check.svg
	./bin/ara598 demo > /dev/null
	./bin/ara598 analisar exemplo/observacoes.json > /dev/null
	./bin/ara598 csv exemplo/observacoes.json > /dev/null

clean:
	rm -rf node_modules dist
