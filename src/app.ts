export interface RepoItem {
  name: string;
  displayName: string;
  description: string;
  highlights: string[];
  language: string;
  category: 'Mobile & Android' | 'Systems & Embedded' | 'Web & Backend' | 'Web & Config';
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  created_at: string;
  fork: boolean;
  license: string | null;
  size: number;
  featuredImage?: string;
}

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  created_at: string;
  fork: boolean;
  license: { spdx_id?: string | null } | null;
  size: number;
}

interface GitHubUser {
  public_repos: number;
  followers: number;
  avatar_url: string;
  name: string | null;
}

const GITHUB_USERNAME = 'nazimunaeem';

const SEED_REPOS: RepoItem[] = [
  {
    name: 'DialDuo',
    displayName: 'DialDuo (IPDial)',
    description:
      'Clean, modern open-source Android dialer and SIP softphone client engineered in Kotlin for reliable VoIP calling.',
    highlights: [
      'Full SIP softphone registration and call session handling on Android',
      'Dual-purpose dialer pairing standard telephony workflows with VoIP',
      'Active open-source project with public GitHub Releases and GPL-3.0 licensing'
    ],
    language: 'Kotlin',
    category: 'Mobile & Android',
    stargazers_count: 3,
    forks_count: 3,
    html_url: 'https://github.com/nazimunaeem/DialDuo',
    homepage: null,
    pushed_at: '2026-11-26T17:48:55Z',
    created_at: '2026-06-11T07:47:38Z',
    fork: false,
    license: 'GPL-3.0',
    size: 7117,
    featuredImage: './src/assets/images/project_dialduo_voip_1795759348499.jpg'
  },
  {
    name: 'FinMagic',
    displayName: 'FinMagic',
    description:
      'Local-first Android personal finance ledger that automatically parses Bangladeshi bank and mobile wallet SMS into structured accounts and credit card due trackers.',
    highlights: [
      'On-device SMS parsing for bKash, Nagad, Rocket, City Bank, BRAC, EBL, Prime, and Pubali',
      'Automated transaction ledger categorizing income, expenses, transfers, and ATM withdrawals',
      'Credit card statement and due-date tracking with zero external cloud telemetry'
    ],
    language: 'Kotlin',
    category: 'Mobile & Android',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/FinMagic',
    homepage: null,
    pushed_at: '2026-11-25T04:03:09Z',
    created_at: '2026-09-02T01:39:49Z',
    fork: false,
    license: null,
    size: 3608,
    featuredImage: './src/assets/images/project_finmagic_ledger_1795759348493.jpg'
  },
  {
    name: 'SweepGallery',
    displayName: 'SweepGallery',
    description:
      'Fast, privacy-first Android gallery cleaner built with Kotlin and Jetpack Compose for rapid swipe-to-keep or swipe-to-delete photo triage.',
    highlights: [
      'Built natively with Kotlin and Jetpack Compose for smooth 60fps gesture triage',
      '100% offline processing so personal photos never leave the device',
      'Distributed via versioned GitHub Releases APK builds'
    ],
    language: 'Kotlin',
    category: 'Mobile & Android',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/SweepGallery',
    homepage: null,
    pushed_at: '2026-11-25T06:08:57Z',
    created_at: '2026-11-20T13:28:47Z',
    fork: false,
    license: null,
    size: 566,
    featuredImage: './src/assets/images/project_sweepgallery_mobile_1795759349174.jpg'
  },
  {
    name: 'kindle-clock',
    displayName: 'Kindle Clock',
    description:
      'Native full-screen high-contrast clock for jailbroken Kindles launched by KUAL, compiled as a statically linked ARM binary writing straight to the framebuffer.',
    highlights: [
      'Zero heavy runtime dependencies: no Android, JavaScript, Python, or browser overhead',
      'Direct Kindle framebuffer rendering with bundled Noto Sans fonts and bitmap fallback',
      'Crisp e-ink typography with optional date and device status display'
    ],
    language: 'C',
    category: 'Systems & Embedded',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/kindle-clock',
    homepage: null,
    pushed_at: '2026-08-26T06:38:13Z',
    created_at: '2026-08-26T05:51:01Z',
    fork: false,
    license: null,
    size: 1012,
    featuredImage: './src/assets/images/project_kindle_clock_1795759349406.jpg'
  },
  {
    name: 'FinSignal',
    displayName: 'FinSignal',
    description:
      'Privacy-focused local-first Android utility that detects and extracts credit card total due, minimum due, and due dates from bank SMS alerts.',
    highlights: [
      'Smart on-device bank SMS parser isolating billing metrics automatically',
      'Year-wise financial statement history organized in a high-density UI',
      'Zero cloud upload—sensitive financial SMS stays strictly on the user device'
    ],
    language: 'Kotlin',
    category: 'Mobile & Android',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/FinSignal',
    homepage: null,
    pushed_at: '2026-08-21T12:23:25Z',
    created_at: '2026-08-21T06:22:54Z',
    fork: false,
    license: null,
    size: 189
  },
  {
    name: 'bkash-sms-forwarder',
    displayName: 'bKash SMS Forwarder',
    description:
      'Resilient Android foreground service monitoring incoming bKash transaction SMS across dual SIM slots and forwarding JSON payloads to a self-hosted webhook.',
    highlights: [
      'Configurable dual-SIM slot filtering with live carrier detection',
      'Resilient foreground service with auto-start on device reboot',
      'Secure HTTP POST forwarding with optional X-Secret-Key header and forward logs'
    ],
    language: 'Java',
    category: 'Mobile & Android',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/bkash-sms-forwarder',
    homepage: null,
    pushed_at: '2026-05-01T05:22:46Z',
    created_at: '2026-05-01T02:38:05Z',
    fork: false,
    license: null,
    size: 98
  },
  {
    name: 'jagoron-library-management-system',
    displayName: 'Jagoron Library Management System',
    description:
      'Free, open-source web-based Library Management System built with PHP and MySQL to digitize cataloging and lending workflows for community libraries.',
    highlights: [
      'Full PHP 7.4+ and MySQL 5.7+ stack tailored for low-overhead community deployments',
      'Streamlined book catalog, member tracking, and issue/return circulation logs',
      'Released under the permissive MIT License for community adoption'
    ],
    language: 'PHP',
    category: 'Web & Backend',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/jagoron-library-management-system',
    homepage: null,
    pushed_at: '2026-04-25T10:14:22Z',
    created_at: '2026-03-30T10:33:16Z',
    fork: false,
    license: 'MIT',
    size: 124
  },
  {
    name: 'Simple-Dialer',
    displayName: 'Simple Dialer',
    description:
      'Lightweight Android phone call manager featuring phonebook search, number blocking, and multi-SIM support.',
    highlights: [
      'Forked and explored as part of Android telephony and multi-SIM architecture work',
      'Clean large-button dialpad with quick contact filtering and call log access',
      'GPL-3.0 open-source codebase'
    ],
    language: 'Kotlin',
    category: 'Mobile & Android',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/Simple-Dialer',
    homepage: 'https://www.simplemobiletools.com/',
    pushed_at: '2024-06-11T09:59:14Z',
    created_at: '2026-11-25T05:13:09Z',
    fork: true,
    license: 'GPL-3.0',
    size: 52817
  },
  {
    name: 'CallerNameLookUp',
    displayName: 'CallerNameLookUp',
    description:
      'Lightweight caller identification and spam blocking Android application utilizing caller lookup APIs for real-time call screening.',
    highlights: [
      'Real-time caller identification for unknown incoming numbers',
      'Automated spam and telemarketing call blocking workflow',
      'Lightweight Java Android footprint focused on speed and low battery impact'
    ],
    language: 'Java',
    category: 'Mobile & Android',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/CallerNameLookUp',
    homepage: null,
    pushed_at: '2024-08-11T10:16:33Z',
    created_at: '2026-07-03T17:19:06Z',
    fork: true,
    license: null,
    size: 952
  },
  {
    name: 'nazimunaeem',
    displayName: 'GitHub Profile Config',
    description:
      'GitHub profile configuration repository presenting developer bio, featured engineering index, technology stack, and repository telemetry.',
    highlights: [
      'Maintains curated cross-project links and external portfolio references',
      'Documents core languages across mobile, systems, and web engineering'
    ],
    language: 'Kotlin',
    category: 'Web & Config',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/nazimunaeem',
    homepage: null,
    pushed_at: '2026-11-23T10:22:39Z',
    created_at: '2026-11-23T05:48:58Z',
    fork: false,
    license: null,
    size: 2018
  },
  {
    name: 'nazimuddin.github.io',
    displayName: 'nazimuddin.github.io',
    description:
      'Personal GitHub Pages static web portfolio showcasing live repository archives, architecture summaries, and developer links.',
    highlights: [
      'Pure static deployment compatible with GitHub Pages and Jekyll CI',
      'Live GitHub REST API synchronization with instant verified snapshot fallback'
    ],
    language: 'HTML',
    category: 'Web & Config',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/nazimunaeem/nazimuddin.github.io',
    homepage: null,
    pushed_at: '2026-06-07T01:42:16Z',
    created_at: '2022-02-21T14:46:57Z',
    fork: false,
    license: null,
    size: 6
  }
];

