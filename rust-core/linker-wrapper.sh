#!/bin/bash
args=(); i=0
for a in "$@"; do
  if [[ "$a" == *.rlib ]]; then n=/tmp/stripped_$((i++))_$(basename "$a"); cp "$a" "$n"; ar d "$n" lib.rmeta 2>/dev/null; args+=("$n"); else args+=("$a"); fi
done
exec wasm-ld "${args[@]}"
