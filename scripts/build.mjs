import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = JSON.parse(await readFile(resolve(root, 'site.json'), 'utf8'));
const e = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const link = (url, text, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${e(url)}">${e(text)}</a>`;
const nav = [['index.html','About'],['research.html','Research'],['projects.html','Projects']];
const tags = items => `<ul class="tags" aria-label="사용 기술">${items.map(item => `<li>${e(item)}</li>`).join('')}</ul>`;
const paper = p => `<article class="paper" id="${e(p.id)}"><p class="eyebrow">${e(p.year)} <span aria-hidden="true">·</span> ${e(p.type)}</p><h2 lang="en">${link(p.source,p.title)}</h2><p class="paper-ko">${e(p.titleKo)}</p><p class="authors" lang="en">${p.authors.map(name => name === site.nameEn ? `<strong>${e(name)}</strong>` : e(name)).join(', ')}</p><p class="venue" lang="en"><i>${e(p.venue)}</i>, ${e(p.volume)}(${e(p.issue)}), ${e(p.pages)} (${e(p.year)}).</p><div class="paper-links">${link(`https://doi.org/${p.doi}`,`DOI ${p.doi}`)}${link(p.source,'논문 정보')}</div></article>`;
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
  <link rel="stylesheet" href="assets/site.css">
</head>
<body>
  <a class="skip" href="#main">본문으로 이동</a>
  <header class="masthead"><div class="wrap nav-row"><a class="wordmark" href="index.html" lang="en">Sungmin Park<span class="wordmark-dot" aria-hidden="true">.</span></a><nav aria-label="주 메뉴">${nav.map(([href,label]) => `<a href="${href}"${href === file ? ' aria-current="page"' : ''} lang="en">${label}</a>`).join('')}</nav></div></header>
  <main id="main" class="wrap" tabindex="-1">${body}</main>
  <footer class="site-footer"><div class="wrap footer-row"><p>${e(site.nameKo)} <span class="footer-divider" aria-hidden="true">/</span> ${e(site.nameEn)}</p><div class="footer-links">${link(site.github,'GitHub')}${link(site.membersUrl,'연구실 구성원')}${link(site.labUrl,'NNL')}</div></div></footer>
</body>
</html>
`;
}

const feature = site.projects[0];
const home = `<section class="hero" aria-labelledby="intro-name"><div class="hero-copy"><p class="eyebrow" lang="en">Robotics &amp; Indoor Localization</p><h1 id="intro-name"><span lang="en">${e(site.nameEn)}</span><span class="ko-name">${e(site.nameKo)}</span></h1><p class="role">${e(site.affiliation)}<br>${link(site.labUrl,site.lab)}</p><p class="intro">${e(site.intro)}</p><div class="actions">${link(site.github,'GitHub')}${link('research.html','연구 분야')}${link('publications.html','논문 목록')}</div></div><figure class="portrait"><img src="${e(site.portrait)}" width="480" height="600" alt="${e(site.nameKo)} 프로필 사진"><figcaption lang="en">SLAM · ROBOTICS · RADIO MAP</figcaption></figure></section>
<div class="home-features"><section aria-labelledby="featured-project"><h2 class="section-heading" id="featured-project">대표 프로젝트</h2><figure class="project-figure"><a href="projects.html#radiomap"><img src="${e(feature.image)}" width="1000" height="740" alt="${e(feature.imageAlt)}" loading="lazy"></a><figcaption><p class="eyebrow" lang="en">TurtleBot4 · ROS 2 · BLE</p><h3>${link('projects.html#radiomap',feature.name)}</h3><p>자율탐사에서 위치·신호 수집, 실내 Radio Map 시각화까지.</p></figcaption></figure></section><section class="featured-paper" aria-labelledby="featured-publication"><h2 class="section-heading" id="featured-publication">공동저자 논문</h2><p class="eyebrow">2026 · JPNT</p><h3>${link('publications.html#park2026radiomap',site.publications[0].titleKo)}</h3><p>이동 로봇의 자율탐사로 수집한 위치와 무선 신호를 활용해 실내 위치 추정용 Radio Map을 구축하는 연구입니다.</p><p class="citation" lang="en"><i>Journal of Positioning, Navigation, and Timing</i><br>15(3), 381–389</p>${link('publications.html#park2026radiomap','저자 및 논문 정보','underlink')}</section></div>
<section class="notes-preview" aria-labelledby="notes-heading"><div><p class="eyebrow" lang="en">Engineering Notes</p><h2 id="notes-heading">문제를 풀고, 과정을 남깁니다.</h2></div><div><p>ROS 2 통신 문제 진단과 TurtleBot4 개발 환경 설정 과정을 공개 저장소에 기록합니다.</p>${link('projects.html#dds','문제 해결 기록 보기','underlink')}</div></section>`;

const heading = (eyebrow, title, description) => `<header class="page-heading"><p class="eyebrow">${e(eyebrow)}</p><h1 lang="en">${e(title)}</h1><p>${e(description)}</p></header>`;
const research = `<div class="inner-page">${heading('연구 분야','Research','로봇이 공간을 탐색하고, 위치와 신호를 데이터로 남기는 과정에 관심이 있습니다.')}<div class="research-list">${site.interests.map(item => `<section class="ledger"><div><h2 lang="en">${e(item.name)}</h2><p class="label-ko">${e(item.ko)}</p></div><p>${e(item.description)}</p></section>`).join('')}</div><aside class="research-note"><h2>지도 작성에서 실내 위치 추정까지</h2><p>SLAM으로 만든 공간 지도에 로봇의 경로와 BLE 측정값을 연결합니다. 공개 프로젝트에서 지도 생성, 데이터 수집, Radio Map 시각화 과정을 확인할 수 있습니다.</p>${link('projects.html#radiomap','관련 프로젝트 보기','underlink')}</aside></div>`;
const projectArticles = site.projects.map(p => `<article class="project" id="${e(p.id)}"><div class="project-label"><p class="eyebrow" lang="en">${e(p.category)}</p>${p.image ? `<a class="project-thumbnail" href="${e(p.image)}" aria-label="Radio Map 이미지 크게 보기"><img src="${e(p.image)}" width="1000" height="740" loading="lazy" alt="${e(p.imageAlt)}"></a>` : `<span class="project-symbol" aria-hidden="true">${p.id === 'dds' ? '{ / }' : '&lt; / &gt;'}</span>`}</div><div class="project-content"><h3>${e(p.name)}</h3><p>${e(p.description)}</p><ul class="project-details">${p.details.map(d => `<li>${e(d)}</li>`).join('')}</ul>${tags(p.tags)}${link(p.url,'GitHub에서 프로젝트 보기','underlink')}</div></article>`).join('');
const works = `<div class="inner-page">${heading('논문과 프로젝트','Projects','이동 로봇과 실내 위치 추정에 관한 공동 연구, 공개 프로젝트와 개발 기록입니다.')}<nav class="works-index" aria-label="프로젝트 분류"><a href="#publications">논문</a><a href="#development">프로젝트</a></nav><section id="publications" class="works-group"><h2 class="section-heading">논문 · Publications</h2>${site.publications.map(paper).join('')}</section><section id="development" class="works-group"><h2 class="section-heading">프로젝트 · Projects</h2><div class="project-list">${projectArticles}</div></section></div>`;
const pages = [
  ['index.html','About',`${site.nameKo}의 SLAM, 이동 로봇, 실내 Radio Map 프로젝트와 연구 기록.`,home],
  ['research.html','Research','SLAM, 실내 자율탐사, Radio Map 구축 연구 분야.',research],
  ['projects.html','Projects','이동 로봇과 실내 위치 추정에 관한 논문, 공개 프로젝트 및 문제 해결 기록.',works]
];
for (const [file,title,description,body] of pages) await writeFile(resolve(root,file),page(file,title,description,body.replaceAll('publications.html#park2026radiomap','projects.html#park2026radiomap').replaceAll('publications.html','projects.html#publications')));
await writeFile(resolve(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([file]) => `<url><loc>${new URL(file === 'index.html' ? '' : file,site.url).href}</loc></url>`).join('')}</urlset>\n`);
console.log(`Built ${pages.length} pages for ${site.nameEn}.`);