type SortMode = 'recent' | 'stars' | 'name' | 'size';
type OriginFilter = 'all' | 'original' | 'fork';

const state = {
  repos: [...SEED_REPOS],
  selectedLanguage: 'All',
  originFilter: 'all' as OriginFilter,
  searchQuery: '',
  sortMode: 'recent' as SortMode,
  isSyncing: false,
  lastSyncedLabel: 'Snapshot verified',
  readmeCache: new Map<string, string>(),
  activeModalRepo: null as RepoItem | null
};

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function formatSize(kb: number): string {
  if (kb >= 1024) {
    return `${(kb / 1024).toFixed(1)} MB`;
  }
  return `${kb} KB`;
}

function inferCategory(name: string, lang: string): RepoItem['category'] {
  const lower = name.toLowerCase();
  if (lower.includes('kindle') || lang === 'C') return 'Systems & Embedded';
  if (lower.includes('library') || lang === 'PHP') return 'Web & Backend';
  if (lower.includes('github.io') || lower === GITHUB_USERNAME) return 'Web & Config';
  return 'Mobile & Android';
}

function mergeGitHubRepos(apiRepos: GitHubApiRepo[]): RepoItem[] {
  const seedMap = new Map(SEED_REPOS.map((item) => [item.name.toLowerCase(), item]));
  const merged: RepoItem[] = apiRepos.map((api) => {
    const existing = seedMap.get(api.name.toLowerCase());
    const language = api.language || existing?.language || 'Markdown';
    return {
      name: api.name,
      displayName: existing?.displayName || api.name,
      description:
        api.description && api.description.trim().length > 0
          ? api.description.trim()
          : existing?.description ||
            `Open-source ${language} repository maintained by @${GITHUB_USERNAME}.`,
      highlights: existing?.highlights || [
        `Public ${language} repository hosted at github.com/${GITHUB_USERNAME}/${api.name}`,
        `Last pushed ${formatDate(api.pushed_at)}`
      ],
      language,
      category: existing?.category || inferCategory(api.name, language),
      stargazers_count: api.stargazers_count,
      forks_count: api.forks_count,
      html_url: api.html_url,
      homepage: api.homepage || existing?.homepage || null,
      pushed_at: api.pushed_at,
      created_at: api.created_at,
      fork: api.fork,
      license:
        api.license?.spdx_id && api.license.spdx_id !== 'NOASSERTION'
          ? api.license.spdx_id
          : existing?.license || null,
      size: api.size,
      featuredImage: existing?.featuredImage
    };
  });

  return merged.length > 0 ? merged : [...SEED_REPOS];
}

