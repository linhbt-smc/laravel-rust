# Môi trường dev cho Laravel for Rust: Rust (>= 1.99) + Node.js LTS + laravel CLI
FROM rust:1-bookworm

# Node.js LTS (frontend Inertia/React/Vite)
RUN curl -fsSL https://deb.nodesource.com/setup_lts.x | bash - \
 && apt-get install -y --no-install-recommends nodejs default-mysql-client \
 && rm -rf /var/lib/apt/lists/*

# laravel CLI (cài vào ~/.laravel/bin)
RUN curl -fsSL https://laravel.com/install.sh | sh
ENV PATH="/root/.laravel/bin:${PATH}"

COPY entrypoint.sh /usr/local/bin/entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/entrypoint.sh && chmod +x /usr/local/bin/entrypoint.sh

WORKDIR /app
EXPOSE 8000 5173
ENTRYPOINT ["entrypoint.sh"]
CMD ["laravel", "dev"]
