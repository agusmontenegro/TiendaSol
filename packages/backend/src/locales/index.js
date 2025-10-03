import fs from "node:fs/promises";
import path from "node:path";

export async function cargarLocales() {
    const basePath = path.resolve("./src/locales");
    const [es, en, pt] = await Promise.all([
        fs.readFile(path.join(basePath, "es.json"), "utf-8"),
        fs.readFile(path.join(basePath, "en.json"), "utf-8"),
        fs.readFile(path.join(basePath, "pt.json"), "utf-8")
    ]);

    return {
        es: JSON.parse(es),
        en: JSON.parse(en),
        pt: JSON.parse(pt)
    };
}