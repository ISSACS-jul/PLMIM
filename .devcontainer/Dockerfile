FROM mcr.microsoft.com/devcontainers/typescript-node:1-20-bookworm

# Dependencias del sistema para Tauri (opcional en pruebas frontend, útiles para contenedor completo)
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
    && apt-get -y install --no-install-recommends \
        build-essential \
        curl \
        libssl-dev \
        pkg-config \
        libwebkit2gtk-4.1-dev \
        libgtk-3-dev \
        libayatana-appindicator3-dev \
        librsvg2-dev \
    && rm -rf /var/lib/apt/lists/*

# Toolchain estable de Rust para validar contratos en src-tauri/
USER node
RUN curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --default-toolchain stable --profile minimal
ENV PATH="/home/node/.cargo/bin:${PATH}"

WORKDIR /workspace
