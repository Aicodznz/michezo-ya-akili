# Michezo ya Akili: kuhost kwenye Render

Muundo wa folda hii:

```
render.yaml          <- mipangilio ya Render (Blueprint)
public/              <- tovuti yenyewe (index.html, sw.js, manifest, ikoni)
```

Render inahitaji **hazina ya Git** (GitHub, GitLab au Bitbucket). Hakuna "buruta na uachie" kama Netlify.

## Hatua 1: weka kwenye GitHub
1. Tengeneza hazina mpya tupu kwenye github.com (mfano `michezo-ya-akili`).
2. Kwenye kompyuta, ndani ya folda hii:
```
git init
git add .
git commit -m "Michezo ya Akili"
git branch -M main
git remote add origin https://github.com/JINA_LAKO/michezo-ya-akili.git
git push -u origin main
```
(Bila Git: kwenye ukurasa wa hazina bonyeza **Add file > Upload files**, buruta `render.yaml` na folda `public` nzima, kisha **Commit**.)

## Hatua 2: Render
**Njia A (rahisi, bila render.yaml):**
1. dashboard.render.com > **New > Static Site**
2. Chagua hazina yako, Branch: `main`
3. Build Command: `echo ok`   (au iache wazi kama inaruhusu)
4. **Publish Directory: `public`**
5. Bonyeza **Deploy Static Site**

**Njia B (Blueprint):** **New > Blueprint**, chagua hazina; Render itasoma `render.yaml` yenyewe.

Baada ya dakika chache utapata kiungo kama `https://michezo-ya-akili.onrender.com`. HTTPS ni ya kiotomatiki, na inahitajika ili iweze kuwekwa kwenye simu.

## Kuweka kwenye simu na kucheza bila mtandao
- Android (Chrome): fungua kiungo, bonyeza "📲 Weka kwenye simu" ndani ya menyu (au menyu ya Chrome > Install app).
- iPhone (Safari): Share ⬆️ > Add to Home Screen.
- Fungua mara moja ukiwa na mtandao; baadaye unacheza bila mtandao.

## Kusasisha
Badilisha faili, kisha kwenye `public/sw.js` badilisha `const V='akili-v2'` kuwa `akili-v3` (na kuendelea) ili simu zichukue toleo jipya. Kisha `git push`; Render itatoa upya yenyewe.

## Mambo ya kujua
- Jedwali la washindi (🏅) limefichwa kwenye toleo hili (linahitaji seva).
- Kutuma alama kwa WhatsApp kunahitaji mtandao.
- Maendeleo yanahifadhiwa kwenye simu husika. Tumia "Hifadhi nakala" kwenye Mipangilio kuyahamisha.

## Njia ya haraka ya kutuma GitHub
Kwenye kompyuta yenye Git: bonyeza mara mbili `tuma-github.bat` (Windows) au endesha `sh tuma-github.sh` (Mac/Linux). Andika jina lako la GitHub na jina la hazina uliyotengeneza. Ukiombwa kuingia, ingia kwa akaunti yako ya GitHub.
