# Dree

Browser leve e minimalista (Rust + Tauri + TypeScript).

## Atalhos

- Ctrl+S: pesquisa
- Ctrl+B: barra lateral

## Compilar

Faz push para o GitHub. Em Actions, descarrega o artefacto `dree-linux`.

## Correr no Void (glibc)

    sudo xbps-install -S libwebkit2gtk41 gtk+3 unzip
    unzip dree-linux.zip
    chmod +x dree
    ./dree
