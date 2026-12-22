// ===== カレント表示 =====


document.addEventListener('DOMContentLoaded', () => {
  // パスを正規化する関数（index.html を消し、末尾のスラッシュも統一）
  const normalizePath = (path) => {
    return path
      .replace(/\/index\.html$/, '/') // /index.html → /
      .replace(/\/$/, '') || '/';     // 末尾の / を削除（トップの / だけは残す）
  };

  const currentPath = normalizePath(location.pathname);
  const globalNav = document.querySelectorAll('.pcHeader ul li a');
//   console.log(globalNav);

  globalNav.forEach((link) => {
    // 外部サイトへのリンク（SNSなど）は除外
    if (link.origin !== location.origin) return;

    const linkPath = normalizePath(link.pathname);
    

    // 1. 完全一致する場合（どのページでも基本はこれ）
    const isExactMatch = linkPath === currentPath;

    // 2. 下層ページの場合（例: /news のリンクに対し、現在が /news/post-1 のとき）
    // ※トップページ（'/'）が全ページに一致しないよう除外
    const isSubPageMatch = linkPath !== '/' && currentPath.startsWith(linkPath + '/');

    if (isExactMatch || isSubPageMatch) {
      link.classList.add('is_current');
      link.setAttribute('aria-current', 'page');
    }
  });
});