for (const demo of document.querySelectorAll("[data-lesson-steps]")) {
  const steps = [...demo.querySelectorAll("[data-step]")];
  const bars = [...demo.querySelectorAll(".lesson-gantt span")];
  const controls = demo.querySelector(".lesson-controls");
  const previous = demo.querySelector("[data-previous]");
  const next = demo.querySelector("[data-next]");
  const play = demo.querySelector("[data-play]");
  const progress = demo.querySelector("[data-progress]");
  let index = 0;
  let timer;

  function stop() {
    clearInterval(timer);
    timer = undefined;
    play.textContent = "播放";
  }

  function show(step) {
    index = step;
    steps.forEach((panel, i) => { panel.hidden = i !== index; });
    bars.forEach((bar, i) => { bar.dataset.current = i === index; });
    previous.disabled = index === 0;
    next.disabled = index === steps.length - 1;
    progress.textContent = `第 ${index + 1} / ${steps.length} 步`;
    if (next.disabled) stop();
  }

  previous.addEventListener("click", () => { stop(); show(index - 1); });
  next.addEventListener("click", () => { stop(); show(index + 1); });
  demo.querySelector("[data-reset]").addEventListener("click", () => { stop(); show(0); });
  play.addEventListener("click", () => {
    if (timer !== undefined) {
      stop();
      return;
    }
    if (next.disabled) show(0);
    play.textContent = "暂停";
    timer = setInterval(() => show(index + 1), 1250);
  });
  controls.hidden = false;
  show(0);
}

for (const demo of document.querySelectorAll("[data-process-states]")) {
  const states = [...demo.querySelectorAll("[data-node]")];
  const actions = [...demo.querySelectorAll("[data-from]")];
  const status = demo.querySelector("[data-message]");
  let state = "ready";

  function show(message) {
    states.forEach((node) => { node.dataset.current = node.dataset.node === state; });
    actions.forEach((action) => { action.disabled = action.dataset.from !== state; });
    const name = states.find((node) => node.dataset.node === state).textContent;
    status.textContent = `${message} 当前状态：${name}。`;
  }

  for (const action of actions) {
    action.addEventListener("click", () => {
      if (action.dataset.from !== state) return;
      state = action.dataset.to;
      show(action.dataset.reason);
    });
  }
  demo.querySelector("[data-reset]").addEventListener("click", () => {
    state = "ready";
    show("已重置。");
  });
  demo.querySelector(".lesson-controls").hidden = false;
  show("进程已具备执行条件，正在等待 CPU。");
}

for (const demo of document.querySelectorAll("[data-precedence]")) {
  const nodes = [...demo.querySelectorAll("[data-node]")];
  const order = [];
  const status = demo.querySelector("[data-message]");

  function show() {
    for (const node of nodes) {
      const done = order.includes(node.dataset.node);
      const ready = node.dataset.needs.split(" ").filter(Boolean).every((id) => order.includes(id));
      node.disabled = done || !ready;
      node.dataset.done = done;
      node.dataset.current = !node.disabled;
    }
    const ready = nodes.filter((node) => !node.disabled).map((node) => node.dataset.node);
    status.textContent = `已完成：${order.join(" → ") || "无"}。可执行：${ready.join("、") || "无"}。`;
  }
  for (const node of nodes) {
    node.addEventListener("click", () => { order.push(node.dataset.node); show(); });
  }
  demo.querySelector("[data-reset]").addEventListener("click", () => { order.length = 0; show(); });
  demo.querySelector(".lesson-controls").hidden = false;
  show();
}

