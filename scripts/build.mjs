import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = JSON.parse(await readFile(resolve(root, 'site.json'), 'utf8'));
const styleVersion = createHash('sha256').update(await readFile(resolve(root, 'assets/site.css'))).digest('hex').slice(0, 12);
const e = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const link = (url, text, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${e(url)}">${e(text)}</a>`;
const icon = name => `<img class="link-icon" src="assets/icons/${e(name)}.svg" width="20" height="20" alt="" aria-hidden="true">`;
const iconLink = (url, text, name) => `<a class="icon-link" href="${e(url)}">${icon(name)}<span>${e(text)}</span></a>`;
const nav = [['index.html','About'],['research.html','Research'],['projects.html','Projects'],['publications.html','Publication']];
const tags = items => `<ul class="tags" aria-label="사용 기술">${items.map(item => `<li>${e(item)}</li>`).join('')}</ul>`;
const paper = p => `<article class="paper" id="${e(p.id)}"><p class="eyebrow">${e(p.year)} <span aria-hidden="true">·</span> ${e(p.type)}</p><h3 lang="en">${link(p.source,p.title)}</h3><p class="paper-ko">${e(p.titleKo)}</p><p class="authors" lang="en">${p.authors.map(name => name === site.nameEn ? `<strong>${e(name)}</strong>` : e(name)).join(', ')}</p><p class="venue" lang="en"><i>${e(p.venue)}</i>, ${e(p.volume)}(${e(p.issue)}), ${e(p.pages)} (${e(p.year)}).</p><div class="paper-links">${link(`https://doi.org/${p.doi}`,`DOI ${p.doi}`)}${link(p.source,'논문 정보')}</div></article>`;
const conferencePaper = p => `<article class="paper conference-paper" id="${e(p.id)}"><p class="eyebrow">학회 논문</p><h3>${e(p.title)}</h3><p class="authors">${p.authors.map(name => `${name === site.nameKo ? `<strong>${e(name)}</strong>` : e(name)}${name === p.markedAuthor ? '<sup>*</sup>' : ''}`).join(', ')}</p><p class="venue">(${e(p.affiliation)})</p></article>`;
function page(file, title, description, body) {
  const canonical = new URL(file === 'index.html' ? '' : file, site.url).href;
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(title)} · ${e(site.nameKo)} ${e(site.nameEn)}</title>
  <meta name="description" content="${e(description)}">
  <meta name="theme-color" content="#fbfcfe">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${e(title)} · ${e(site.nameEn)}">
  <meta property="og:description" content="${e(description)}">
  <meta property="og:url" content="${e(canonical)}">
  <link rel="canonical" href="${e(canonical)}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/site.css?v=${styleVersion}">
</head>
<body>
  <a class="skip" href="#main">본문으로 이동</a>
  <header class="masthead"><div class="wrap nav-row"><a class="wordmark" href="index.html" lang="en">Sungmin Park's Resume</a><nav aria-label="주 메뉴">${nav.map(([href,label]) => `<a href="${href}"${href === file ? ' aria-current="page"' : ''} lang="en">${label}</a>`).join('')}</nav></div></header>
  <main id="main" class="wrap" tabindex="-1">${body}</main>
  <footer class="site-footer"><div class="wrap footer-row"><p>${e(site.nameKo)} <span class="footer-divider" aria-hidden="true">/</span> ${e(site.nameEn)}</p><div class="footer-links">${link(site.github,'GitHub')}${link(site.membersUrl,'연구실 구성원')}${link(site.labUrl,'NNL')}</div></div></footer>
</body>
</html>
`;
}

function overviewEntry(entry) {
  const title = entry.titleParts
    ? entry.titleParts.map(part => part.emphasis ? `<strong><em>${e(part.text)}</em></strong>` : e(part.text)).join('')
    : e(entry.text);
  const titleMarkup = entry.url ? `<a href="${e(entry.url)}">${title}</a>` : title;
  const authors = entry.authors ? `<p class="overview-authors">${entry.authors.map(name => `${entry.emphasizedAuthors?.includes(name) ? `<strong><em>${e(name)}</em></strong>` : e(name)}${name === entry.markedAuthor ? '<sup>*</sup>' : ''}`).join(', ')}${entry.affiliation ? `(${e(entry.affiliation)})` : ''}</p>` : '';
  return `<li><p class="overview-entry-title">${titleMarkup}</p>${authors}${entry.status ? `<p class="overview-status">${e(entry.status)}</p>` : ""}</li>`;
}
const homeOverview = `<section class="home-overview" aria-label="논문·프로젝트·수상실적 및 특허 목록">${site.homeHighlights.map(item => `<article class="overview-card" aria-labelledby="overview-${e(item.id)}"><h2 class="overview-category" id="overview-${e(item.id)}">${e(item.label)}</h2><ul class="overview-list">${item.items.concat(item.includePatents ? (site.patents || []).map(p => ({ text: p.title, url: 'publications.html#' + p.id, status: '특허 진행 중 · ' + p.status })) : []).map(overviewEntry).join('')}</ul><div class="overview-links">${link(item.url,item.linkLabel,'underlink overview-link')}${item.includePatents ? link('publications.html#patents','특허 자세히 보기','underlink overview-link') : ''}</div></article>`).join('')}</section>`;
const home = `<section class="hero" aria-labelledby="intro-name"><div class="hero-copy"><p class="eyebrow" lang="en">Robotics &amp; Indoor Localization</p><h1 id="intro-name"><span lang="en">${e(site.nameEn)}</span><span class="ko-name">${e(site.nameKo)}</span></h1><div class="role"><span class="affiliation-line">${icon("research")}<span>${e(site.affiliation)}</span></span>${iconLink(site.labUrl,site.lab,"lab")}</div><div class="contact-info" aria-label="연락처 및 연구자 정보">${iconLink("mailto:" + site.email,site.email,"email")}${iconLink(site.orcid,"ORCID · " + site.orcid.split("/").pop(),"orcid")}</div><div class="actions">${iconLink(site.github,'GitHub','github')}${iconLink('research.html','연구 분야','research')}${iconLink('publications.html','논문 목록','publication')}</div></div><figure class="portrait"><img src="${e(site.portrait)}" width="480" height="600" alt="${e(site.nameKo)} 프로필 사진"><figcaption lang="en">SLAM · ROBOTICS · RADIO MAP</figcaption></figure></section>
${homeOverview}`;

const heading = (eyebrow, title, description) => `<header class="page-heading"><p class="eyebrow">${e(eyebrow)}</p><h1 lang="en">${e(title)}</h1><p>${e(description)}</p></header>`;
const research = `<div class="inner-page">${heading('연구 분야','Research','로봇이 공간을 탐색하고, 위치와 신호를 데이터로 남기는 과정에 관심이 있습니다.')}<div class="research-list">${site.interests.map(item => `<section class="ledger"><div><h2 lang="en">${e(item.name)}</h2><p class="label-ko">${e(item.ko)}</p></div><p>${e(item.description)}</p></section>`).join('')}</div><aside class="research-note"><h2>지도 작성에서 실내 위치 추정까지</h2><p>SLAM으로 만든 공간 지도에 로봇의 경로와 BLE 측정값을 연결합니다. 공개 프로젝트에서 지도 생성, 데이터 수집, Radio Map 시각화 과정을 확인할 수 있습니다.</p>${link('projects.html#radiomap','관련 프로젝트 보기','underlink')}</aside></div>`;
const projectArticles = site.projects.map(p => `<article class="project" id="${e(p.id)}"><div class="project-label"><p class="eyebrow" lang="en">${e(p.category)}</p>${p.image ? `<a class="project-thumbnail" href="${e(p.image)}" aria-label="Radio Map 이미지 크게 보기"><img src="${e(p.image)}" width="1000" height="740" loading="lazy" alt="${e(p.imageAlt)}"></a>` : `<span class="project-symbol" aria-hidden="true">${p.id === 'dds' ? '{ / }' : '&lt; / &gt;'}</span>`}</div><div class="project-content"><h3>${e(p.name)}</h3><p>${e(p.description)}</p><ul class="project-details">${p.details.map(d => `<li>${e(d)}</li>`).join('')}</ul>${tags(p.tags)}${link(p.url,'GitHub에서 프로젝트 보기','underlink')}</div></article>`).join('');
const awardList = entries => `<ul class="award-list">${entries.map(item => `<li><span>${e(item.competition)}</span><strong>${e(item.prize)}</strong></li>`).join('')}</ul>`;
const awards = `<section id="awards" class="works-group"><h2 class="section-heading">수상실적 · Awards</h2><div class="award-grid"><section class="award-category" aria-labelledby="campus-awards"><h3 id="campus-awards">교내</h3>${awardList(site.awards.campus)}<p class="award-project"><span>관련 프로젝트</span>${e(site.awards.project)}</p></section><section class="award-category" aria-labelledby="external-awards"><h3 id="external-awards">교외</h3>${site.awards.external.length ? awardList(site.awards.external) : '<p class="empty-state">등록된 교외 수상실적이 없습니다.</p>'}</section></div></section>`;
const patent = p => `<article class="paper conference-paper" id="${e(p.id)}"><p class="eyebrow">${e(p.status)}</p><h3>${e(p.title)}</h3><p>${e(p.summary)}</p><ul class="project-details">${p.details.map(detail => `<li>${e(detail)}</li>`).join('')}</ul></article>`;
const publicationGroups = [
  ['under-reviews', 'Under reviews'],
  ['international-journals', 'International journals'],
  ['domestic-journals', 'Domestic journals'],
  ['international-proceedings', 'International proceedings'],
  ['domestic-proceedings', 'Domestic proceedings'],
  ['patents', 'Patents']
];
const publicationSections = publicationGroups.map(([id, title]) => {
  const entries = site.publications.filter(p => p.category === id).map(paper)
    .concat(site.conferencePublications.filter(p => p.category === id).map(conferencePaper))
    .concat(id === 'patents' ? (site.patents || []).map(patent) : []);
  return `<section id="${id}" class="works-group publication-group" aria-labelledby="${id}-heading"><h2 class="section-heading" id="${id}-heading" lang="en">${title}</h2>${entries.length ? entries.join('') : '<p class="empty-state">등록된 항목이 없습니다.</p>'}</section>`;
}).join('');
const publications = `<div class="inner-page">${heading('논문·학술대회·특허','Publication','학술지 논문, 학술대회 발표와 특허를 분류별로 정리합니다.')}<nav class="works-index publication-index" aria-label="논문 분류" lang="en">${publicationGroups.map(([id, title]) => link('#' + id, title)).join('')}</nav>${publicationSections}</div>`;
const works = `<div class="inner-page">${heading('프로젝트·수상실적','Projects','이동 로봇과 실내 위치 추정에 관한 공개 프로젝트와 교내·교외 수상 기록입니다.')}<nav class="works-index" aria-label="프로젝트 분류"><a href="#development">프로젝트</a><a href="#awards">수상실적</a></nav><section id="development" class="works-group"><h2 class="section-heading">프로젝트 · Projects</h2><div class="project-list">${projectArticles}</div></section>${awards}<aside class="research-note" id="publications"><h2>논문 · Publication</h2><p>학술지와 학술대회 논문은 Publication 페이지에서 확인할 수 있습니다.</p>${link('publications.html','논문 목록 보기','underlink')}<ul>${site.publications.concat(site.conferencePublications).map(p => `<li id="${e(p.id)}">${link('publications.html#' + p.id, p.titleKo || p.title)}</li>`).join('')}</ul></aside></div>`;
const pages = [
  ['index.html','About',`${site.nameKo}의 SLAM 연구, 이동 로봇 프로젝트, 논문과 수상실적.`,home],
  ['research.html','Research','SLAM, 실내 자율탐사, Radio Map 구축 연구 분야.',research],
  ['projects.html','Projects','이동 로봇과 실내 위치 추정에 관한 공개 프로젝트와 교내·교외 수상실적.',works],
  ['publications.html','Publication','박성민의 심사 중 논문, 국내외 학술지와 학술대회 논문, 특허 목록.',publications]
];
for (const [file,title,description,body] of pages) await writeFile(resolve(root,file),page(file,title,description,body));
await writeFile(resolve(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([file]) => `<url><loc>${new URL(file === 'index.html' ? '' : file,site.url).href}</loc></url>`).join('')}</urlset>\n`);
console.log(`Built ${pages.length} pages for ${site.nameEn}.`);
