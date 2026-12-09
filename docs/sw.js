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
precache.addToCacheList([{"url":"Advanced-options-DxeUOEDW.js","revision":"c690a202"},{"url":"Assistant-EyBgn0Wh.js","revision":"0718772c"},{"url":"Battle-Simulator-i-FHamqd.js","revision":"91b73757"},{"url":"Changelog-CsgDNQIN.js","revision":"fe936f79"},{"url":"Chronicle-BvRaB1Iz.js","revision":"65377401"},{"url":"Coastline-Editor-Bm7KFlWw.js","revision":"974602d0"},{"url":"Culture-sets-oduH_LM7.js","revision":"064f8faa"},{"url":"Culture-types-7rOSwQCu.js","revision":"9e7c81d9"},{"url":"Data-import-BS4L0z5R.js","revision":"42b1cf01"},{"url":"Dependencies-CNvYzxcl.js","revision":"b42a8bc5"},{"url":"Development-BN-b-y2l.js","revision":"ee55bc15"},{"url":"Dropbox-sdk.min-UGaBgXJl.js","revision":"662a9b2a"},{"url":"Economy-CnoDJDYl.js","revision":"19d89eda"},{"url":"Emblems-CwG4W3zg.js","revision":"d09743e1"},{"url":"GIS-data-export-BC98XCp8.js","revision":"a0decc22"},{"url":"Geographical-Features-Overview-CdHvki_h.js","revision":"81fba08e"},{"url":"Goods-spread-functions-CsPG_hhz.js","revision":"264f297b"},{"url":"Heightmap-customization-X4HE1tRU.js","revision":"c28b525c"},{"url":"Heightmap-image-overlay-DrFCjdsw.js","revision":"7d01eb38"},{"url":"Heightmap-template-editor-Dy3ZRcdZ.js","revision":"1fd8642f"},{"url":"Home-BX1PZHZx.js","revision":"b0d00169"},{"url":"Hotkeys-BR6peWmv.js","revision":"38155e9f"},{"url":"Icons-BkM6eRZn.js","revision":"bf9cb478"},{"url":"Install-with-Nix-DyyKMmMl.js","revision":"2a9164a2"},{"url":"Journeys-CYRbQVdj.js","revision":"623b0f17"},{"url":"Knowledge Base-DnfJUcEc.js","revision":"488d55de"},{"url":"Map-embellishments-Ds6n3Van.js","revision":"fa7c2f5e"},{"url":"Markers-PNqdas2L.js","revision":"bbb34abc"},{"url":"Military-Forces-DaSHZxiS.js","revision":"24d067d1"},{"url":"Names-D300BMUI.js","revision":"8369baaa"},{"url":"Ollama-text-generation-DP-WeU7w.js","revision":"b66b6c62"},{"url":"Omnibar-xZanHWOb.js","revision":"66fbe327"},{"url":"Performance-settings-DguNxvMG.js","revision":"5190a498"},{"url":"Policy-CQh8hApH.js","revision":"370f3c8f"},{"url":"Q_A-cMf8M3Gq.js","revision":"3edca12e"},{"url":"Quick-Start-Tutorial-BrewJwqQ.js","revision":"6a4e65e8"},{"url":"Reporting-bugs-and-ideas-CJDEmQvV.js","revision":"205507ae"},{"url":"River-Editor-DOlQCgfO.js","revision":"668a799d"},{"url":"Run-FMG-locally-DCjn9mNi.js","revision":"0677e9d0"},{"url":"Scale-and-distance-asbAKBP5.js","revision":"bd902a4f"},{"url":"URL-parameters-Bbj7Po6E.js","revision":"69bcd904"},{"url":"User-Interface-BBvNuQjL.js","revision":"adde9fe4"},{"url":"Working-offline-BjcPaP9y.js","revision":"0f8eb060"},{"url":"Wrap-Tool-CvixOv1C.js","revision":"db37eaea"},{"url":"_Footer-CoCNk46l.js","revision":"6bcf9a6f"},{"url":"added-labels-DIWtN_hL.js","revision":"047b390f"},{"url":"af-B0mdRbfU.js","revision":"ebd8e9fb"},{"url":"ai-generator-BIrs-ISH.js","revision":"716968fb"},{"url":"amazigh-c2ePpwi2.js","revision":"b91f4956"},{"url":"annex-mode-DVBaC2QD.js","revision":"a58fa89b"},{"url":"app-B8v9Fyp6.css","revision":"17ca3696"},{"url":"app-C2KVDpLa.js","revision":"782f4718"},{"url":"app-offer-B0czuLJu.js","revision":"cc80c528"},{"url":"arabic-_qk2vfJW.js","revision":"5559882f"},{"url":"arachnid-CH_Qq1Ln.js","revision":"f75501b9"},{"url":"armenian-DAihfwDo.js","revision":"3ce336c1"},{"url":"assistant-BdZEZeK7.js","revision":"806fe7a6"},{"url":"auralis.html","revision":"d161d13e"},{"url":"auto-update-Cqz4soUs.js","revision":"df789ac5"},{"url":"axis-ChvWZg1j.js","revision":"6100f9ad"},{"url":"basque-BL33kQf_.js","revision":"665b12c5"},{"url":"battle-screen-DXEIVbtc.js","revision":"1a31e363"},{"url":"battle-site-BckaCfSV.js","revision":"b12edd13"},{"url":"be-WwqaJlNy.js","revision":"f5dcf430"},{"url":"bg-x48OQC7t.js","revision":"abd8830f"},{"url":"biomes-editor-BBUZmnTS.js","revision":"c3e5aafc"},{"url":"biomes-generator-DzVfSc6m.js","revision":"b567d00a"},{"url":"bn-DthxJa1Z.js","revision":"4529f4c1"},{"url":"browser-saves-BTPJiafo.js","revision":"01890381"},{"url":"brush-circle-BPEE9tB4.js","revision":"1e56cba8"},{"url":"brush-utils-B5xtY9tr.js","revision":"da893237"},{"url":"burg-creator-CwphOsZT.js","revision":"fa846b9b"},{"url":"burg-economy-overview-B61VZShd.js","revision":"51a8134a"},{"url":"burg-editor-BJQm0lFU.js","revision":"5cd0ac82"},{"url":"burg-group-editor-C9M_6Kj5.js","revision":"56455276"},{"url":"burgs-overview-zuj_HqxG.js","revision":"06261bb6"},{"url":"cantonese-Bq1aM6JU.js","revision":"920bb49b"},{"url":"canvas-BJoLPAPO.js","revision":"e560c295"},{"url":"castillian-BwhjOxFc.js","revision":"f2551a83"},{"url":"celestial-t8rfiTuy.js","revision":"86222fa7"},{"url":"cell-info-xwTnrNa3.js","revision":"01ac8720"},{"url":"charges-XaoNl-VI.js","revision":"70b970c3"},{"url":"charts-overview-CTDnr_7Q.js","revision":"5089f054"},{"url":"chinese-DocAyhvZ.js","revision":"f4c2fc20"},{"url":"chronicle-BmpFIsyL.js","revision":"b86ea154"},{"url":"chronicle-record-editor-DLj0KMMM.js","revision":"e4658747"},{"url":"cloud-DRIq-K1P.js","revision":"aafe8d5d"},{"url":"coastline-editor-kStAc2Lf.js","revision":"f0ffe5ad"},{"url":"color-picker-DerMVyIv.js","revision":"1c4dd5d8"},{"url":"color-utils-FfZ2RT_a.js","revision":"c2bd3e1a"},{"url":"compare-prices-YQ_oNrXr.js","revision":"cfbc554c"},{"url":"configuration-B0gI0wBd.js","revision":"b6d39c04"},{"url":"connection-GMQICIBh.js","revision":"81803199"},{"url":"constant-CUk6ox2a.js","revision":"1abf13b6"},{"url":"context-menu-pItnl6XC.js","revision":"13dc2cf7"},{"url":"control-points-Cbap4egi.js","revision":"953410d8"},{"url":"controllers-CQ0V5RVM.js","revision":"283c6a85"},{"url":"controls-C4YzfeTt.js","revision":"75687fb9"},{"url":"cs-htmWZ3kH.js","revision":"e6a00e03"},{"url":"csv-iLcoFdEH.js","revision":"e4c853be"},{"url":"csv-upload-DWrHFa2L.js","revision":"de2c7635"},{"url":"cultures-editor-BooZj_TP.js","revision":"38782a30"},{"url":"da-BFIexOcx.js","revision":"21c8bfbd"},{"url":"dark-elven-C8CIGdUc.js","revision":"f2a097c7"},{"url":"data-model-BpENbEbv.js","revision":"1458dc29"},{"url":"de-B4V68dJa.js","revision":"696a8950"},{"url":"development-editor-9nUYuXR1.js","revision":"f8062b05"},{"url":"development-overlay-CEHovcdA.js","revision":"32b2c044"},{"url":"development-view-BBKKg4Bm.js","revision":"0dec2e61"},{"url":"dialog-Des0nDYl.js","revision":"d97d6071"},{"url":"diplomacy-editor-Toe3_hWR.js","revision":"5b848410"},{"url":"diplomacy-overview-FOo7oqTw.js","revision":"8ed77458"},{"url":"diplomacy-rMarWc80.js","revision":"2c1d688a"},{"url":"divisions-yddbEqou.js","revision":"c211cf51"},{"url":"dothraki-DXp_MqGh.js","revision":"68158dd5"},{"url":"dovahzul-ZZRJF9Jb.js","revision":"d450175a"},{"url":"drag-DBsoJCzI.js","revision":"3699a3c8"},{"url":"draw-heightmap-BotC1EoS.js","revision":"638c8ff2"},{"url":"drawability-CA_TodKR.js","revision":"94723de2"},{"url":"dropbox.html","revision":"f77bfd7c"},{"url":"dutch-CT0ZZ0qs.js","revision":"36653e6b"},{"url":"dwarven-BT3kr8Tc.js","revision":"695ed1a0"},{"url":"economy-overview-DrrWziCD.js","revision":"a151c98f"},{"url":"economy-view-LqOzQIyP.js","revision":"0f3938b5"},{"url":"effects-DU0q2X49.js","revision":"23dc6675"},{"url":"egyptian-DmQGSTN6.js","revision":"ffaa3229"},{"url":"el-D-qfpFen.js","revision":"3c2c15a4"},{"url":"elevation-profile-Dnk5sPHu.js","revision":"382d07b1"},{"url":"emblem-image-B_7mlBBd.js","revision":"3a375c62"},{"url":"emblems-editor-DV1uL5VK.js","revision":"65e1a42d"},{"url":"english-am4XVhGu.js","revision":"dab1b4fd"},{"url":"environment-BDBII_BV.js","revision":"b689f5f0"},{"url":"eras-editor-rBqBNRgV.js","revision":"d1cdb5f6"},{"url":"es-BjLVLrRh.js","revision":"d8b4a958"},{"url":"ethiopic-BOKJr-7v.js","revision":"2649aec7"},{"url":"export-ComyqwjA.js","revision":"3fa2e7e1"},{"url":"export-json-BRI9K8SK.js","revision":"d6d5ad1d"},{"url":"features-overview-C4PlKaiz.js","revision":"d07038a2"},{"url":"file-name-B95gRTjS.js","revision":"b656d430"},{"url":"finnic-DEqUWNyf.js","revision":"8a759fe2"},{"url":"fonts-Dq7qWITZ.js","revision":"bbb4bdb3"},{"url":"fr-DCT4As_l.js","revision":"65d28cb5"},{"url":"french-uYnEWd5J.js","revision":"df9d538b"},{"url":"gaelic-xbI4A4HB.js","revision":"411717b2"},{"url":"gaulish-CVAUI7B9.js","revision":"d311797c"},{"url":"georgian-nqDdSGPc.js","revision":"653396a5"},{"url":"german-DqXUUn2s.js","revision":"30651d9b"},{"url":"giant-DqZg2H_y.js","revision":"270403fe"},{"url":"gifenc-DhA5Jr1n.js","revision":"63236564"},{"url":"gnome-ChitPYo2.js","revision":"3b9fde00"},{"url":"goblin-Or2MnIUt.js","revision":"13b400a2"},{"url":"good-editor-eZV8iRBg.js","revision":"37e3bb9a"},{"url":"goods-distribution-editor-CWT45bGW.js","revision":"74dec857"},{"url":"goods-editor-CjRCFKDl.js","revision":"47ee0b53"},{"url":"gothic-xWttlWi0.js","revision":"95a2c0d6"},{"url":"graph-override-IOhDXPHh.js","revision":"61437bbe"},{"url":"greek-9WjB2XFM.js","revision":"e336521f"},{"url":"halfling-C3kHGh9U.js","revision":"2d137b42"},{"url":"hawaiian-C6BMCrKP.js","revision":"47c43ebe"},{"url":"header-BbMfhoGr.jpg","revision":"d1d09829"},{"url":"heightmap-editor-BADf--4W.js","revision":"bdeafc3d"},{"url":"heightmap-generator-CDDJd1TI.js","revision":"7dae091c"},{"url":"heightmap-selection-Czqum8-7.js","revision":"6450757f"},{"url":"heightmaps/africa-centric.png","revision":"5983b84f"},{"url":"heightmaps/arabia.png","revision":"60e4b200"},{"url":"heightmaps/atlantics.png","revision":"297ee191"},{"url":"heightmaps/britain.png","revision":"184d3e92"},{"url":"heightmaps/caribbean.png","revision":"e3a7f190"},{"url":"heightmaps/east-asia.png","revision":"7a7cc7e1"},{"url":"heightmaps/eurasia.png","revision":"b39d203b"},{"url":"heightmaps/europe-accented.png","revision":"e83ef22a"},{"url":"heightmaps/europe-and-central-asia.png","revision":"a78319b6"},{"url":"heightmaps/europe-central.png","revision":"28f7f5f5"},{"url":"heightmaps/europe-north.png","revision":"5c75687a"},{"url":"heightmaps/europe.png","revision":"7f7debbe"},{"url":"heightmaps/greenland.png","revision":"403c79ec"},{"url":"heightmaps/hellenica.png","revision":"a26c47fe"},{"url":"heightmaps/iceland.png","revision":"9e6b3932"},{"url":"heightmaps/import-rules.txt","revision":"717d7d5b"},{"url":"heightmaps/indian-ocean.png","revision":"0fde55cb"},{"url":"heightmaps/mediterranean-sea.png","revision":"da56ae5f"},{"url":"heightmaps/middle-east.png","revision":"f7764042"},{"url":"heightmaps/north-america.png","revision":"a34787a2"},{"url":"heightmaps/us-centric.png","revision":"8f491da6"},{"url":"heightmaps/us-mainland.png","revision":"4d5b9521"},{"url":"heightmaps/world-from-pacific.png","revision":"64a9b798"},{"url":"heightmaps/world.png","revision":"71e82ef4"},{"url":"hi-i-duXzFf.js","revision":"40fe2d1e"},{"url":"hierarchy-tree-CBpS5tKJ.js","revision":"6bd2ab2a"},{"url":"highlight-rAp43gfK.js","revision":"da732899"},{"url":"highlighting-DNNheGiW.js","revision":"f35da456"},{"url":"hindustani-DLk4vBWU.js","revision":"71945cb9"},{"url":"hu-DibUPmq5.js","revision":"aa93f1e6"},{"url":"human-generic-BsLZEjTk.js","revision":"46e3e810"},{"url":"hungarian-BbhjvegS.js","revision":"588cffdf"},{"url":"ice-editor-CFc1m7LC.js","revision":"e24c5925"},{"url":"ice-generator-CHtrhR2o.js","revision":"13750203"},{"url":"icon-picker-DEGJDyqL.js","revision":"76a48cd6"},{"url":"icons-archive-rS1wtT2a.js","revision":"aaac6c2f"},{"url":"icons-burgs-atlas-DLO2mD1F.js","revision":"a20352a1"},{"url":"icons-burgs-illustrated-Bn2vbxRI.js","revision":"e86821fd"},{"url":"icons-burgs-watabou-BOBteazN.js","revision":"507026df"},{"url":"icons-charges-agriculture-BkSBg_f6.js","revision":"19f0d99f"},{"url":"icons-charges-architecture-B6c1gnbZ.js","revision":"0777f472"},{"url":"icons-charges-arms-MHy39wx7.js","revision":"f08258d1"},{"url":"icons-charges-beastHeads-nljepei1.js","revision":"0ea79c2c"},{"url":"icons-charges-beasts-BJIBbmh6.js","revision":"dd66b3a1"},{"url":"icons-charges-birds-BR1O6XNf.js","revision":"2d1a4c38"},{"url":"icons-charges-bodyparts-Bek01AVe.js","revision":"904e8f73"},{"url":"icons-charges-bugs-wwzDs9Zt.js","revision":"10044536"},{"url":"icons-charges-conventional-B1h0IKUV.js","revision":"4f7f02bd"},{"url":"icons-charges-crosses-DvoLrs4k.js","revision":"74995521"},{"url":"icons-charges-fantastic-CPjyu_wB.js","revision":"977b3991"},{"url":"icons-charges-fishes-i_9RlJZd.js","revision":"93f208a7"},{"url":"icons-charges-miscellaneous-aiWaz9Fc.js","revision":"0f6c6f47"},{"url":"icons-charges-molluscs-C1P6pZ7O.js","revision":"eb03a9e9"},{"url":"icons-charges-ornaments-BIVHdTrq.js","revision":"a0b6e89f"},{"url":"icons-charges-people-CCNS8tEr.js","revision":"2a6917cf"},{"url":"icons-charges-plants-COpZoa6_.js","revision":"69a07de3"},{"url":"icons-charges-reptiles-BuoBB69G.js","revision":"dbb20fff"},{"url":"icons-charges-seafaring-BeYFjgok.js","revision":"ee8f3c0f"},{"url":"icons-charges-tools-D6ZR0Kb1.js","revision":"5e3b0920"},{"url":"icons-goods-BaT7RnvY.js","revision":"8859bbc5"},{"url":"icons-ports-C3vqFXcU.js","revision":"5e981a40"},{"url":"icons-relief-colored-Buf_LRYD.js","revision":"26502bc4"},{"url":"icons-relief-gray-DOBSOXRD.js","revision":"bb498b0d"},{"url":"icons-relief-illustrated-Cgy8warU.js","revision":"87f49af5"},{"url":"icons-relief-simple-Z6-zpwYe.js","revision":"fc9df39d"},{"url":"icons-relief-stickers-DJ9Ev8_D.js","revision":"97c104c2"},{"url":"id-DJzasgNv.js","revision":"02c0a807"},{"url":"images/Discord.png","revision":"c286fac8"},{"url":"images/Facebook.png","revision":"d8f6fd63"},{"url":"images/Pinterest.png","revision":"8180482a"},{"url":"images/Reddit.png","revision":"1d9fb4c9"},{"url":"images/Twitter.png","revision":"3d4be405"},{"url":"images/icons/favicon-16x16.png","revision":"ef1dc52c"},{"url":"images/icons/favicon-32x32.png","revision":"85b2ed24"},{"url":"images/icons/icon_x512.png","revision":"96db41ec"},{"url":"images/icons/maskable_icon_x128.png","revision":"43deca06"},{"url":"images/icons/maskable_icon_x192.png","revision":"8df7457d"},{"url":"images/icons/maskable_icon_x384.png","revision":"29269c99"},{"url":"images/icons/maskable_icon_x512.png","revision":"a4549048"},{"url":"images/kiwiroo.png","revision":"61f54115"},{"url":"images/markers/ship.svg","revision":"2ab0488f"},{"url":"images/markers/wagon.svg","revision":"b886e64e"},{"url":"images/pattern1.png","revision":"5bed361c"},{"url":"images/pattern2.png","revision":"f0940ccd"},{"url":"images/pattern3.png","revision":"e17a59c5"},{"url":"images/pattern4.png","revision":"4c29905f"},{"url":"images/pattern5.png","revision":"27767e4b"},{"url":"images/pattern6.png","revision":"54e9be30"},{"url":"images/preview.png","revision":"d30e01fe"},{"url":"images/style-presets/ancient.avif","revision":"1f8ce67c"},{"url":"images/style-presets/atlas.avif","revision":"8c4871c4"},{"url":"images/style-presets/cinderwood.avif","revision":"c24dd37c"},{"url":"images/style-presets/clean.avif","revision":"c4cccc45"},{"url":"images/style-presets/cyberpunk.avif","revision":"48b0c56e"},{"url":"images/style-presets/darkSeas.avif","revision":"44b7954c"},{"url":"images/style-presets/default.avif","revision":"347a7e43"},{"url":"images/style-presets/frostbite.avif","revision":"bbbbaeef"},{"url":"images/style-presets/gloom.avif","revision":"0ab45eb3"},{"url":"images/style-presets/ink.avif","revision":"b622b205"},{"url":"images/style-presets/light.avif","revision":"7196d45a"},{"url":"images/style-presets/monochrome.avif","revision":"39b3cdd1"},{"url":"images/style-presets/night.avif","revision":"8d13e517"},{"url":"images/style-presets/pale.avif","revision":"6827632a"},{"url":"images/style-presets/watercolor.avif","revision":"e0c90db2"},{"url":"images/textures/antique-big.jpg","revision":"e018ce4b"},{"url":"images/textures/antique-small.jpg","revision":"18ebde80"},{"url":"images/textures/folded-paper-big.jpg","revision":"eb156d1b"},{"url":"images/textures/folded-paper-small.jpg","revision":"d4588330"},{"url":"images/textures/gray-paper.jpg","revision":"79d3e355"},{"url":"images/textures/iran-small.jpg","revision":"7a2c9c37"},{"url":"images/textures/marble-big.jpg","revision":"264f0ff8"},{"url":"images/textures/marble-blue-big.jpg","revision":"85017608"},{"url":"images/textures/marble-blue-small.jpg","revision":"7aa3717b"},{"url":"images/textures/marble-small.jpg","revision":"062aabd9"},{"url":"images/textures/mars-big.jpg","revision":"e835a07b"},{"url":"images/textures/mars-small.jpg","revision":"6cefbda7"},{"url":"images/textures/mauritania-small.jpg","revision":"8886930b"},{"url":"images/textures/mercury-big.jpg","revision":"1603b5c7"},{"url":"images/textures/mercury-small.jpg","revision":"334fbff6"},{"url":"images/textures/ocean.jpg","revision":"4fc82bfc"},{"url":"images/textures/pergamena-small.jpg","revision":"eeb50ab4"},{"url":"images/textures/plaster.jpg","revision":"0094ce95"},{"url":"images/textures/soiled-paper-vertical.png","revision":"0b33f76d"},{"url":"images/textures/soiled-paper.jpg","revision":"af3e72ba"},{"url":"images/textures/spain-small.jpg","revision":"c7fdf23d"},{"url":"images/textures/timbercut-big.jpg","revision":"1f009d0e"},{"url":"images/textures/timbercut-small.jpg","revision":"93c12f56"},{"url":"images/waves.png","revision":"d6665b72"},{"url":"images/whitecaps.png","revision":"02c85e61"},{"url":"index-DzK-m6QN.css","revision":"0c18e1d8"},{"url":"index-sqpzz8qz.js","revision":"4d35f647"},{"url":"index.html","revision":"6cfab881"},{"url":"infernal-CpzGnCWh.js","revision":"c950c5d2"},{"url":"inuit-DtIBOKHY.js","revision":"c3e75f2a"},{"url":"iranian-Bftupqx9.js","revision":"134a33a8"},{"url":"iroquoian-CRb5Guy3.js","revision":"684ad703"},{"url":"it-aKJvDKgD.js","revision":"621cf651"},{"url":"italian-DEAMQ2JN.js","revision":"7ca30f08"},{"url":"ja-CMdyT5qm.js","revision":"71a40819"},{"url":"japanese-VHLA14JE.js","revision":"a7db3588"},{"url":"journey-editor-BCT2Dm2p.js","revision":"f18306dd"},{"url":"journey-travel-CpOW2zR2.js","revision":"bdc0534a"},{"url":"journeys-generator-uVEH0vN5.js","revision":"013b4d7b"},{"url":"journeys-overview-C-G_m_jG.js","revision":"6afe3617"},{"url":"jszip.min-DHI56sS5.js","revision":"550a01ac"},{"url":"karnataka-B98TjwrK.js","revision":"274962f5"},{"url":"khmer-B8PQvpAA.js","revision":"146d5303"},{"url":"ko-DO8k8SpD.js","revision":"fc063083"},{"url":"korean-D8bg2oPh.js","revision":"d43b6860"},{"url":"label-creator-DlwQZVgP.js","revision":"420c0bc6"},{"url":"labels-editor-XCLTqrlj.js","revision":"5a733142"},{"url":"labels-group-editor-BTpdcn4c.js","revision":"8ea82df6"},{"url":"labels-overview-DUAn5q_u.js","revision":"9906bc2e"},{"url":"lakes-editor-x9f8ttC1.js","revision":"cabe8574"},{"url":"layers-order-waxnkM9G.js","revision":"3c6ef61c"},{"url":"layers-sRKsZDAl.js","revision":"e0908829"},{"url":"levantine-Eg_kP9p9.js","revision":"e7e8c283"},{"url":"limitation-picker-BY4hL30Q.js","revision":"61d2f620"},{"url":"line-weights-DMXPYRDE.js","revision":"3eb2ea6e"},{"url":"linear-asdZ4baB.js","revision":"a7fb841b"},{"url":"lithuanian-UkEOwt_y.js","revision":"2bc17b60"},{"url":"load-CgS8Ei3S.js","revision":"4ee3975f"},{"url":"local-db-TeeI9UQv.js","revision":"63228df1"},{"url":"logger-mqc6L8RD.js","revision":"5e13678c"},{"url":"lore-editor-aCrvEG8D.js","revision":"04cf49c6"},{"url":"malay-Bes2ueEU.js","revision":"f54b9b27"},{"url":"manifest.webmanifest","revision":"217eb4dc"},{"url":"maori-Cr3MFa_F.js","revision":"ba0b56fa"},{"url":"map-brush-xzV98dBo.js","revision":"06044762"},{"url":"map-history-BLV9Sl4H.js","revision":"34b1cfc7"},{"url":"map-placement-DBJ1KrGp.js","revision":"825af524"},{"url":"map-restoration-Cq6Hei-J.js","revision":"d472976a"},{"url":"markdown-CKLBkj6p.js","revision":"d0c2a7d9"},{"url":"marker-creator-7zLxSMA1.js","revision":"730f367f"},{"url":"markers-editor-C5rVpAPr.js","revision":"b6c641f1"},{"url":"markers-in-radius-CVPiu7xo.js","revision":"bd772e3d"},{"url":"markers-overview-D5G2BQxY.js","revision":"c0afff6f"},{"url":"markers-settings-qTmp0vZW.js","revision":"8f23e6a2"},{"url":"market-deals-overview-BotAj6iC.js","revision":"6a19f4bb"},{"url":"market-overview-D4eSrNp-.js","revision":"c2635759"},{"url":"markets-overview-BGizDb2H.js","revision":"3f0d8f56"},{"url":"maya-DFS4x615.js","revision":"87f144f6"},{"url":"measurers-editor-1NAhCZha.js","revision":"c2d347ce"},{"url":"measurers-generator-DazKvylb.js","revision":"b5a6a570"},{"url":"mesopotamian-BtU0q4MZ.js","revision":"4d14ac1a"},{"url":"military-generator-qz6mb_gx.js","revision":"9aaa32ae"},{"url":"military-overview-ByOMwS5t.js","revision":"c30bdc63"},{"url":"minimap-Cn4mR25F.js","revision":"df727aef"},{"url":"mongolian-Db_uD1Pd.js","revision":"a196b9fc"},{"url":"nahuatl-NRIhwGpE.js","revision":"1c72bc22"},{"url":"name-concepts-B6wqJbI6.js","revision":"daa44d67"},{"url":"name-editor-6pws7eEn.js","revision":"4bf703be"},{"url":"name-patterns-DkQyZUMm.js","revision":"ded1f557"},{"url":"named-places-B6OyeXb0.js","revision":"7a244d92"},{"url":"namesbase-editor-Cl3lhn1g.js","revision":"eaa95850"},{"url":"namesbase-file-BlunK7gY.js","revision":"a246a97a"},{"url":"namesbases-overview-Cjb8hMN9.js","revision":"03d70229"},{"url":"navajo-DvMswPZa.js","revision":"58a0b5cf"},{"url":"nigerian-Cxf9C-7C.js","revision":"287a9c60"},{"url":"nl-BOzhAioS.js","revision":"6fb1bfb6"},{"url":"node-utils-DZOQ1SIg.js","revision":"d7182fd7"},{"url":"nordic-DMryaDVM.js","revision":"1caae068"},{"url":"notes-editor-DVB7LGv8.css","revision":"f77202e3"},{"url":"notes-editor-by4UHvnT.js","revision":"e6aa4323"},{"url":"notes-qecAh4kf.js","revision":"4dae3589"},{"url":"notices-Blq-q9v2.js","revision":"a1f97082"},{"url":"ojibwe-DX5MwWxl.js","revision":"4dc85898"},{"url":"omnibar-D6ahRN5-.js","revision":"1713f1b1"},{"url":"options-model-0fy3u1vQ.js","revision":"4e5614b6"},{"url":"orc-B0wHelOd.js","revision":"3d865146"},{"url":"ordinaries-DXI0TOB4.js","revision":"79525c24"},{"url":"pack-CyBKcrr4.js","revision":"f082fa13"},{"url":"pack-generator-DosOkcvq.js","revision":"5feadea9"},{"url":"packed-graph-CEB7xWqO.js","revision":"6e85a573"},{"url":"paint-editor-D3xjE9rP.js","revision":"e087fe11"},{"url":"phoenician-DFN-7zyl.js","revision":"a23e3dce"},{"url":"pictures-BBnBshK9.js","revision":"e704c710"},{"url":"pl-bjduMq52.js","revision":"ce1afefc"},{"url":"platform-d5akePXV.js","revision":"10ddbb0f"},{"url":"polish-BjFGMoBO.js","revision":"a19b064c"},{"url":"portuguese-CdQaDd0V.js","revision":"e972ca8f"},{"url":"production-chains-DP8Q2Xo4.js","revision":"1797c103"},{"url":"production-generator-DJnrMHRq.js","revision":"0b3d1383"},{"url":"prosperity-C5dYFyZC.js","revision":"064b6d81"},{"url":"provinces-editor-D7-LGJrJ.js","revision":"81f409ce"},{"url":"provinces-regeneration-ssUFJ8Qj.js","revision":"0cee439e"},{"url":"pt-BR-DqRZDGzT.js","revision":"fea7e42c"},{"url":"pt-V5enaLd6.js","revision":"c75fc8c8"},{"url":"quechua-DU_q_pfM.js","revision":"f8271c51"},{"url":"quenya-Cm50K4zR.js","revision":"db5db41c"},{"url":"regiment-editor-CzEEF96l.js","revision":"b3aec984"},{"url":"regiments-overview-DixK2F6R.js","revision":"de78bb48"},{"url":"registry-CwrTqJ86.js","revision":"f6d60ff3"},{"url":"release-notes-CF1piNfL.js","revision":"0ce9b9c2"},{"url":"relief-editor-D9LtKTqv.js","revision":"cff5c69d"},{"url":"relief-pool-editor-BQvqtplF.js","revision":"ec4fcd65"},{"url":"relief-previews-CV8xmiUO.js","revision":"6cab89af"},{"url":"relief-rules-editor-DFyDYTRB.js","revision":"565111d4"},{"url":"religions-editor-5RZrtYz9.js","revision":"7b942ddd"},{"url":"reveal-CtwUzyK0.js","revision":"821dc988"},{"url":"river-auto-creator-CI7RUrtl.js","revision":"c8d4047a"},{"url":"river-creator-BAQLJmBv.js","revision":"d79f4be8"},{"url":"river-editor-B2lLXsgd.js","revision":"cd4232aa"},{"url":"river-groups-editor-DyVM2qaE.js","revision":"fb4fe8a3"},{"url":"rivers-overview-Dh2z09-x.js","revision":"be3d07f6"},{"url":"ro-CNpKA3m1.js","revision":"25645010"},{"url":"robotic-SFESCask.js","revision":"77ebcdf0"},{"url":"rolldown-runtime-COiEfhsA.js","revision":"174e7e98"},{"url":"roman-Dl3-qdct.js","revision":"b2ef66a3"},{"url":"romanian-CvyQx7M5.js","revision":"dd7e7801"},{"url":"route-creator-DhFPQOK0.js","revision":"28873790"},{"url":"route-editor-DAS_dDBI.js","revision":"4e3ac4d4"},{"url":"route-groups-editor-DkFMpata.js","revision":"239341bf"},{"url":"routes-overview-U8uao6Fz.js","revision":"421d1629"},{"url":"ru-CeNshJR0.js","revision":"3dc4bbee"},{"url":"ruthenian-DVbEpwbm.js","revision":"3c8999f4"},{"url":"sanskrit-D6AhU7Je.js","revision":"720b45d7"},{"url":"schema-form-hB5G6gEW.js","revision":"18e90144"},{"url":"serbian-DG64XugW.js","revision":"e12092f8"},{"url":"serpents-CUe5QSHC.js","revision":"5e62deed"},{"url":"services-DtX8b52_.js","revision":"5da14cfd"},{"url":"shields-QQIBRbRT.js","revision":"20fc9de2"},{"url":"sindarin-CerLJCxp.js","revision":"9839abd6"},{"url":"siouan-cLBytvFv.js","revision":"3a82eed9"},{"url":"songhai-BMXsMwc3.js","revision":"f90c5359"},{"url":"sortable-list-BbXn9rKO.js","revision":"1a9268ac"},{"url":"sortable-list-z9wS_2BE.css","revision":"597f47cc"},{"url":"stability-C3jkz6FR.js","revision":"282ee52d"},{"url":"stability-overview-0OHUJ-Rk.js","revision":"6336e45f"},{"url":"state-B2hBYDzv.js","revision":"566a1269"},{"url":"state-budget-editor-BRcbQXXt.js","revision":"6bde26d0"},{"url":"states-editor-WIVOE0PK.js","revision":"d55cf982"},{"url":"stratify-CGdiYggi.js","revision":"171bdc70"},{"url":"style-BuI__mlr.js","revision":"fa27885d"},{"url":"style-preset-Dgy81yFd.js","revision":"65027126"},{"url":"style-presets-UWQ-3Ezw.js","revision":"9b45e920"},{"url":"style-reference-gc4w0kXI.js","revision":"ce7b5c47"},{"url":"style-writer-BdR0bwVD.js","revision":"df121121"},{"url":"styles-DFQvZv_3.js","revision":"b88f1fc4"},{"url":"styles/ancient.json","revision":"d7665409"},{"url":"styles/atlas.json","revision":"96de5274"},{"url":"styles/cinderwood.json","revision":"93dc4b67"},{"url":"styles/clean.json","revision":"ad65ab22"},{"url":"styles/cyberpunk.json","revision":"95917ea3"},{"url":"styles/darkSeas.json","revision":"bc50288a"},{"url":"styles/frostbite.json","revision":"18bc213e"},{"url":"styles/gloom.json","revision":"373b3ad4"},{"url":"styles/ink.json","revision":"5549e625"},{"url":"styles/light.json","revision":"9ba5cb9f"},{"url":"styles/monochrome.json","revision":"724d3ede"},{"url":"styles/night.json","revision":"e9310c6b"},{"url":"styles/pale.json","revision":"fa2fc1b8"},{"url":"styles/watercolor.json","revision":"b68f22fb"},{"url":"submap-tool-Cx5TG0wd.js","revision":"f991aabd"},{"url":"sv-eG-44alu.js","revision":"f41d0bdb"},{"url":"swahili-CMkjf-iY.js","revision":"19267117"},{"url":"tagalog-BQYEhpnz.js","revision":"10f68ef8"},{"url":"temperature-generator-CtwqUrLJ.js","revision":"088c5c56"},{"url":"temperature-graph-DXOG7Mfn.js","revision":"10df4c88"},{"url":"textures-CZno616m.js","revision":"c3098dc3"},{"url":"th-CXSIXvbL.js","revision":"c9e9a002"},{"url":"thai-Dc-MInHt.js","revision":"3d2c92b6"},{"url":"tibetan-Y7wmsvJA.js","revision":"e3b316e5"},{"url":"tinctures-CsgIeV6I.js","revision":"f7c1cb15"},{"url":"tooltips-C2pkGRsf.js","revision":"cf3c57c9"},{"url":"tr-DRC-wB66.js","revision":"7611c652"},{"url":"trade-animation-editor-k0NzX1UI.js","revision":"3b47dbc8"},{"url":"trade-details-DkAFGl6B.js","revision":"fd2baaa3"},{"url":"transform-tool-CNADjOkC.js","revision":"bba6eff7"},{"url":"transport-editor-B1wNfs54.js","revision":"4db9236c"},{"url":"turkic-Dt2A9waJ.js","revision":"980fb6ac"},{"url":"turkish-BTPbpNHY.js","revision":"e974aaca"},{"url":"ui-tour-CWXCubYt.css","revision":"ff1934a5"},{"url":"ui-tour-Dno2jisK.js","revision":"c35f895a"},{"url":"uk-BrIS26ft.js","revision":"b8ada6b5"},{"url":"units-CQR-o1TB.js","revision":"0a0c5b65"},{"url":"units-editor-D8apzfPU.js","revision":"ef4a622e"},{"url":"valyrian-D9M0lmSE.js","revision":"85652a95"},{"url":"vi-BsJA_mdD.js","revision":"cb4ea0e4"},{"url":"vietnamese-AS0L6Pup.js","revision":"28dbd7c2"},{"url":"view-3d--K6uyacD.js","revision":"721f59a5"},{"url":"view-3d-renderer-D2rwiCM1.js","revision":"a4c484bd"},{"url":"viewport-CfsP9UXS.js","revision":"7f81ff51"},{"url":"welsh-pd-h2EuP.js","revision":"20987e72"},{"url":"world-ZHrMOx0T.js","revision":"23bb2b5b"},{"url":"world-configurator-DU3Ytu1B.js","revision":"bfe7289a"},{"url":"wrap-tool-CRV_s-Bo.js","revision":"7a1aefa3"},{"url":"zh-DDQIRi7D.js","revision":"95cd11d0"},{"url":"zh-TW-Uv3GZMER.js","revision":"ec130efb"},{"url":"zones-editor-Cty8k_9h.js","revision":"d66fbbfa"},{"url":"zoom-BouKBGHP.js","revision":"c75913d0"},{"url":"zulu-B88gNMnP.js","revision":"3fcc2824"}] || []);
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
