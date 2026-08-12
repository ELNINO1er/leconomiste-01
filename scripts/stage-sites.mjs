import { copyFile, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

await rm("dist", { force: true, recursive: true });
await cp(".open-next", "dist/server", { recursive: true });
const handlerPath = "dist/server/server-functions/default/handler.mjs";
const handler = await readFile(handlerPath, "utf8");
await writeFile(
  handlerPath,
  [
    'import * as __nodeAssert from "node:assert";',
    'import * as __nodeBuffer from "node:buffer";',
    'import * as __nodeCrypto from "node:crypto";',
    'import * as __nodeEvents from "node:events";',
    'import * as __nodeFs from "node:fs";',
    'import * as __nodeHttp from "node:http";',
    'import * as __nodeHttps from "node:https";',
    'import * as __nodeOs from "node:os";',
    'import * as __nodePath from "node:path";',
    'import * as __nodeQuerystring from "node:querystring";',
    'import * as __nodeStream from "node:stream";',
    'import * as __nodeStringDecoder from "node:string_decoder";',
    'import * as __nodeUrl from "node:url";',
    'import * as __nodeUtil from "node:util";',
    'import * as __nodeZlib from "node:zlib";',
    "const __nodeModules = {",
    '  assert: __nodeAssert, buffer: __nodeBuffer, crypto: __nodeCrypto,',
    '  events: __nodeEvents, fs: __nodeFs, http: __nodeHttp, https: __nodeHttps,',
    '  os: __nodeOs, path: __nodePath, querystring: __nodeQuerystring,',
    '  stream: __nodeStream, string_decoder: __nodeStringDecoder, url: __nodeUrl,',
    '  util: __nodeUtil, zlib: __nodeZlib,',
    "};",
    'const require = (id) => {',
    '  const key = id.startsWith("node:") ? id.slice(5) : id;',
    "  if (key in __nodeModules) return __nodeModules[key];",
    '  throw new Error(`Unsupported runtime require: ${id}`);',
    "};",
    handler,
  ].join("\n"),
);
await copyFile("dist/server/worker.js", "dist/server/index.js");
await cp(".open-next/assets", "dist/client", { recursive: true });
await mkdir("dist/.openai", { recursive: true });
await copyFile(".openai/hosting.json", "dist/.openai/hosting.json");
