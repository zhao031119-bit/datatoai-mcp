FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
COPY src ./src
RUN chmod +x ./bin/datatoai-mcp.mjs
ENTRYPOINT ["node", "/app/bin/datatoai-mcp.mjs"]
