import { build } from "esbuild";
import { writeFileSync } from "node:fs";
const result = await build({
  entryPoints: ["web.tsx"],
  bundle: true,
  write: false,
  minify: true,
  alias: {
    "react-native": "react-native-web",
    "lucide-react-native": "lucide-react",
    "expo-image-picker": "./picker.ts",
  },
  define: { "process.env.NODE_ENV": '"production"', __DEV__: "false" },
});
writeFileSync(
  "Vitalia.html",
  `<!doctype html><html lang="en"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Vitalia</title><style>body{margin:0;background:#dae6ec}#root{display:flex;height:100vh;height:100dvh;max-width:520px;margin:auto;background:#f5f8fa;box-shadow:0 0 50px #15394d16;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);box-sizing:border-box}*{scrollbar-width:none}</style><div id=root></div><script>${result.outputFiles[0].text.replaceAll("</script", "<\\/script")}</script></html>`,
);
