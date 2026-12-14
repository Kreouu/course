# 课程复习站

多科目静态复习网站，目前包含操作系统。搜索和导航可以在本地文件和静态站点中使用。

## 本地打开和构建

直接双击构建产物 `site/index.html`。修改内容后，在本目录重新构建：

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m mkdocs build --strict
```

编辑时可以用 `.venv/bin/python -m mkdocs serve` 在浏览器预览。

## 添加课程

在 `docs/` 下新建科目目录，Markdown 文件的头部写上 `course: 科目名`。知识页沿用默认类型，作业、历年题、专项页可分别填写 `kind: homework`、`exam`、`practice`。搜索根据渲染后的二、三级标题和正文生成，折叠的提示及答案不出现在结果摘要中。首页添加课程入口，`mkdocs.yml` 的 `nav` 中添加该科目的导航项。

## GitHub Pages

在仓库的 **Settings → Pages** 中，将 **Source** 设置为 **GitHub Actions**。推送到 `main` 时，[Pages 工作流](.github/workflows/pages.yml) 会执行 `mkdocs build --strict`，并发布生成的 `site/`。也可以打开 **Actions → Publish course site → Run workflow** 手动重发。

发布后可在 **Settings → Pages** 查看网址。原始对话、教材和扫描卷放在原资料目录，本项目保留整理正文、来源索引与必要的原题局部图。