for (const demo of document.querySelectorAll("[data-semaphore]")) {
  const capacity = demo.querySelector("select");
  const summary = demo.querySelector("[data-message]");
  const records = demo.querySelector("[data-log]");
  const rack = demo.querySelector("[data-processes]");
  const cards = [];
  const queue = [];
  const log = [];
  const states = Array(6).fill("idle");

  function countHeld() { return states.filter((state) => state === "held").length; }
  function value() { return Number(capacity.value) - countHeld() - queue.length; }

  function show() {
    cards.forEach(({card, status, take, release}, i) => {
      const state = states[i];
      card.dataset.state = state;
      status.textContent = {idle: "未申请", held: "持有资源", queued: "阻塞"}[state];
      take.disabled = state !== "idle";
      release.disabled = state !== "held";
    });
    demo.querySelector("[data-value]").textContent = value();
    demo.querySelector("[data-free]").textContent = Math.max(0, value());
    summary.textContent = queue.length ? queue.map((id) => `P${id + 1}`).join(" → ") : "空";
    records.replaceChildren(...log.slice(-6).map((entry) => {
      const item = document.createElement("li");
      item.textContent = entry;
      return item;
    }));
  }

  for (let i = 0; i < states.length; i++) {
    const card = document.createElement("div");
    card.className = "lesson-process-card";
    const label = document.createElement("strong");
    label.textContent = `P${i + 1}`;
    const status = document.createElement("span");
    const actions = document.createElement("div");
    actions.className = "lesson-controls";
    const take = document.createElement("button");
    const release = document.createElement("button");
    take.type = release.type = "button";
    take.textContent = "P(S)";
    release.textContent = "V(S)";
    take.setAttribute("aria-label", `P${i + 1} 执行 P`);
    release.setAttribute("aria-label", `P${i + 1} 执行 V`);
    take.addEventListener("click", () => {
      const before = value();
      states[i] = before > 0 ? "held" : "queued";
      if (states[i] === "queued") queue.push(i);
      log.push(`P${i + 1} 执行 P：${before} → ${value()}，${states[i] === "held" ? "取得资源" : "进入阻塞队列"}。`);
      show();
    });
    release.addEventListener("click", () => {
      const before = value();
      states[i] = "idle";
      const wake = queue.shift();
      if (wake !== undefined) states[wake] = "held";
      log.push(`P${i + 1} 执行 V：${before} → ${value()}，${wake === undefined ? "资源空闲" : `唤醒 P${wake + 1} 并交付资源`}。`);
      show();
    });
    actions.append(take, release);
    card.append(label, status, actions);
    rack.append(card);
    cards.push({card, status, take, release});
  }

  function reset() {
    states.fill("idle");
    queue.length = log.length = 0;
    show();
  }
  capacity.addEventListener("change", reset);
  demo.querySelector("[data-reset]").addEventListener("click", reset);
  demo.querySelector(".lesson-controls").hidden = false;
  reset();
}

for (const demo of document.querySelectorAll("[data-safety]")) {
  const buttons = [...demo.querySelectorAll("[data-need]")];
  const parse = (text) => text.split(" ").map(Number);
  const format = (vector) => `(${vector.join(", ")})`;
  const need = buttons.map((button) => parse(button.dataset.need));
  const allocation = buttons.map((button) => parse(button.dataset.allocation));
  const status = demo.querySelector("[data-message]");
  const order = [];
  let work = parse(demo.dataset.safety);

  function show() {
    const ready = [];
    buttons.forEach((button, i) => {
      const done = order.includes(button.textContent);
      button.disabled = done || !need[i].every((amount, j) => amount <= work[j]);
      button.dataset.done = done;
      button.dataset.current = !button.disabled;
      if (!button.disabled) ready.push(button.textContent);
    });
    demo.querySelector("[data-work]").textContent = format(work);
    demo.querySelector("[data-sequence]").textContent = order.join(" → ") || "尚未选择";
    status.textContent = ready.length
      ? `各类 Need 均不超过当前 Work：${ready.join("、")}。`
      : order.length === buttons.length ? "所有进程都能完成，当前序列是安全序列。" : "无法继续，找不到完整安全序列。";
  }

  buttons.forEach((button, i) => button.addEventListener("click", () => {
    work = work.map((amount, j) => amount + allocation[i][j]);
    order.push(button.textContent);
    show();
  }));
  demo.querySelector("[data-reset]").addEventListener("click", () => {
    work = parse(demo.dataset.safety);
    order.length = 0;
    show();
  });
  demo.querySelector(".lesson-controls").hidden = false;
  show();
}

