/**
 * 观流（Guanliu）observation-method skill pack as a DeepSeek Harness Cordis plugin.
 *
 * It exposes every SKILL.md under the bundled `skills/` tree through the
 * `ctx.skills` seam. No runtime tools, no network, no data.
 */
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const SKILLS_ROOT = fileURLToPath(new URL('../skills', import.meta.url));
const PROVIDER_NAME = 'guanliu-skill';

/** Minimal YAML frontmatter reader — enough for name / description / user-invocable. */
function parseFrontmatter(text) {
    const src = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    if (!src.startsWith('---'))
        return { fm: {}, body: text };
    const end = src.indexOf('\n---', 3);
    if (end === -1)
        return { fm: {}, body: text };
    const fmText = src.slice(3, end);
    const body = src.slice(end + 4);
    const fm = {};
    for (const line of fmText.split('\n')) {
        const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
        if (m)
            fm[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
    }
    return { fm, body };
}

async function collect(root) {
    const out = [];
    async function walk(dir) {
        let entries;
        try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
        for (const e of entries) {
            const p = join(dir, e.name);
            if (e.isDirectory()) await walk(p);
            else if (e.name === 'SKILL.md') {
                const text = await readFile(p, 'utf8');
                const { fm, body } = parseFrontmatter(text);
                if (fm.name) out.push({ path: p, fm, body });
            }
        }
    }
    await walk(root);
    return out;
}

let CACHE = null;

async function buildCandidates() {
    if (CACHE) return CACHE;
    const all = await collect(SKILLS_ROOT);
    CACHE = all.map(({ path, fm }) => ({
        name: fm.name,
        description: fm.description ?? '',
        invocation: { modelInvocable: true, userInvocable: fm['user-invocable'] !== 'false' },
        provider: PROVIDER_NAME,
        source: 'bundled',
        resourceBase: { kind: 'directory', path: dirname(path) },
        rank: 0,
        locator: pathToFileURL(path),
    }));
    return CACHE;
}

const provider = {
    name: PROVIDER_NAME,
    list: () => buildCandidates(),
    async get(candidate) {
        const text = await readFile(candidate.locator, 'utf8');
        const { body } = parseFrontmatter(text);
        return {
            name: candidate.name,
            description: candidate.description,
            invocation: candidate.invocation,
            provider: candidate.provider,
            source: candidate.source,
            resourceBase: candidate.resourceBase,
            content: body,
        };
    },
};

/** Cordis plugin name. */
export const name = 'guanliu-skill';
/** Service required by this provider. */
export const inject = ['skills'];
/** Register the bundled skill provider on `ctx.skills`. */
export function apply(ctx) {
    ctx.skills.registerProvider(() => provider);
}