function getAvailableLanguages(): string[] {
  const counts = new Map<string, number>();
  for (const repo of state.repos) {
    counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
  }
  const ordered = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([lang]) => lang);
  return ['All', ...ordered];
}

function getFilteredRepos(): RepoItem[] {
  const query = state.searchQuery.trim().toLowerCase();
  const filtered = state.repos.filter((repo) => {
    if (state.selectedLanguage !== 'All' && repo.language !== state.selectedLanguage) {
      return false;
    }
    if (state.originFilter === 'original' && repo.fork) {
      return false;
    }
    if (state.originFilter === 'fork' && !repo.fork) {
      return false;
    }
    if (query.length > 0) {
      const haystack = `${repo.name} ${repo.displayName} ${repo.description} ${repo.language} ${repo.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    switch (state.sortMode) {
      case 'stars':
        return (
          b.stargazers_count - a.stargazers_count ||
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
        );
      case 'name':
        return a.displayName.localeCompare(b.displayName);
      case 'size':
        return b.size - a.size;
      case 'recent':
      default:
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
    }
  });

  return filtered;
}

function createTextSpan(text: string, className?: string): HTMLSpanElement {
  const el = document.createElement('span');
  if (className) el.className = className;
  el.textContent = text;
  return el;
}

function createSeparator(): HTMLSpanElement {
  const sep = document.createElement('span');
  sep.setAttribute('aria-hidden', 'true');
  sep.textContent = '·';
  return sep;
}

function renderStats(): void {
  const repoCountEl = document.getElementById('stat-repo-count');
  const langCountEl = document.getElementById('stat-lang-count');
  const originalCountEl = document.getElementById('stat-original-count');
  const syncLabelEl = document.getElementById('sync-status-label');

  const uniqueLangs = new Set(state.repos.map((r) => r.language));
  const originalCount = state.repos.filter((r) => !r.fork).length;

  if (repoCountEl) repoCountEl.textContent = String(state.repos.length);
  if (langCountEl) langCountEl.textContent = String(uniqueLangs.size);
  if (originalCountEl) originalCountEl.textContent = String(originalCount);
  if (syncLabelEl) syncLabelEl.textContent = state.lastSyncedLabel;
}

function renderLanguageFilters(): void {
  const container = document.getElementById('language-filter-bar');
  if (!container) return;
  container.replaceChildren();

  const languages = getAvailableLanguages();
  for (const lang of languages) {
    const count =
      lang === 'All'
        ? state.repos.length
        : state.repos.filter((r) => r.language === lang).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    const isActive = state.selectedLanguage === lang;
    btn.className = isActive
      ? 'px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'
      : 'px-3.5 py-2 text-xs font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-white/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';
    btn.textContent = `${lang} (${count})`;
    btn.setAttribute('aria-pressed', String(isActive));
    btn.addEventListener('click', () => {
      state.selectedLanguage = lang;
      renderLanguageFilters();
      renderArchiveGrid();
    });
    container.appendChild(btn);
  }
}

function renderOriginFilters(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-origin-filter]');
  buttons.forEach((btn) => {
    const val = (btn.dataset.originFilter || 'all') as OriginFilter;
    const isActive = state.originFilter === val;
    btn.className = isActive
      ? 'px-3 py-1.5 text-xs font-medium rounded-md bg-white text-slate-900 shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'
      : 'px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function renderArchiveGrid(): void {
  const grid = document.getElementById('projects-archive-grid');
  const countEl = document.getElementById('archive-results-count');
  if (!grid) return;

  const items = getFilteredRepos();
  if (countEl) {
    countEl.textContent =
      items.length === state.repos.length
        ? `Showing all ${items.length} repositories`
        : `Showing ${items.length} of ${state.repos.length} repositories`;
  }

  grid.replaceChildren();

  if (items.length === 0) {
    const empty = document.createElement('div');
    empty.className =
      'col-span-full rounded-2xl border border-zinc-200 bg-white p-10 text-center';

    const title = document.createElement('h3');
    title.className = 'text-lg font-semibold text-slate-900';
    title.textContent = 'No repositories match those filters';

    const subtitle = document.createElement('p');
    subtitle.className = 'mt-2 text-sm text-slate-600';
    subtitle.textContent =
      'Try clearing the search term or switching back to all languages.';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className =
      'mt-5 inline-flex items-center px-4 py-2 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer';
    resetBtn.textContent = 'Reset Filters';
    resetBtn.addEventListener('click', () => {
      state.selectedLanguage = 'All';
      state.originFilter = 'all';
      state.searchQuery = '';
      const searchInput = document.getElementById('project-search-input') as HTMLInputElement | null;
      if (searchInput) searchInput.value = '';
      renderLanguageFilters();
      renderOriginFilters();
      renderArchiveGrid();
    });

    empty.append(title, subtitle, resetBtn);
    grid.appendChild(empty);
    return;
  }

  for (const repo of items) {
    const card = document.createElement('article');
    card.className =
      'group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-150 hover:border-slate-400 hover:-translate-y-0.5 cursor-pointer focus-within:ring-2 focus-within:ring-blue-600';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Inspect project ${repo.displayName}`);

    const openRepo = () => openProjectModal(repo);
    card.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.closest('a')) return;
      openRepo();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openRepo();
      }
    });

    const top = document.createElement('div');

    // Quiet 1-line text kicker (no pills)
    const kicker = document.createElement('div');
    kicker.className = 'flex items-center justify-between gap-3 text-xs text-slate-500';
    const catSpan = createTextSpan(repo.category);
    kicker.appendChild(catSpan);
    if (repo.fork) {
      kicker.appendChild(createTextSpan('Forked repo', 'font-mono text-slate-400'));
    } else {
      kicker.appendChild(createTextSpan(formatDate(repo.pushed_at), 'font-mono tabular-nums'));
    }

    const titleRow = document.createElement('div');
    titleRow.className = 'mt-3 flex items-start justify-between gap-3';

    const title = document.createElement('h3');
    title.className =
      'text-lg font-semibold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors';
    title.textContent = repo.displayName;

    const extLink = document.createElement('a');
    extLink.href = repo.html_url;
    extLink.target = '_blank';
    extLink.rel = 'noopener noreferrer';
    extLink.className =
      'shrink-0 text-xs font-medium text-slate-500 hover:text-blue-600 underline-offset-4 hover:underline whitespace-nowrap py-1 px-1';
    extLink.textContent = 'GitHub ↗';
    extLink.setAttribute('aria-label', `Open ${repo.name} on GitHub`);

    titleRow.append(title, extLink);

    const desc = document.createElement('p');
    desc.className = 'mt-2.5 text-sm leading-relaxed text-slate-600 line-clamp-3';
    desc.textContent = repo.description;

    top.append(kicker, titleRow, desc);

    // Clean unboxed metadata footer
    const footer = document.createElement('div');
    footer.className =
      'mt-6 pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500';

    const meta = document.createElement('div');
    meta.className = 'flex flex-wrap items-center gap-2 font-mono tabular-nums';
    meta.appendChild(createTextSpan(repo.language, 'font-medium text-slate-800'));

    if (repo.stargazers_count > 0) {
      meta.appendChild(createSeparator());
      meta.appendChild(
        createTextSpan(
          `${repo.stargazers_count} ${repo.stargazers_count === 1 ? 'star' : 'stars'}`
        )
      );
    }
    if (repo.forks_count > 0) {
      meta.appendChild(createSeparator());
      meta.appendChild(
        createTextSpan(`${repo.forks_count} ${repo.forks_count === 1 ? 'fork' : 'forks'}`)
      );
    }
    if (repo.license) {
      meta.appendChild(createSeparator());
      meta.appendChild(createTextSpan(repo.license));
    }

    const inspectLabel = createTextSpan(
      'Inspect →',
      'font-sans font-medium text-slate-700 group-hover:text-blue-600 transition-colors whitespace-nowrap'
    );

    footer.append(meta, inspectLabel);
    card.append(top, footer);
    grid.appendChild(card);
  }
}

