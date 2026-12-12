importScripts("https://storage.googleapis.com/workbox-cdn/releases/6.2.0/workbox-sw.js");

const {registerRoute, setCatchHandler} = workbox.routing;
const {CacheFirst, NetworkFirst, StaleWhileRevalidate} = workbox.strategies;
const {CacheableResponsePlugin} = workbox.cacheableResponse;
const {ExpirationPlugin} = workbox.expiration;
const {PrecacheController, PrecacheRoute, cleanupOutdatedCaches} = workbox.precaching;

self.skipWaiting();
workbox.core.clientsClaim();

const DAY = 24 * 60 * 60; // in seconds
const precache = new PrecacheController();
precache.addToCacheList([{"url":"Advanced-options-DxeUOEDW.js","revision":"c690a202"},{"url":"Assistant-EyBgn0Wh.js","revision":"0718772c"},{"url":"Battle-Simulator-i-FHamqd.js","revision":"91b73757"},{"url":"Changelog-CsgDNQIN.js","revision":"fe936f79"},{"url":"Chronicle-BvRaB1Iz.js","revision":"65377401"},{"url":"Coastline-Editor-Bm7KFlWw.js","revision":"974602d0"},{"url":"Culture-sets-oduH_LM7.js","revision":"064f8faa"},{"url":"Culture-types-7rOSwQCu.js","revision":"9e7c81d9"},{"url":"Data-import-BS4L0z5R.js","revision":"42b1cf01"},{"url":"Dependencies-CNvYzxcl.js","revision":"b42a8bc5"},{"url":"Development-BN-b-y2l.js","revision":"ee55bc15"},{"url":"Dropbox-sdk.min-Dp8B_Zz_.js","revision":"2a06468b"},{"url":"Economy-CnoDJDYl.js","revision":"19d89eda"},{"url":"Emblems-CwG4W3zg.js","revision":"d09743e1"},{"url":"GIS-data-export-BC98XCp8.js","revision":"a0decc22"},{"url":"Geographical-Features-Overview-CdHvki_h.js","revision":"81fba08e"},{"url":"Goods-spread-functions-CsPG_hhz.js","revision":"264f297b"},{"url":"Heightmap-customization-X4HE1tRU.js","revision":"c28b525c"},{"url":"Heightmap-image-overlay-DrFCjdsw.js","revision":"7d01eb38"},{"url":"Heightmap-template-editor-Dy3ZRcdZ.js","revision":"1fd8642f"},{"url":"Home-BX1PZHZx.js","revision":"b0d00169"},{"url":"Hotkeys-BR6peWmv.js","revision":"38155e9f"},{"url":"Icons-BkM6eRZn.js","revision":"bf9cb478"},{"url":"Install-with-Nix-DyyKMmMl.js","revision":"2a9164a2"},{"url":"Journeys-CYRbQVdj.js","revision":"623b0f17"},{"url":"Knowledge Base-DnfJUcEc.js","revision":"488d55de"},{"url":"Map-embellishments-Ds6n3Van.js","revision":"fa7c2f5e"},{"url":"Markers-PNqdas2L.js","revision":"bbb34abc"},{"url":"Military-Forces-DaSHZxiS.js","revision":"24d067d1"},{"url":"Names-D300BMUI.js","revision":"8369baaa"},{"url":"Ollama-text-generation-DP-WeU7w.js","revision":"b66b6c62"},{"url":"Omnibar-xZanHWOb.js","revision":"66fbe327"},{"url":"Performance-settings-DguNxvMG.js","revision":"5190a498"},{"url":"Policy-CQh8hApH.js","revision":"370f3c8f"},{"url":"Q_A-cMf8M3Gq.js","revision":"3edca12e"},{"url":"Quick-Start-Tutorial-BrewJwqQ.js","revision":"6a4e65e8"},{"url":"Reporting-bugs-and-ideas-CJDEmQvV.js","revision":"205507ae"},{"url":"River-Editor-DOlQCgfO.js","revision":"668a799d"},{"url":"Run-FMG-locally-DCjn9mNi.js","revision":"0677e9d0"},{"url":"Scale-and-distance-asbAKBP5.js","revision":"bd902a4f"},{"url":"URL-parameters-Bbj7Po6E.js","revision":"69bcd904"},{"url":"User-Interface-BBvNuQjL.js","revision":"adde9fe4"},{"url":"Working-offline-BjcPaP9y.js","revision":"0f8eb060"},{"url":"Wrap-Tool-CvixOv1C.js","revision":"db37eaea"},{"url":"_Footer-CoCNk46l.js","revision":"6bcf9a6f"},{"url":"added-labels-sTOr4JzM.js","revision":"28a79135"},{"url":"af-B0mdRbfU.js","revision":"ebd8e9fb"},{"url":"ai-generator-BJoYjTOK.js","revision":"f7e3c65d"},{"url":"amazigh-c2ePpwi2.js","revision":"b91f4956"},{"url":"annex-mode-8ehp0Apl.js","revision":"e6cc7d18"},{"url":"app-BSI78c6H.js","revision":"a4526cad"},{"url":"app-CrjOgon3.css","revision":"81035c46"},{"url":"app-offer-CEipYeqO.js","revision":"0f15bc82"},{"url":"arabic-_qk2vfJW.js","revision":"5559882f"},{"url":"arachnid-CH_Qq1Ln.js","revision":"f75501b9"},{"url":"armenian-DAihfwDo.js","revision":"3ce336c1"},{"url":"assistant-CGXzX_oC.js","revision":"23815c43"},{"url":"atlas-library.js","revision":"a938a56d"},{"url":"atlas-polygon.js","revision":"7f8619e8"},{"url":"auralis.html","revision":"c9b159d1"},{"url":"auto-update-CO1Z6xcN.js","revision":"4fbb1c44"},{"url":"basque-BL33kQf_.js","revision":"665b12c5"},{"url":"battle-screen-B86g3PeW.js","revision":"03f07ce5"},{"url":"battle-site-S87h6O-n.js","revision":"5c59a01a"},{"url":"be-WwqaJlNy.js","revision":"f5dcf430"},{"url":"bg-x48OQC7t.js","revision":"abd8830f"},{"url":"biomes-editor-C4dvoXz7.js","revision":"75d1c2dc"},{"url":"biomes-generator-D0utzBJz.js","revision":"3dcb0d59"},{"url":"bn-DthxJa1Z.js","revision":"4529f4c1"},{"url":"browser-saves-wSIMT4Mm.js","revision":"4252934f"},{"url":"brush-circle-BNWTrHUz.js","revision":"cf02c68c"},{"url":"brush-utils-B5xtY9tr.js","revision":"da893237"},{"url":"burg-creator-SABCB9qk.js","revision":"9525fde4"},{"url":"burg-economy-overview-Ch4iig5I.js","revision":"5804cfd7"},{"url":"burg-editor-JHzjK-6D.js","revision":"4b2152e4"},{"url":"burg-group-editor-nShoRi0A.js","revision":"5cb96266"},{"url":"burgs-overview-W9Bydvvq.js","revision":"022583e1"},{"url":"cantonese-Bq1aM6JU.js","revision":"920bb49b"},{"url":"canvas-C2uNZkm3.js","revision":"399c91c5"},{"url":"castillian-BwhjOxFc.js","revision":"f2551a83"},{"url":"celestial-t8rfiTuy.js","revision":"86222fa7"},{"url":"cell-info-Banx93Sb.js","revision":"5c65e5e0"},{"url":"charges-BKq699Us.js","revision":"a6539d99"},{"url":"charts-overview--wTsoKnW.js","revision":"ed369d6d"},{"url":"chinese-DocAyhvZ.js","revision":"f4c2fc20"},{"url":"chronicle-DSy1TAa5.js","revision":"2b9004d7"},{"url":"chronicle-record-editor-BitD6ei3.js","revision":"270289c4"},{"url":"cloud-BdQt8Ozx.js","revision":"ff6a10ce"},{"url":"coastline-editor-DTxojLHg.js","revision":"3fb2f1a9"},{"url":"color-picker-B8AbCRGm.js","revision":"c1489289"},{"url":"color-utils-CTVC9aDx.js","revision":"395adb3b"},{"url":"compare-prices-CNLFvTre.js","revision":"75bd1b92"},{"url":"configuration-B0gI0wBd.js","revision":"b6d39c04"},{"url":"connection--fmCLoHl.js","revision":"8d0ef7f3"},{"url":"context-menu-CCugubQs.js","revision":"a89bc9f5"},{"url":"control-points-ywnMQ5PB.js","revision":"e951ec8a"},{"url":"controllers-Bt1G1WcP.js","revision":"dff09340"},{"url":"controls-BcRWaFp9.js","revision":"772f5228"},{"url":"cs-htmWZ3kH.js","revision":"e6a00e03"},{"url":"csv-UkoCDOTV.js","revision":"874e94f6"},{"url":"csv-upload-pkDIwuEC.js","revision":"ae39b4be"},{"url":"cultures-editor-B290AogT.js","revision":"ba176bfc"},{"url":"d3-axis-ChvWZg1j.js","revision":"6100f9ad"},{"url":"d3-drag-B27IT3DK.js","revision":"e00e8faa"},{"url":"d3-hierarchy-CeFSMQzF.js","revision":"e93ba7e9"},{"url":"d3-scale-CsvLxqvl.js","revision":"1489089a"},{"url":"d3-transition-XJOzsGm-.js","revision":"0d20f2be"},{"url":"d3-zoom-CA3nj3dW.js","revision":"c3ec9ac1"},{"url":"da-BFIexOcx.js","revision":"21c8bfbd"},{"url":"dark-elven-C8CIGdUc.js","revision":"f2a097c7"},{"url":"data-model-BpENbEbv.js","revision":"1458dc29"},{"url":"de-B4V68dJa.js","revision":"696a8950"},{"url":"development-editor-BgvsTd-Y.js","revision":"7f635b14"},{"url":"development-overlay-c5Ba7MCy.js","revision":"8c3c934d"},{"url":"development-view-BhV88-oB.js","revision":"07a87c12"},{"url":"dialog-GHRgLD6j.js","revision":"1fc495c9"},{"url":"diplomacy-VuKz5E8x.js","revision":"0b69eb6f"},{"url":"diplomacy-editor-DIwOlr5G.js","revision":"21edd296"},{"url":"diplomacy-overview-CCDX2v6D.js","revision":"6067d535"},{"url":"divisions-D7Y8Uk-4.js","revision":"007dfce8"},{"url":"dothraki-DXp_MqGh.js","revision":"68158dd5"},{"url":"dovahzul-ZZRJF9Jb.js","revision":"d450175a"},{"url":"draw-heightmap-Nvd24Nx_.js","revision":"40ce40d8"},{"url":"drawability-CM7AwqcN.js","revision":"ff71f63c"},{"url":"dropbox.html","revision":"f77bfd7c"},{"url":"dutch-CT0ZZ0qs.js","revision":"36653e6b"},{"url":"dwarven-BT3kr8Tc.js","revision":"695ed1a0"},{"url":"economy-overview-C-Z8ot_G.js","revision":"96f307c4"},{"url":"economy-view-UZRVGAog.js","revision":"b321a253"},{"url":"effects-CXdx3NCF.js","revision":"6a60a3d4"},{"url":"egyptian-DmQGSTN6.js","revision":"ffaa3229"},{"url":"el-D-qfpFen.js","revision":"3c2c15a4"},{"url":"elevation-profile-DulpKpho.js","revision":"d1dc74b0"},{"url":"emblem-image-CrFbLoG-.js","revision":"053e06f7"},{"url":"emblems-editor-LwByYaku.js","revision":"5141361d"},{"url":"english-am4XVhGu.js","revision":"dab1b4fd"},{"url":"environment-BDBII_BV.js","revision":"b689f5f0"},{"url":"eras-editor-CWe_9EEX.js","revision":"8f24905c"},{"url":"es-BjLVLrRh.js","revision":"d8b4a958"},{"url":"ethiopic-BOKJr-7v.js","revision":"2649aec7"},{"url":"export-CfrjcWVU.js","revision":"ac1edc9c"},{"url":"export-json-CbhjwEcO.js","revision":"cf3340a0"},{"url":"features-overview-DYLgZrN-.js","revision":"b6f33827"},{"url":"file-name-B95gRTjS.js","revision":"b656d430"},{"url":"finnic-DEqUWNyf.js","revision":"8a759fe2"},{"url":"fonts-DiC5mP1Y.js","revision":"b9db4417"},{"url":"fr-DCT4As_l.js","revision":"65d28cb5"},{"url":"french-uYnEWd5J.js","revision":"df9d538b"},{"url":"gaelic-xbI4A4HB.js","revision":"411717b2"},{"url":"gaulish-CVAUI7B9.js","revision":"d311797c"},{"url":"georgian-nqDdSGPc.js","revision":"653396a5"},{"url":"german-DqXUUn2s.js","revision":"30651d9b"},{"url":"giant-DqZg2H_y.js","revision":"270403fe"},{"url":"gifenc-yI18X69U.js","revision":"db447039"},{"url":"gnome-ChitPYo2.js","revision":"3b9fde00"},{"url":"goblin-Or2MnIUt.js","revision":"13b400a2"},{"url":"good-editor-BrJvEEPk.js","revision":"df478156"},{"url":"goods-distribution-editor-BFPo4kqr.js","revision":"8bb8d145"},{"url":"goods-editor-CtMc2Lor.js","revision":"e0c7e203"},{"url":"gothic-xWttlWi0.js","revision":"95a2c0d6"},{"url":"graph-override-BS5ZdrkL.js","revision":"94007afd"},{"url":"greek-9WjB2XFM.js","revision":"e336521f"},{"url":"halfling-C3kHGh9U.js","revision":"2d137b42"},{"url":"hawaiian-C6BMCrKP.js","revision":"47c43ebe"},{"url":"header-BbMfhoGr.jpg","revision":"d1d09829"},{"url":"heightmap-editor-Bf5Em_L6.js","revision":"648994bc"},{"url":"heightmap-generator-DzH0oZDk.js","revision":"883f4308"},{"url":"heightmap-selection-DKj_-2NG.js","revision":"ddd0f3f8"},{"url":"heightmaps/africa-centric.png","revision":"5983b84f"},{"url":"heightmaps/arabia.png","revision":"60e4b200"},{"url":"heightmaps/atlantics.png","revision":"297ee191"},{"url":"heightmaps/britain.png","revision":"184d3e92"},{"url":"heightmaps/caribbean.png","revision":"e3a7f190"},{"url":"heightmaps/east-asia.png","revision":"7a7cc7e1"},{"url":"heightmaps/eurasia.png","revision":"b39d203b"},{"url":"heightmaps/europe-accented.png","revision":"e83ef22a"},{"url":"heightmaps/europe-and-central-asia.png","revision":"a78319b6"},{"url":"heightmaps/europe-central.png","revision":"28f7f5f5"},{"url":"heightmaps/europe-north.png","revision":"5c75687a"},{"url":"heightmaps/europe.png","revision":"7f7debbe"},{"url":"heightmaps/greenland.png","revision":"403c79ec"},{"url":"heightmaps/hellenica.png","revision":"a26c47fe"},{"url":"heightmaps/iceland.png","revision":"9e6b3932"},{"url":"heightmaps/import-rules.txt","revision":"717d7d5b"},{"url":"heightmaps/indian-ocean.png","revision":"0fde55cb"},{"url":"heightmaps/mediterranean-sea.png","revision":"da56ae5f"},{"url":"heightmaps/middle-east.png","revision":"f7764042"},{"url":"heightmaps/north-america.png","revision":"a34787a2"},{"url":"heightmaps/us-centric.png","revision":"8f491da6"},{"url":"heightmaps/us-mainland.png","revision":"4d5b9521"},{"url":"heightmaps/world-from-pacific.png","revision":"64a9b798"},{"url":"heightmaps/world.png","revision":"71e82ef4"},{"url":"hi-i-duXzFf.js","revision":"40fe2d1e"},{"url":"hierarchy-tree-CXvTiTWA.js","revision":"05cff402"},{"url":"highlight-VgfVUfSO.js","revision":"7ee03363"},{"url":"highlighting-Do51S_Xl.js","revision":"b7c6fc45"},{"url":"hindustani-DLk4vBWU.js","revision":"71945cb9"},{"url":"hu-DibUPmq5.js","revision":"aa93f1e6"},{"url":"human-generic-BsLZEjTk.js","revision":"46e3e810"},{"url":"hungarian-BbhjvegS.js","revision":"588cffdf"},{"url":"ice-editor-D8DJQoi3.js","revision":"9cdd87a2"},{"url":"ice-generator-DGukOYvd.js","revision":"69f46ccd"},{"url":"icon-picker-C-fQlZny.js","revision":"32d8e1c0"},{"url":"icons-archive-CVT9X5Hr.js","revision":"d3dd4cac"},{"url":"icons-burgs-atlas-eVdvNnWX.js","revision":"72ba3b73"},{"url":"icons-burgs-illustrated-CsVOuJYB.js","revision":"6c1cd726"},{"url":"icons-burgs-watabou-C927-m1d.js","revision":"6d8e45ef"},{"url":"icons-charges-agriculture-DLuF4dUX.js","revision":"eb114189"},{"url":"icons-charges-architecture-5zmsSzOw.js","revision":"03bd0f64"},{"url":"icons-charges-arms-q1BwNzgg.js","revision":"98a14a27"},{"url":"icons-charges-beastHeads-BOC7CtFr.js","revision":"5688638b"},{"url":"icons-charges-beasts-DmfWg69M.js","revision":"ddad693d"},{"url":"icons-charges-birds-Cjmx7dHz.js","revision":"0a46c736"},{"url":"icons-charges-bodyparts-DFQQAtxC.js","revision":"ab2e9f9c"},{"url":"icons-charges-bugs-D-MTaRPu.js","revision":"7f7929e9"},{"url":"icons-charges-conventional-xcRkP3Hx.js","revision":"acce5b99"},{"url":"icons-charges-crosses-C6ued-xP.js","revision":"e61820e1"},{"url":"icons-charges-fantastic-H7qbV5A4.js","revision":"baf3a20e"},{"url":"icons-charges-fishes-CAfqoUWN.js","revision":"6437a9a4"},{"url":"icons-charges-miscellaneous-DtWt7gYG.js","revision":"4ea3e4c0"},{"url":"icons-charges-molluscs-B9ZoXy3H.js","revision":"76c8df2f"},{"url":"icons-charges-ornaments-DJuq2TR5.js","revision":"19d201e7"},{"url":"icons-charges-people-CeEq2UNd.js","revision":"196853d2"},{"url":"icons-charges-plants-CQTwdpcT.js","revision":"b9df8600"},{"url":"icons-charges-reptiles-C5d7ZGU9.js","revision":"7670cca2"},{"url":"icons-charges-seafaring-DkjcPpIM.js","revision":"cf0f61c8"},{"url":"icons-charges-tools-CUGVQPMH.js","revision":"3f85ffb3"},{"url":"icons-goods-DBPFh6C2.js","revision":"1a5b544f"},{"url":"icons-ports--RVesfRC.js","revision":"47b29cce"},{"url":"icons-relief-colored-BPd7uOIQ.js","revision":"11572dca"},{"url":"icons-relief-gray-DJQUmMyY.js","revision":"2a8a5983"},{"url":"icons-relief-illustrated-DpAi9MPX.js","revision":"ee57a6c7"},{"url":"icons-relief-simple-B_kESTVh.js","revision":"a1280c0b"},{"url":"icons-relief-stickers-DNpI-6dl.js","revision":"b42ecf60"},{"url":"id-DJzasgNv.js","revision":"02c0a807"},{"url":"images/Discord.png","revision":"c286fac8"},{"url":"images/Facebook.png","revision":"d8f6fd63"},{"url":"images/Pinterest.png","revision":"8180482a"},{"url":"images/Reddit.png","revision":"1d9fb4c9"},{"url":"images/Twitter.png","revision":"3d4be405"},{"url":"images/icons/favicon-16x16.png","revision":"ef1dc52c"},{"url":"images/icons/favicon-32x32.png","revision":"85b2ed24"},{"url":"images/icons/icon_x512.png","revision":"96db41ec"},{"url":"images/icons/maskable_icon_x128.png","revision":"43deca06"},{"url":"images/icons/maskable_icon_x192.png","revision":"8df7457d"},{"url":"images/icons/maskable_icon_x384.png","revision":"29269c99"},{"url":"images/icons/maskable_icon_x512.png","revision":"a4549048"},{"url":"images/kiwiroo.png","revision":"61f54115"},{"url":"images/markers/ship.svg","revision":"2ab0488f"},{"url":"images/markers/wagon.svg","revision":"b886e64e"},{"url":"images/pattern1.png","revision":"5bed361c"},{"url":"images/pattern2.png","revision":"f0940ccd"},{"url":"images/pattern3.png","revision":"e17a59c5"},{"url":"images/pattern4.png","revision":"4c29905f"},{"url":"images/pattern5.png","revision":"27767e4b"},{"url":"images/pattern6.png","revision":"54e9be30"},{"url":"images/preview.png","revision":"d30e01fe"},{"url":"images/style-presets/ancient.avif","revision":"1f8ce67c"},{"url":"images/style-presets/atlas.avif","revision":"8c4871c4"},{"url":"images/style-presets/cinderwood.avif","revision":"c24dd37c"},{"url":"images/style-presets/clean.avif","revision":"c4cccc45"},{"url":"images/style-presets/cyberpunk.avif","revision":"48b0c56e"},{"url":"images/style-presets/darkSeas.avif","revision":"44b7954c"},{"url":"images/style-presets/default.avif","revision":"347a7e43"},{"url":"images/style-presets/frostbite.avif","revision":"bbbbaeef"},{"url":"images/style-presets/gloom.avif","revision":"0ab45eb3"},{"url":"images/style-presets/ink.avif","revision":"b622b205"},{"url":"images/style-presets/light.avif","revision":"7196d45a"},{"url":"images/style-presets/monochrome.avif","revision":"39b3cdd1"},{"url":"images/style-presets/night.avif","revision":"8d13e517"},{"url":"images/style-presets/pale.avif","revision":"6827632a"},{"url":"images/style-presets/watercolor.avif","revision":"e0c90db2"},{"url":"images/textures/antique-big.jpg","revision":"e018ce4b"},{"url":"images/textures/antique-small.jpg","revision":"18ebde80"},{"url":"images/textures/folded-paper-big.jpg","revision":"eb156d1b"},{"url":"images/textures/folded-paper-small.jpg","revision":"d4588330"},{"url":"images/textures/gray-paper.jpg","revision":"79d3e355"},{"url":"images/textures/iran-small.jpg","revision":"7a2c9c37"},{"url":"images/textures/marble-big.jpg","revision":"264f0ff8"},{"url":"images/textures/marble-blue-big.jpg","revision":"85017608"},{"url":"images/textures/marble-blue-small.jpg","revision":"7aa3717b"},{"url":"images/textures/marble-small.jpg","revision":"062aabd9"},{"url":"images/textures/mars-big.jpg","revision":"e835a07b"},{"url":"images/textures/mars-small.jpg","revision":"6cefbda7"},{"url":"images/textures/mauritania-small.jpg","revision":"8886930b"},{"url":"images/textures/mercury-big.jpg","revision":"1603b5c7"},{"url":"images/textures/mercury-small.jpg","revision":"334fbff6"},{"url":"images/textures/ocean.jpg","revision":"4fc82bfc"},{"url":"images/textures/pergamena-small.jpg","revision":"eeb50ab4"},{"url":"images/textures/plaster.jpg","revision":"0094ce95"},{"url":"images/textures/soiled-paper-vertical.png","revision":"0b33f76d"},{"url":"images/textures/soiled-paper.jpg","revision":"af3e72ba"},{"url":"images/textures/spain-small.jpg","revision":"c7fdf23d"},{"url":"images/textures/timbercut-big.jpg","revision":"1f009d0e"},{"url":"images/textures/timbercut-small.jpg","revision":"93c12f56"},{"url":"images/waves.png","revision":"d6665b72"},{"url":"images/whitecaps.png","revision":"02c85e61"},{"url":"index-Db2ruN-Q.js","revision":"e26aa850"},{"url":"index-DzK-m6QN.css","revision":"0c18e1d8"},{"url":"index.html","revision":"3693e9c2"},{"url":"infernal-CpzGnCWh.js","revision":"c950c5d2"},{"url":"inuit-DtIBOKHY.js","revision":"c3e75f2a"},{"url":"iranian-Bftupqx9.js","revision":"134a33a8"},{"url":"iroquoian-CRb5Guy3.js","revision":"684ad703"},{"url":"islands.html","revision":"2af53e86"},{"url":"it-aKJvDKgD.js","revision":"621cf651"},{"url":"italian-DEAMQ2JN.js","revision":"7ca30f08"},{"url":"ja-CMdyT5qm.js","revision":"71a40819"},{"url":"japanese-VHLA14JE.js","revision":"a7db3588"},{"url":"journey-editor-DHwoOhey.js","revision":"ffefa589"},{"url":"journey-travel-CW8dAwZd.js","revision":"e81c35cf"},{"url":"journeys-generator-CFNN81Ud.js","revision":"67c7535d"},{"url":"journeys-overview-DAJlgqWX.js","revision":"143ea941"},{"url":"jszip.min-D3oHJpOE.js","revision":"c2018f29"},{"url":"karnataka-B98TjwrK.js","revision":"274962f5"},{"url":"khmer-B8PQvpAA.js","revision":"146d5303"},{"url":"ko-DO8k8SpD.js","revision":"fc063083"},{"url":"korean-D8bg2oPh.js","revision":"d43b6860"},{"url":"label-creator-B8f72a6T.js","revision":"bad84fef"},{"url":"labels-editor-BuPOTAri.js","revision":"7a50a50f"},{"url":"labels-group-editor-Damqcqg3.js","revision":"7104efce"},{"url":"labels-overview-CRpn2Aq8.js","revision":"26fe6174"},{"url":"lakes-editor-DT8S8F-G.js","revision":"59275496"},{"url":"layers-B8Mmwceo.js","revision":"a8cb64df"},{"url":"layers-order-CPO3VjUg.js","revision":"c27eb442"},{"url":"levantine-Eg_kP9p9.js","revision":"e7e8c283"},{"url":"limitation-picker-BjvrHmOz.js","revision":"21ed951a"},{"url":"line-weights-DEJyfRAO.js","revision":"f0f8f396"},{"url":"lithuanian-UkEOwt_y.js","revision":"2bc17b60"},{"url":"load-DnpvzLg7.js","revision":"cc933555"},{"url":"local-db-BzaJs2nr.js","revision":"1a0f6ce6"},{"url":"logger-mqc6L8RD.js","revision":"5e13678c"},{"url":"lore-editor-D63XgiRn.js","revision":"fa1cd39b"},{"url":"malay-Bes2ueEU.js","revision":"f54b9b27"},{"url":"manifest.webmanifest","revision":"217eb4dc"},{"url":"maori-Cr3MFa_F.js","revision":"ba0b56fa"},{"url":"map-brush-B57ugJjp.js","revision":"32c9a4d9"},{"url":"map-history-agx5pkdg.js","revision":"85c53507"},{"url":"map-placement-CvunQdDe.js","revision":"493b2822"},{"url":"map-restoration-BRtM2z2p.js","revision":"ae4351c9"},{"url":"markdown-CKLBkj6p.js","revision":"d0c2a7d9"},{"url":"marker-creator-_FG6ifx5.js","revision":"1f46a55e"},{"url":"markers-editor-Bz8fJyY3.js","revision":"c62f1f9f"},{"url":"markers-in-radius-C-4WLRl0.js","revision":"5f89b6db"},{"url":"markers-overview-Cfznn0cO.js","revision":"d40c1797"},{"url":"markers-settings-DFsCPimZ.js","revision":"dd509e66"},{"url":"market-deals-overview-CqN7jE-O.js","revision":"f683ca6e"},{"url":"market-overview-CiLOJ5m-.js","revision":"253b46cb"},{"url":"markets-overview-Crgh1deZ.js","revision":"7c72f98a"},{"url":"maya-DFS4x615.js","revision":"87f144f6"},{"url":"measurers-editor-BYwz6a2g.js","revision":"9c5532a6"},{"url":"measurers-generator-DazKvylb.js","revision":"b5a6a570"},{"url":"mesopotamian-BtU0q4MZ.js","revision":"4d14ac1a"},{"url":"military-generator-C6F8AT4c.js","revision":"8bd3ab79"},{"url":"military-overview-Qog2jUAX.js","revision":"4bbf359a"},{"url":"minimap-DamFThKo.js","revision":"cf4cfbaa"},{"url":"mongolian-Db_uD1Pd.js","revision":"a196b9fc"},{"url":"nahuatl-NRIhwGpE.js","revision":"1c72bc22"},{"url":"name-concepts-CiKw2VMU.js","revision":"fb0bbf03"},{"url":"name-editor-D6AMtick.js","revision":"de3e53d9"},{"url":"name-patterns-ChN2l84i.js","revision":"11f45103"},{"url":"named-places-Bu_Kp2WL.js","revision":"0f8fc80a"},{"url":"namesbase-editor-DwQ9_05Z.js","revision":"f9cba3c3"},{"url":"namesbase-file-DR3rHKkS.js","revision":"a30643c8"},{"url":"namesbases-overview-BUxWWGi9.js","revision":"12c9bc8f"},{"url":"navajo-DvMswPZa.js","revision":"58a0b5cf"},{"url":"nigerian-Cxf9C-7C.js","revision":"287a9c60"},{"url":"nl-BOzhAioS.js","revision":"6fb1bfb6"},{"url":"node-utils-DhWtuQhr.js","revision":"3f572e93"},{"url":"nordic-DMryaDVM.js","revision":"1caae068"},{"url":"notes-editor-DVB7LGv8.css","revision":"f77202e3"},{"url":"notes-editor-DoxIHiFW.js","revision":"0b898a5b"},{"url":"notes-yZxmpE7S.js","revision":"b5311ca1"},{"url":"notices-CIZXw_BD.js","revision":"734ab4f8"},{"url":"ojibwe-DX5MwWxl.js","revision":"4dc85898"},{"url":"omnibar-DIWNgiA5.js","revision":"ee3e9176"},{"url":"options-model-CueWZV0Q.js","revision":"dfb24967"},{"url":"orc-B0wHelOd.js","revision":"3d865146"},{"url":"ordinaries-BckIQEQk.js","revision":"f95f1e57"},{"url":"pack-generator-Cqr2yQ6c.js","revision":"a3119fb6"},{"url":"packed-graph-CEB7xWqO.js","revision":"6e85a573"},{"url":"paint-editor-CkwvUEyB.js","revision":"8a71e87a"},{"url":"phoenician-DFN-7zyl.js","revision":"a23e3dce"},{"url":"pictures-3hmQkJo1.js","revision":"72b59e96"},{"url":"pl-bjduMq52.js","revision":"ce1afefc"},{"url":"platform-DTm4fXN0.js","revision":"032bd56a"},{"url":"polish-BjFGMoBO.js","revision":"a19b064c"},{"url":"portuguese-CdQaDd0V.js","revision":"e972ca8f"},{"url":"production-chains-BBF93SOH.js","revision":"c7cf97f8"},{"url":"production-generator-uxv03s5y.js","revision":"969bc787"},{"url":"prosperity-BFtCcN7P.js","revision":"8729bc0f"},{"url":"provinces-editor-BnZDLbpm.js","revision":"12095ce5"},{"url":"provinces-regeneration-DAd_c1Dr.js","revision":"60e33dd7"},{"url":"pt-BR-DqRZDGzT.js","revision":"fea7e42c"},{"url":"pt-V5enaLd6.js","revision":"c75fc8c8"},{"url":"quechua-DU_q_pfM.js","revision":"f8271c51"},{"url":"quenya-Cm50K4zR.js","revision":"db5db41c"},{"url":"regiment-editor-vYU0zy9t.js","revision":"83eb9e70"},{"url":"regiments-overview-BsSKC1dJ.js","revision":"22116191"},{"url":"registry-CwrTqJ86.js","revision":"f6d60ff3"},{"url":"release-notes-BLuLs4G3.js","revision":"bea2a1be"},{"url":"relief-editor-D_xJpVJh.js","revision":"47f580cd"},{"url":"relief-pool-editor-XG-BgnGI.js","revision":"3e9534c7"},{"url":"relief-previews-DxvlWf-o.js","revision":"1ace3408"},{"url":"relief-rules-editor-a9eUeX7f.js","revision":"81e6fa54"},{"url":"religions-editor-BzI5QxTj.js","revision":"eeee572a"},{"url":"reveal-BeSyQX9K.js","revision":"87cb99ad"},{"url":"river-auto-creator-Bz93g1tZ.js","revision":"05c847dc"},{"url":"river-creator-BK48vaZs.js","revision":"866d2ddc"},{"url":"river-editor-BhPJXCSS.js","revision":"908446ea"},{"url":"river-groups-editor-DyTa2P0o.js","revision":"85dfb9a0"},{"url":"rivers-overview-Dv2N-hgd.js","revision":"c6a55e4b"},{"url":"ro-CNpKA3m1.js","revision":"25645010"},{"url":"robotic-SFESCask.js","revision":"77ebcdf0"},{"url":"rolldown-runtime-9C0vUP4u.js","revision":"c6c5a7b0"},{"url":"roman-Dl3-qdct.js","revision":"b2ef66a3"},{"url":"romanian-CvyQx7M5.js","revision":"dd7e7801"},{"url":"route-creator-BRRHg2pP.js","revision":"47ae4629"},{"url":"route-editor-BbWFgfOu.js","revision":"12b7dee0"},{"url":"route-groups-editor-h6fe47K6.js","revision":"6f068cbc"},{"url":"routes-overview-C5JxjqMq.js","revision":"a3a1661b"},{"url":"ru-CeNshJR0.js","revision":"3dc4bbee"},{"url":"ruthenian-DVbEpwbm.js","revision":"3c8999f4"},{"url":"sanskrit-D6AhU7Je.js","revision":"720b45d7"},{"url":"schema-form-BegmYRPT.js","revision":"44456e5b"},{"url":"serbian-DG64XugW.js","revision":"e12092f8"},{"url":"serpents-CUe5QSHC.js","revision":"5e62deed"},{"url":"services-dt_HNoQT.js","revision":"6f8ae1b4"},{"url":"shields-CNBgrXE5.js","revision":"cbb02a0d"},{"url":"sindarin-CerLJCxp.js","revision":"9839abd6"},{"url":"siouan-cLBytvFv.js","revision":"3a82eed9"},{"url":"songhai-BMXsMwc3.js","revision":"f90c5359"},{"url":"sortable-list-CNrf22m2.js","revision":"eace80eb"},{"url":"sortable-list-z9wS_2BE.css","revision":"597f47cc"},{"url":"stability-Dywdos8A.js","revision":"fb7f327a"},{"url":"stability-overview-Y9CmyBLr.js","revision":"4e956afa"},{"url":"state-B2hBYDzv.js","revision":"566a1269"},{"url":"state-budget-editor-Bt081wS4.js","revision":"b6888d6b"},{"url":"states-editor-De8s80xZ.js","revision":"95e6f5eb"},{"url":"style-ChoXk_wG.js","revision":"9363316e"},{"url":"style-preset-DPsuGk1B.js","revision":"de6bd746"},{"url":"style-presets-BC3AgW-d.js","revision":"868f863a"},{"url":"style-reference-B_2dEHHM.js","revision":"4d9e16f8"},{"url":"style-writer-BdR0bwVD.js","revision":"df121121"},{"url":"styles-BC8JId1N.js","revision":"a2fee449"},{"url":"styles/ancient.json","revision":"d7665409"},{"url":"styles/atlas.json","revision":"96de5274"},{"url":"styles/cinderwood.json","revision":"93dc4b67"},{"url":"styles/clean.json","revision":"ad65ab22"},{"url":"styles/cyberpunk.json","revision":"95917ea3"},{"url":"styles/darkSeas.json","revision":"bc50288a"},{"url":"styles/frostbite.json","revision":"18bc213e"},{"url":"styles/gloom.json","revision":"373b3ad4"},{"url":"styles/ink.json","revision":"5549e625"},{"url":"styles/light.json","revision":"9ba5cb9f"},{"url":"styles/monochrome.json","revision":"724d3ede"},{"url":"styles/night.json","revision":"e9310c6b"},{"url":"styles/pale.json","revision":"fa2fc1b8"},{"url":"styles/watercolor.json","revision":"b68f22fb"},{"url":"submap-tool-Z8J8Kn-W.js","revision":"bc668c87"},{"url":"sv-eG-44alu.js","revision":"f41d0bdb"},{"url":"swahili-CMkjf-iY.js","revision":"19267117"},{"url":"tagalog-BQYEhpnz.js","revision":"10f68ef8"},{"url":"temperature-generator-2n5AXFkl.js","revision":"f3d3f881"},{"url":"temperature-graph-JgAtkq6x.js","revision":"cb524819"},{"url":"textures-eMFDtPOl.js","revision":"be7521da"},{"url":"th-CXSIXvbL.js","revision":"c9e9a002"},{"url":"thai-Dc-MInHt.js","revision":"3d2c92b6"},{"url":"tibetan-Y7wmsvJA.js","revision":"e3b316e5"},{"url":"tinctures-CEJsRLZ2.js","revision":"7687674d"},{"url":"tooltips-DvZ2wGQx.js","revision":"a0c69bf8"},{"url":"tr-DRC-wB66.js","revision":"7611c652"},{"url":"trade-animation-editor-D6xXWwlr.js","revision":"06744f0c"},{"url":"trade-details-cdumTJJ5.js","revision":"458b88ba"},{"url":"transform-tool-CUuBYDJv.js","revision":"88be125f"},{"url":"transport-editor-C7zZ6-g8.js","revision":"abc1ac4e"},{"url":"turkic-Dt2A9waJ.js","revision":"980fb6ac"},{"url":"turkish-BTPbpNHY.js","revision":"e974aaca"},{"url":"ui-tour-BItUg-BN.js","revision":"3a5e1bbb"},{"url":"ui-tour-_JJVhMU7.css","revision":"9b47907a"},{"url":"uk-BrIS26ft.js","revision":"b8ada6b5"},{"url":"units-CBPffymp.js","revision":"efdfe208"},{"url":"units-editor-B0Ye2bQW.js","revision":"8861e9c3"},{"url":"valyrian-D9M0lmSE.js","revision":"85652a95"},{"url":"vi-BsJA_mdD.js","revision":"cb4ea0e4"},{"url":"vietnamese-AS0L6Pup.js","revision":"28dbd7c2"},{"url":"view-3d-C7MACXFJ.js","revision":"3c2e5f2f"},{"url":"view-3d-renderer-gZBUcJnP.js","revision":"43dfb114"},{"url":"viewport-CfsP9UXS.js","revision":"7f81ff51"},{"url":"welsh-pd-h2EuP.js","revision":"20987e72"},{"url":"world-BXYq_GNp.js","revision":"abd894b1"},{"url":"world-configurator-DnzJUAJ0.js","revision":"528e6436"},{"url":"wrap-tool-BNzntsVB.js","revision":"75ebc4ab"},{"url":"zh-DDQIRi7D.js","revision":"95cd11d0"},{"url":"zh-TW-Uv3GZMER.js","revision":"ec130efb"},{"url":"zones-editor-fy1Iy2Tj.js","revision":"96c28ad0"},{"url":"zoom-CRr-lTZH.js","revision":"f46a386b"},{"url":"zulu-B88gNMnP.js","revision":"3fcc2824"}] || []);
const assets = new CacheFirst({
  cacheName: precache.strategy.cacheName,
  plugins: [...precache.strategy.plugins, new CacheableResponsePlugin({statuses: [200]})]
});
const runtimeAssets = new CacheFirst({
  cacheName: "fmg-assets",
  plugins: [...assets.plugins, new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY})]
});
const indexURL = new URL("index.html", self.location.href).href;
const offlineCacheName = `fmg-offline-${self.registration.scope}`;
let offlineDownload;

