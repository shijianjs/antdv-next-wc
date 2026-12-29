import {cp, mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const siteRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const workspaceRoot = dirname(siteRoot);
const upstreamDocs = process.env.ANTDV_NEXT_DOCS
  ?? join(workspaceRoot, '..', '..', 'antdv-next', 'antdv-next', 'docs', 'src', 'pages');
const referenceRoot = join(siteRoot, 'reference', 'upstream', 'pages');
const catalogPath = join(siteRoot, 'src', 'docs', 'catalog.json');
const migratedPath = join(siteRoot, 'src', 'demos', 'migrated.json');

/**
 * Copy only the upstream component pages verbatim so a migration decision can
 * always be checked against the exact Vue source it came from. Guide / blog /
 * home pages are Vue-specific (and belong to antdv-next.com), so the site does
 * not carry them.
 */
async function copyUpstream() {
  await rm(referenceRoot, {recursive: true, force: true});
  await mkdir(referenceRoot, {recursive: true});
  await cp(join(upstreamDocs, 'components'), join(referenceRoot, 'components'), {recursive: true});
}

const GROUP_ORDER = new Map([
  ['通用', 1],
  ['布局', 2],
  ['导航', 3],
  ['数据录入', 4],
  ['数据展示', 5],
  ['反馈', 6],
  ['其他', 7],
]);

/** Read the plain frontmatter the docs generator actually uses. */
function readMetadata(markdown) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(markdown);
  if (!match) return {};
  const metadata = {};
  let groupTitle = '';
  let inGroup = false;
  for (const line of match[1].split(/\r?\n/)) {
    if (/^group:\s*$/.test(line)) {
      inGroup = true;
      continue;
    }
    if (inGroup) {
      const groupField = /^  title:\s*(.*)$/.exec(line);
      if (groupField) {
        groupTitle = groupField[1].trim();
        continue;
      }
      if (/^\S/.test(line)) inGroup = false;
    }
    const field = /^(\w+):\s*(.*)$/.exec(line);
    if (field) metadata[field[1]] = field[2].trim();
  }
  if (groupTitle) metadata.group = groupTitle;
  return metadata;
}

function readGroupOrder(markdown) {
  const match = /^group:\s*\r?\n(?: {2}.*\r?\n)*? {2}order:\s*(\d+)/m.exec(markdown);
  return match ? Number(match[1]) : undefined;
}

function readDemoCols(markdown) {
  const match = /^demo:\s*\r?\n(?: {2}.*\r?\n)*? {2}cols:\s*(\d+)/m.exec(markdown);
  return match ? Number(match[1]) : 1;
}

function readDemos(markdown) {
  const demos = [];
  const pattern = /<demo\s+src="([^"]+)"[^>]*>([\s\S]*?)<\/demo>/g;
  for (const match of markdown.matchAll(pattern)) {
    const source = match[1];
    const label = match[2].replace(/<[^>]+>/g, '').trim();
    demos.push({slug: source.split('/').pop()?.replace(/\.vue$/, '') ?? source, source, label});
  }
  return demos;
}

async function buildCatalog() {
  const migrated = JSON.parse(await readFile(migratedPath, 'utf8'));
  const componentsRoot = join(referenceRoot, 'components');
  const directories = await readdir(componentsRoot, {withFileTypes: true});
  const entries = [];
  for (const directory of directories.filter(entry => entry.isDirectory())) {
    const slug = directory.name;
    const markdown = await readFile(join(componentsRoot, slug, 'index.zh-CN.md'), 'utf8').catch(() => null);
    if (!markdown) continue;
    const metadata = readMetadata(markdown);
    const demos = readDemos(markdown);
    const migratedSlugs = new Set(migrated[slug] ?? []);
    entries.push({
      slug,
      title: metadata.title || slug,
      subtitle: metadata.subtitle || '',
      description: metadata.description || '',
      cover: metadata.cover || '',
      coverDark: metadata.coverDark || '',
      demoCols: readDemoCols(markdown),
      group: metadata.group || '其他',
      groupOrder: readGroupOrder(markdown) ?? GROUP_ORDER.get(metadata.group || '其他') ?? 999,
      demoCount: demos.length,
      migratedDemos: demos.filter(demo => migratedSlugs.has(demo.slug)).map(demo => demo.slug),
      demos,
    });
  }
  entries.sort((left, right) =>
    left.groupOrder - right.groupOrder
    || left.group.localeCompare(right.group)
    || left.title.localeCompare(right.title));
  await mkdir(dirname(catalogPath), {recursive: true});
  await writeFile(catalogPath, `${JSON.stringify({source: 'antdv-next/docs', entries}, null, 2)}\n`);
}

await copyUpstream();
await buildCatalog();
console.log(`imported ${relative(workspaceRoot, referenceRoot)}`);
console.log(`catalog: ${relative(workspaceRoot, catalogPath)}`);