for (const demo of document.querySelectorAll("[data-address-map]")) {
  const frames = demo.dataset.addressMap.split(" ").map(Number);
  const address = demo.querySelector("input");
  const result = demo.querySelector("output");
  const hex = (value, width) => value.toString(16).toUpperCase().padStart(width, "0");

  function convert() {
    const input = address.value.trim().replace(/^0x/i, "");
    if (!/^[0-9a-f]{1,8}$/i.test(input)) {
      result.textContent = "请输入 1–8 位十六进制数，可带 0x 前缀。";
      return;
    }
    const logical = Number.parseInt(input, 16);
    const page = Math.floor(logical / 4096);
    const offset = logical % 4096;
    const frame = frames[page];
    result.textContent = frame === undefined
      ? `页号 ${page} 超出本例的页表范围，页内偏移为 0x${hex(offset, 3)}。`
      : `页号 ${page} → 页框号 ${frame}。页内偏移 0x${hex(offset, 3)} 保持不变，物理地址为 0x${hex(frame * 4096 + offset, 8)}。`;
  }

  address.addEventListener("input", convert);
  demo.querySelector("label").hidden = false;
  convert();
}

function mixedIndex(blockSize, offset) {
  const size = blockSize / 4;
  const block = Math.floor(offset / blockSize);
  const remainder = offset % blockSize;
  const prefix = `逻辑块号 ${block}，块内偏移 ${remainder} B，每个索引块有 ${size} 项。`;
  if (block < 10) return `${prefix} 直接访问 inode[${block}]。`;

  let remaining = block - 10;
  for (let depth = 1; depth <= 3; depth++) {
    const count = size ** depth;
    if (remaining >= count) {
      remaining -= count;
      continue;
    }
    const route = [`inode[${9 + depth}]`];
    for (let level = depth - 1; level >= 0; level--) {
      const perEntry = size ** level;
      route.push(`索引[${Math.floor(remaining / perEntry)}]`);
      remaining %= perEntry;
    }
    return `${prefix} 路径：${route.join(" → ")} → 数据块。`;
  }
  return `${prefix} 超过本例混合索引可寻址的范围。`;
}

const calculators = {
  ratio: ([wait, service]) => `响应比 R = (等待 + 服务) ÷ 服务 = ${(1 + wait / service).toFixed(2)}。`,
  laxity: ([deadline, duration, current]) => `松弛度 L = 截止时刻 − 剩余执行时间 − 当前时刻 = ${deadline - duration - current} ms。`,
  load: ([cA, pA, cB, pB]) => {
    const utilization = cA / pA + cB / pB;
    return `CPU 总负载：${(100 * utilization).toFixed(2)}%。${utilization <= 1 ? "满足单核课件利用率条件。" : "超过单核处理能力。"}`;
  },
  disk: ([rpm, seek, sectors]) => {
    const rotation = 30000 / rpm;
    const transfer = 60000 / rpm * sectors / 128;
    return `平均旋转等待 ${rotation.toFixed(2)} ms，传输 ${transfer.toFixed(3)} ms，总访问时间 ${(seek + rotation + transfer).toFixed(2)} ms。`;
  },
  mixed: ([size, offset]) => mixedIndex(size, offset),
};

for (const demo of document.querySelectorAll("[data-calculator]")) {
  const controls = demo.querySelector(".lesson-inputs");
  const values = [...controls.querySelectorAll("input, select")];
  const output = demo.querySelector("output");
  const calculate = calculators[demo.dataset.calculator];
  function update() {
    output.textContent = values.every((input) => input.checkValidity())
      ? calculate(values.map((input) => Number(input.value)))
      : "请填写每个输入项，数值须在允许范围内。";
  }
  controls.addEventListener("input", update);
  controls.hidden = false;
  update();
}