registerRoute(
  ({request}) => request.mode === "navigate",
  new NetworkFirst({
    networkTimeoutSeconds: 15,
    cacheName: "fmg-html",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      {cachedResponseWillBeUsed: async ({cachedResponse}) => (await offlinePage()) || cachedResponse}
    ]
  })
);

cleanupOutdatedCaches();
const assetRoute = new PrecacheRoute(precache, {ignoreURLParametersMatching: [/.*/]});
registerRoute(assetRoute.match, async options => {
  const stamp = options.url.searchParams.get("v");
  if (/^[a-f0-9]{8}$/.test(stamp)) {
    // Keep content-hash stamps from stamp-assets.js tied to their original revision.
    const key = new URL(options.params.cacheKey);
    key.searchParams.set("__WB_REVISION__", stamp);
    options.params.cacheKey = key.href;
  }
  return (await caches.match(options.params.cacheKey, {cacheName: assets.cacheName})) || runtimeAssets.handle(options);
});

self.addEventListener("message", event => {
  if (event.data?.type !== "CACHE_OFFLINE") return;
  offlineDownload ||= cacheOffline(event).finally(() => { offlineDownload = undefined; });
  event.waitUntil(offlineDownload.then(
    () => event.ports[0]?.postMessage({type: "CACHE_OFFLINE", ok: true}),
    error => {
      console.warn("Offline caching failed: ", error);
      event.ports[0]?.postMessage({type: "CACHE_OFFLINE", ok: false});
    }
  ));
});

