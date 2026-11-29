window.MathJax = {
  loader: { load: ["[tex]/unicode"] },
  tex: {
    packages: { "[+]": ["unicode"] },
    // 닫힌곡면 적분 기호 ∯
    macros: { oiint: "\\mathop{\\unicode{x222F}}\\nolimits" },
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true,
    tags: "ams"
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

// 오른쪽 목차(와 왼쪽 메뉴)의 제목에는 arithmatex 표시가 빠져 있어 수식이 \( \) 그대로 보인다.
// 수식이 든 항목에 표시를 붙여 MathJax가 처리하게 한다.
function markNavMath() {
  document.querySelectorAll(".md-nav__link").forEach((link) => {
    const el = link.querySelector(".md-ellipsis") || link;
    if (el.classList.contains("arithmatex")) return;
    if (/\\\(|\\\[/.test(el.textContent)) el.classList.add("arithmatex");
  });
}
markNavMath();

// 페이지를 옮길 때마다 수식을 다시 렌더링
document$.subscribe(() => {
  markNavMath();
  // 첫 로드 때는 MathJax가 아직 안 올라와 있다: 그때는 MathJax가 스스로 렌더링한다
  if (!MathJax.startup || !MathJax.startup.output) return;
  MathJax.startup.output.clearCache();
  MathJax.typesetClear();
  MathJax.texReset();
  MathJax.typesetPromise();
});
