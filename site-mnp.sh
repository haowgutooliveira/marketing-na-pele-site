#!/bin/zsh
# Uso (de qualquer pasta), pelo atalho `site-mnp`:
#   site-mnp          derruba e sobe o site (Vite em http://localhost:4300)
#   site-mnp stop     só derruba
#   site-mnp status   diz se está no ar
# - Sobe o site do checkout/worktree em que você está; fora de um checkout do projeto, o desta pasta.
# - Só derruba processos que são deste projeto; se a porta for de outro projeto, avisa e aborta.
# - O site é estático (sem backend): o Vite roda em primeiro plano e Ctrl+C o derruba.
MAIN="$(cd "$(dirname "$0")" && pwd)"
PORT=4300
MARCA="site-marketing-na-pele"

CURRENT="$(git rev-parse --show-toplevel 2>/dev/null)"
if [[ -n "$CURRENT" && -f "$CURRENT/site-mnp.sh" ]]; then
  ROOT="$CURRENT"
else
  ROOT="$MAIN"
fi

# 0 = livre/liberada; 1 = ocupada por outro projeto
free_port() {
  local pid
  for pid in $(lsof -ti :$PORT -sTCP:LISTEN 2>/dev/null); do
    if lsof -p "$pid" 2>/dev/null | grep cwd | grep -q "$MARCA"; then
      kill "$pid" 2>/dev/null; sleep 0.5
    else
      echo "Porta $PORT em uso por outro projeto (pid $pid). Abortando."; return 1
    fi
  done
  # O Vite trava um 2º servidor do mesmo projeto (command-lock): derruba também os deste projeto em outra porta.
  for pid in $(vites_soltos); do kill "$pid" 2>/dev/null; sleep 0.5; done
}

# Vites deste projeto fora da porta padrão (ex.: um servidor antigo em outra porta)
vites_soltos() {
  pgrep -f "$MARCA/node_modules/.bin/vite" 2>/dev/null | while read -r pid; do
    lsof -ti :$PORT -sTCP:LISTEN 2>/dev/null | grep -qx "$pid" || echo "$pid"
  done
}

estado() {
  local s
  lsof -ti :$PORT -sTCP:LISTEN >/dev/null 2>&1 && s="no ar" || s="parado"
  echo "Site Marketing na Pele (http://localhost:$PORT): $s"
  local p
  for p in $(vites_soltos); do echo "  Atenção: outro Vite deste projeto fora da porta $PORT (pid $p); \`site-mnp\` o derruba ao subir."; done
}

case "$1" in
  status) estado; exit 0 ;;
  stop) free_port && estado; exit $? ;;
esac

free_port || exit 1

[[ -d "$ROOT/node_modules" ]] || { echo "Sem dependências. Rode: cd $ROOT && npm install"; exit 1; }
[[ -f "$ROOT/.env" ]] || echo "Aviso: falta o .env (copie de .env.example e preencha): sem ele o formulário não grava no Supabase."

cd "$ROOT" || exit 1
echo "▶ Site: http://localhost:$PORT  (a partir de: $ROOT)"
npm run dev
