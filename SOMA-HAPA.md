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

## Kucheza kwenye Smart TV 📺
1. Fungua kivinjari cha TV (Samsung Internet, LG Web Browser, Chrome ya Android TV au Google TV) na uandike kiungo cha tovuti yako (mfano https://michezo-ya-akili.onrender.com).
2. Hali ya TV huwashwa yenyewe kwenye TV nyingi. Isipowaka, ongeza `?tv=1` mwishoni mwa kiungo, au kwenye ⚙️ Mipangilio chagua "Hali ya TV: Washa".
3. Rimoti: mishale (◀ ▲ ▶ ▼) kusogeza, **OK** kuchagua, **Rudi (Back)** kufunga dirisha au kufungua menyu ya kusimamisha ndani ya mchezo.
   - Mapacha, Daladala na Daladala Mbio: mishale inacheza moja kwa moja. Kwenye Daladala bonyeza OK kubadilisha gari. Kwenye Mbio mshale wa juu ni Ngao, OK ni Anza.
   - Michezo mingine: mishale husogeza mwanga wa uchaguzi, OK huchagua.
4. Kwa TV za zamani (kabla ya 2020) baadhi ya mpangilio unaweza kuwa tofauti kidogo. Tuambie modeli ya TV yako tukiirekebishe.
5. Kuweka kama app kamili ya Samsung (Tizen) au LG (webOS) kunahitaji SDK zao; toleo hili linafunguka kupitia kivinjari cha TV.

## Viungo vya kushiriki na picha ya WhatsApp 🔗
1. Baada ya kupata kiungo chako cha Render (mfano `https://michezo-ya-akili.onrender.com`), fungua `public/index.html` na utafute **`YOUR-SITE.onrender.com`** (inaonekana mara 3, kwenye `og:image`, `og:url` na `canonical`). Ibadilishe kuwa jina la tovuti yako, kisha `git push`.
2. Ukituma kiungo kwenye WhatsApp, kitaonyesha picha `og-image.png`, jina na maelezo mazuri.
3. **Viungo vya moja kwa moja:** `…/?g=mbio` inafungua Daladala Mbio, na `…/?g=bao&l=5` inafungua Bao Rahisi ngazi ya 5 kama changamoto. Majina ya michezo: mapacha, ushanga, daladala, ndoo, methali, neno, mbio, mandazi, pete, bao.

## Vipimo vya ubora 🧪
Kabla ya kila toleo jipya, kwenye kompyuta yenye Node.js (toleo 18 au zaidi):
```
cd tests
npm install
npm test
```
Vipimo vinacheza michezo yote kwa kufuata msaada, vinajaribu wachezaji watatu kwenye Daladala Mbio (mzuri, dhaifu, asiyecheza), mhariri wa ngazi, menyu, na kukagua msimbo unaendana na TV za zamani. Vyote vikipita, utaona `zimepita`.

## Mchezo wa 3D: Teleza Zanzibar 🏎️
Umejumuishwa kama ukurasa tofauti: `https://JINA-LAKO.onrender.com/teleza-zanzibar.html` (unatumia `three.min.js` iliyo kwenye folda ile ile, kwa hiyo unachezeka bila mtandao baada ya kufunguliwa mara moja). Shikilia kushoto au kulia wa skrini kuteleza.
