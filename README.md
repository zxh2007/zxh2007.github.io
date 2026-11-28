# Latent Space

Xuanhao Zhu 的 Hexo 博客，收錄 AI、Algorithms 和 Alive 三個板塊。[線上網站](https://zxh2007.github.io/)

`source` 分支保存 Hexo 原始碼、文章和素材。`main` 分支保存生成後的站點，供 GitHub Pages 發布。

## 本地預覽

```sh
npm ci
npm run server
```

打開 [localhost:4000](http://localhost:4000/)。執行 `npm run build` 可生成靜態站點到 `public/`。

文章放在 `source/_posts/`，第一層 `categories` 選擇 `AI`、`Algorithms` 或 `Alive`。首頁座右銘在 `source/_data/home.yml`，作者聯絡方式在 `source/_data/contacts.yml`。

## 同步和發布

提交原始碼更改後，用以下命令同步和發布。

```sh
git push origin source
npm run deploy
```

發布命令使用 `_config.yml` 裡的倉庫和分支，重新生成站點，並在遠端 `main` 當前提交之上建立發布提交。執行發布需要可推送到該 GitHub 倉庫的 Git 憑證。
