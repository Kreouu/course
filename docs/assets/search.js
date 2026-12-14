(() => {
  const root = new URL("../", document.currentScript.src);
  const index = window.courseSearchIndex || [];
  const dialog = document.querySelector("#course-search");
  if (!dialog) return;
  const query = dialog.querySelector("#course-query");
  const filter = dialog.querySelector("#course-filter");
  const subject = dialog.querySelector("#course-subject");
  const resultList = dialog.querySelector("#course-search-results");
  const status = dialog.querySelector("#course-search-status");

  const kindNames = {knowledge: "知识点", homework: "作业", exam: "历年题", practice: "专项练习"};
  const synonymGroups = [
    ["pv", "p/v", "p v", "记录型信号量", "wait/signal"],
    ["tlb", "快表"],
    ["pcb", "进程控制块"],
    ["ipc", "进程间通信", "进程通信"],
    ["sstf", "最短寻道时间优先"],
    ["hrrn", "高响应比优先"],
    ["抖动", "颠簸"],
    ["位示图", "位图", "bitmap"],
    ["inode", "索引节点", "索引结点"],
    ["spooling", "假脱机"],
  ];
  const normalize = (value) => value.normalize("NFKC").trim().toLowerCase()
    .replace(/\bp\s*[/／-]?\s*v\b/g, "pv")
    .replace(/(\d{4})\s*年(?:度)?/g, "$1 ")
    .replace(/([ab])\s*卷/g, "$1卷")
    .replace(/\s+/g, " ");

  const synonyms = new Map();
  for (const group of synonymGroups) {
    const variants = [...new Set(group.map(normalize))];
    for (const variant of variants) synonyms.set(variant, variants);
  }

  for (const name of new Set(index.map((row) => row.course))) {
    subject.add(new Option(name, name));
  }

  const squash = (value) => value.replace(/\s/g, "");

  const records = index.map((row) => ({
    ...row,
    titleKey: squash(normalize(row.title)),
    contextKey: squash(normalize([row.course, row.page, row.parent].join(" "))),
    textKey: squash(normalize(row.text)),
  }));

  function score(row, wanted) {
    let total = 0;
    for (const word of wanted) {
      const variants = synonyms.get(word) || [word];
      let best = 0;
      for (const variant of variants) {
        const key = squash(variant);
        const match = row.titleKey === key ? 50 : row.titleKey.includes(key) ? 26
          : row.contextKey.includes(key) ? 10 : row.textKey.includes(key) ? 5 : 0;
        best = Math.max(best, match + (match && variant === word ? 2 : 0));
      }
      if (!best) return 0;
      total += best;
    }
    return total + (row.kind === "knowledge" ? 3 : 0);
  }

  function describe(row, wanted) {
    const text = row.text;
    const lower = text.normalize("NFKC").toLowerCase();
    for (const word of wanted) {
      const hit = (synonyms.get(word) || [word]).map((variant) => lower.indexOf(variant))
        .find((position) => position >= 0);
      if (hit !== undefined) {
        const from = Math.max(0, hit - 27);
        return (from ? "…" : "") + text.slice(from, from + 150) + (text.length > from + 150 ? "…" : "");
      }
    }
    return text.slice(0, 150) + (text.length > 150 ? "…" : "");
  }

  function render() {
    resultList.replaceChildren();
    const key = normalize(query.value);
    if (!key) {
      status.textContent = "输入术语、英文缩写、题干片段或年份。";
      return;
    }
    const wanted = [...new Set(key.split(/\s+/).filter(Boolean))];
    const results = records
      .filter((row) => (!filter.value || row.kind === filter.value) && (!subject.value || row.course === subject.value))
      .map((row) => ({row, score: score(row, wanted)}))
      .filter((entry) => entry.score)
      .sort((a, b) => b.score - a.score);
    status.textContent = results.length
      ? `找到 ${results.length} 条结果${results.length > 40 ? "，显示前 40 条" : ""}`
      : "没有找到匹配项。可以试试更短的关键词，或扩大搜索范围。";

    for (const {row} of results.slice(0, 40)) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const label = document.createElement("span");
      const title = document.createElement("strong");
      const description = document.createElement("span");
      link.href = new URL(row.url, root);
      label.className = "search-result-context";
      label.textContent = [row.course, kindNames[row.kind], row.page === row.title ? "" : row.page, row.parent]
        .filter((value, i, all) => value && all.indexOf(value) === i).join(" · ");
      title.textContent = row.title;
      description.className = "search-result-snippet";
      description.textContent = describe(row, wanted);
      link.append(label, title, description);
      item.append(link);
      resultList.append(item);
    }
  }

  function open(initial) {
    if (initial) query.value = initial;
    render();
    if (!dialog.open) dialog.showModal();
    query.focus();
    query.select();
  }

  const headerSearch = document.querySelector(".course-search-toggle");
  const headerInner = document.querySelector(".md-header__inner");
  if (headerSearch && headerInner) headerInner.append(headerSearch);
  for (const button of document.querySelectorAll("[data-open-search]")) {
    button.hidden = false;
    button.addEventListener("click", () => open(button.dataset.openSearch));
  }
  query.addEventListener("input", render);
  filter.addEventListener("change", render);
  subject.addEventListener("change", render);
  query.addEventListener("keydown", (event) => {
    if (!event.isComposing && (event.key === "ArrowDown" || event.key === "Enter")) {
      const first = resultList.querySelector("a");
      if (first) {
        event.preventDefault();
        if (event.key === "Enter") first.click();
        else first.focus();
      }
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
    if (event.target.closest?.("#course-search-results a")) dialog.close();
  });
  document.addEventListener("keydown", (event) => {
    const editing = event.target.closest?.("input, textarea, select, [contenteditable]");
    if (!dialog.open && !editing && !event.altKey && !event.ctrlKey && !event.metaKey && event.key === "/") {
      event.preventDefault();
      open();
    }
  });
})();
