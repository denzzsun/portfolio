.PHONY: dev restart up down

PORT ?= 9991

dev:
	npm ci
	npm run dev

restart:
	-@pids=$$(lsof -ti tcp:$(PORT)); test -z "$$pids" || kill $$pids
	-@docker compose down --remove-orphans
	@docker compose up -d --build
	@echo "Running at http://localhost:$(PORT)"

up:
	@docker compose up -d --build
	@echo "Running at http://localhost:$(PORT)"

down:
	@docker compose down