function decodeBase64Utf8(base64: string): string {
  const cleaned = base64.replace(/\s/g, '');
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

function renderSafeMarkdownSummary(markdown: string, target: HTMLElement): void {
  target.replaceChildren();
  const lines = markdown
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => {
      if (!line) return false;
      if (line.startsWith('[![') || line.startsWith('![') || line === '---') return false;
      return true;
    })
    .slice(0, 14);

  if (lines.length === 0) {
    const p = document.createElement('p');
    p.className = 'text-sm text-slate-500';
    p.textContent = 'Full documentation and source code are available on GitHub.';
    target.appendChild(p);
    return;
  }

  for (const line of lines) {
    const cleanText = line
      .replace(/^#{1,6}\s*/, '')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .trim();
    if (!cleanText) continue;

    if (line.startsWith('#')) {
      const h = document.createElement('h4');
      h.className = 'mt-3 first:mt-0 text-sm font-semibold text-slate-900';
      h.textContent = cleanText;
      target.appendChild(h);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      const li = document.createElement('p');
      li.className = 'text-sm text-slate-600 before:content-["•_"] before:text-slate-400';
      li.textContent = cleanText.replace(/^[-*]\s*/, '');
      target.appendChild(li);
    } else if (line.startsWith('>')) {
      const q = document.createElement('p');
      q.className = 'text-sm italic text-slate-600';
      q.textContent = cleanText.replace(/^>\s*/, '');
      target.appendChild(q);
    } else {
      const p = document.createElement('p');
      p.className = 'text-sm leading-relaxed text-slate-600';
      p.textContent = cleanText;
      target.appendChild(p);
    }
  }
}

async function loadReadmeIntoModal(repo: RepoItem): Promise<void> {
  const readmeBox = document.getElementById('modal-readme-content');
  if (!readmeBox) return;

  const cached = state.readmeCache.get(repo.name);
  if (cached) {
    renderSafeMarkdownSummary(cached, readmeBox);
    return;
  }

  readmeBox.replaceChildren();
  const loadingMsg = document.createElement('p');
  loadingMsg.className = 'text-sm text-slate-500';
  loadingMsg.textContent = 'Loading README excerpt from GitHub...';
  readmeBox.appendChild(loadingMsg);

  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repo.name}/readme`);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const payload = (await res.json()) as { content?: string };
    if (state.activeModalRepo?.name !== repo.name) return;

    if (payload.content) {
      const decoded = decodeBase64Utf8(payload.content);
      state.readmeCache.set(repo.name, decoded);
      renderSafeMarkdownSummary(decoded, readmeBox);
    } else {
      throw new Error('Empty README');
    }
  } catch {
    if (state.activeModalRepo?.name !== repo.name) return;
    readmeBox.replaceChildren();
    const fallback = document.createElement('p');
    fallback.className = 'text-sm text-slate-500';
    fallback.textContent =
      'README preview unavailable offline or rate-limited. Open the repository on GitHub to view full documentation.';
    readmeBox.appendChild(fallback);
  }
}

function openProjectModal(repo: RepoItem): void {
  const modal = document.getElementById('project-modal');
  const titleEl = document.getElementById('modal-title');
  const metaEl = document.getElementById('modal-meta');
  const descEl = document.getElementById('modal-description');
  const highlightsEl = document.getElementById('modal-highlights');
  const cloneEl = document.getElementById('modal-clone-cmd');
  const githubBtn = document.getElementById('modal-github-link') as HTMLAnchorElement | null;
  const copyBtn = document.getElementById('modal-copy-clone');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal || !titleEl || !metaEl || !descEl || !highlightsEl || !cloneEl || !githubBtn) return;

  state.activeModalRepo = repo;
  titleEl.textContent = repo.displayName;
  descEl.textContent = repo.description;
  cloneEl.textContent = `git clone https://github.com/${GITHUB_USERNAME}/${repo.name}.git`;
  githubBtn.href = repo.html_url;

  metaEl.replaceChildren();
  const parts = [
    repo.category,
    repo.language,
    repo.fork ? 'Forked Repository' : 'Original Repository',
    `Updated ${formatDate(repo.pushed_at)}`,
    formatSize(repo.size)
  ];
  if (repo.license) parts.push(repo.license);
  if (repo.stargazers_count > 0) parts.push(`${repo.stargazers_count} stars`);

  parts.forEach((part, idx) => {
    if (idx > 0) metaEl.appendChild(createSeparator());
    metaEl.appendChild(createTextSpan(part));
  });

  highlightsEl.replaceChildren();
  for (const item of repo.highlights) {
    const li = document.createElement('li');
    li.className = 'text-sm leading-relaxed text-slate-700';
    li.textContent = item;
    highlightsEl.appendChild(li);
  }

  if (copyBtn) {
    copyBtn.textContent = 'Copy';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
  closeBtn?.focus();

  void loadReadmeIntoModal(repo);
}

function closeProjectModal(): void {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  state.activeModalRepo = null;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');
}

async function syncFromGitHub(manual = false): Promise<void> {
  if (state.isSyncing) return;
  state.isSyncing = true;
  const syncBtn = document.getElementById('sync-github-btn');
  if (syncBtn && manual) {
    syncBtn.textContent = 'Syncing...';
    syncBtn.setAttribute('disabled', 'true');
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`)
    ]);

    if (!reposRes.ok) {
      throw new Error(`GitHub API ${reposRes.status}`);
    }

    const apiRepos = (await reposRes.json()) as GitHubApiRepo[];
    state.repos = mergeGitHubRepos(apiRepos);

    if (userRes.ok) {
      const user = (await userRes.json()) as GitHubUser;
      const avatarImg = document.getElementById('github-avatar-img') as HTMLImageElement | null;
      if (avatarImg && user.avatar_url) {
        avatarImg.src = user.avatar_url;
      }
    }

    const nowTime = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
    state.lastSyncedLabel = `Synced with GitHub at ${nowTime}`;
    renderStats();
    renderLanguageFilters();
    renderArchiveGrid();
  } catch {
    state.lastSyncedLabel = 'Showing cached GitHub snapshot';
    renderStats();
  } finally {
    state.isSyncing = false;
    if (syncBtn) {
      syncBtn.textContent = 'Sync GitHub';
      syncBtn.removeAttribute('disabled');
    }
  }
}

function setupImageFallbacks(): void {
  const images = document.querySelectorAll<HTMLImageElement>('img[data-fallback-id]');
  images.forEach((img) => {
    const handleFailure = () => {
      img.classList.add('hidden');
      const fallbackId = img.dataset.fallbackId;
      if (fallbackId) {
        const fallbackEl = document.getElementById(fallbackId);
        fallbackEl?.classList.remove('hidden');
        fallbackEl?.classList.add('flex');
      }
    };
    img.addEventListener('error', handleFailure);
    if (img.complete && img.naturalWidth === 0) {
      handleFailure();
    }
  });
}

function setupFeaturedCards(): void {
  const featuredCards = document.querySelectorAll<HTMLElement>('[data-featured-repo]');
  featuredCards.forEach((card) => {
    const repoName = card.dataset.featuredRepo;
    if (!repoName) return;

    const openMatch = () => {
      const found = state.repos.find((r) => r.name.toLowerCase() === repoName.toLowerCase());
      if (found) openProjectModal(found);
    };

    card.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.closest('a')) return;
      openMatch();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMatch();
      }
    });
  });
}

function setupEventListeners(): void {
  const searchInput = document.getElementById('project-search-input') as HTMLInputElement | null;
  searchInput?.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    renderArchiveGrid();
  });

  const sortSelect = document.getElementById('project-sort-select') as HTMLSelectElement | null;
  sortSelect?.addEventListener('change', () => {
    state.sortMode = (sortSelect.value || 'recent') as SortMode;
    renderArchiveGrid();
  });

  const originButtons = document.querySelectorAll<HTMLButtonElement>('[data-origin-filter]');
  originButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.originFilter = (btn.dataset.originFilter || 'all') as OriginFilter;
      renderOriginFilters();
      renderArchiveGrid();
    });
  });

  const syncBtn = document.getElementById('sync-github-btn');
  syncBtn?.addEventListener('click', () => {
    void syncFromGitHub(true);
  });

  const modalCloseBtn = document.getElementById('modal-close-btn');
  modalCloseBtn?.addEventListener('click', closeProjectModal);

  const modalBackdrop = document.getElementById('project-modal');
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.activeModalRepo) {
      closeProjectModal();
    }
  });

  const copyCloneBtn = document.getElementById('modal-copy-clone');
  copyCloneBtn?.addEventListener('click', async () => {
    const cloneEl = document.getElementById('modal-clone-cmd');
    const text = cloneEl?.textContent || '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyCloneBtn.textContent = 'Copied';
      setTimeout(() => {
        copyCloneBtn.textContent = 'Copy';
      }, 1600);
    } catch {
      copyCloneBtn.textContent = 'Select text';
    }
  });

  const copyHandleBtn = document.getElementById('copy-handle-btn');
  copyHandleBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(`https://github.com/${GITHUB_USERNAME}`);
      copyHandleBtn.textContent = 'Copied URL';
      setTimeout(() => {
        copyHandleBtn.textContent = 'Copy GitHub URL';
      }, 1600);
    } catch {
      copyHandleBtn.textContent = `@${GITHUB_USERNAME}`;
    }
  });

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileNav?.classList.contains('hidden');
    if (isHidden) {
      mobileNav?.classList.remove('hidden');
      mobileNav?.classList.add('flex');
      if (mobileNav) mobileNav.hidden = false;
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileNav?.classList.add('hidden');
      mobileNav?.classList.remove('flex');
      if (mobileNav) mobileNav.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
      mobileNav.classList.remove('flex');
      mobileNav.hidden = true;
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupImageFallbacks();
  setupFeaturedCards();
  setupEventListeners();
  renderStats();
  renderLanguageFilters();
  renderOriginFilters();
  renderArchiveGrid();
  void syncFromGitHub(false);
});