async function cacheOffline(event) {
  const offlineCache = await caches.open(offlineCacheName);
  const previous = await offlinePage();
  if (previous) await offlineCache.put(indexURL, previous);

  // Commit the offline page and remove old assets only after the whole download succeeds.
  const urls = precache.getCachedURLs().filter(url => url !== indexURL);
  urls.push(indexURL);
  for (const url of urls) {
    const request = new Request(url, {cache: "reload", credentials: "same-origin"});
    const [response] = await Promise.all(assets.handleAll({event, request}));
    if (response.status !== 200) throw new Error(`Cannot cache ${url}: ${response.status}`);
  }
  await offlineCache.put(indexURL, await precache.matchPrecache(indexURL));
  await precache.activate(event);
}

async function offlinePage() {
  const offlineCache = await caches.open(offlineCacheName);
  const cache = await caches.open(assets.cacheName);
  return (await offlineCache.match(indexURL)) || cache.match(indexURL, {ignoreSearch: true});
}

setCatchHandler(async ({request}) => {
  if (request.mode === "navigate") return (await offlinePage()) || Response.error();
  const cache = await caches.open(assets.cacheName);
  return (await cache.match(request, {ignoreSearch: true})) || Response.error();
});

const retainedAssets = {
  cachedResponseWillBeUsed: async ({request, cachedResponse}) =>
    cachedResponse || caches.match(request, {cacheName: assets.cacheName, ignoreSearch: true})
};

// Google-hosted scripts (analytics) are left to the browser: with a blocker installed the
// request never gets a response, and a worker strategy would surface that as an uncaught error
registerRoute(
  ({request, url}) =>
    request.destination === "script" &&
    !url.pathname.endsWith("min.js") &&
    !url.hostname.includes("google"),
  new StaleWhileRevalidate({
    cacheName: "fmg-scripts",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "style",
  new CacheFirst({
    cacheName: "fmg-stylesheets",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request, url}) => request.destination === "script" && url.pathname.endsWith("min.js"),
  new CacheFirst({
    cacheName: "fmg-libs",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  new RegExp(".json$"),
  new CacheFirst({
    cacheName: "fmg-json",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "image",
  new CacheFirst({
    cacheName: "fmg-images",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 60 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "font",
  new CacheFirst({
    cacheName: "fmg-fonts",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 60 * DAY}),
      retainedAssets
    ]
  })
);
