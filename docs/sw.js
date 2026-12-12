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
precache.addToCacheList([{"url":"Advanced-options-DxeUOEDW.js","revision":"c690a202"},{"url":"Assistant-EyBgn0Wh.js","revision":"0718772c"},{"url":"Battle-Simulator-i-FHamqd.js","revision":"91b73757"},{"url":"Changelog-CsgDNQIN.js","revision":"fe936f79"},{"url":"Chronicle-BvRaB1Iz.js","revision":"65377401"},{"url":"Coastline-Editor-Bm7KFlWw.js","revision":"974602d0"},{"url":"Culture-sets-oduH_LM7.js","revision":"064f8faa"},{"url":"Culture-types-7rOSwQCu.js","revision":"9e7c81d9"},{"url":"Data-import-BS4L0z5R.js","revision":"42b1cf01"},{"url":"Dependencies-CNvYzxcl.js","revision":"b42a8bc5"},{"url":"Development-BN-b-y2l.js","revision":"ee55bc15"},{"url":"Dropbox-sdk.min-UGaBgXJl.js","revision":"662a9b2a"},{"url":"Economy-CnoDJDYl.js","revision":"19d89eda"},{"url":"Emblems-CwG4W3zg.js","revision":"d09743e1"},{"url":"GIS-data-export-BC98XCp8.js","revision":"a0decc22"},{"url":"Geographical-Features-Overview-CdHvki_h.js","revision":"81fba08e"},{"url":"Goods-spread-functions-CsPG_hhz.js","revision":"264f297b"},{"url":"Heightmap-customization-X4HE1tRU.js","revision":"c28b525c"},{"url":"Heightmap-image-overlay-DrFCjdsw.js","revision":"7d01eb38"},{"url":"Heightmap-template-editor-Dy3ZRcdZ.js","revision":"1fd8642f"},{"url":"Home-BX1PZHZx.js","revision":"b0d00169"},{"url":"Hotkeys-BR6peWmv.js","revision":"38155e9f"},{"url":"Icons-BkM6eRZn.js","revision":"bf9cb478"},{"url":"Install-with-Nix-DyyKMmMl.js","revision":"2a9164a2"},{"url":"Journeys-CYRbQVdj.js","revision":"623b0f17"},{"url":"Knowledge Base-DnfJUcEc.js","revision":"488d55de"},{"url":"Map-embellishments-Ds6n3Van.js","revision":"fa7c2f5e"},{"url":"Markers-PNqdas2L.js","revision":"bbb34abc"},{"url":"Military-Forces-DaSHZxiS.js","revision":"24d067d1"},{"url":"Names-D300BMUI.js","revision":"8369baaa"},{"url":"Ollama-text-generation-DP-WeU7w.js","revision":"b66b6c62"},{"url":"Omnibar-xZanHWOb.js","revision":"66fbe327"},{"url":"Performance-settings-DguNxvMG.js","revision":"5190a498"},{"url":"Policy-CQh8hApH.js","revision":"370f3c8f"},{"url":"Q_A-cMf8M3Gq.js","revision":"3edca12e"},{"url":"Quick-Start-Tutorial-BrewJwqQ.js","revision":"6a4e65e8"},{"url":"Reporting-bugs-and-ideas-CJDEmQvV.js","revision":"205507ae"},{"url":"River-Editor-DOlQCgfO.js","revision":"668a799d"},{"url":"Run-FMG-locally-DCjn9mNi.js","revision":"0677e9d0"},{"url":"Scale-and-distance-asbAKBP5.js","revision":"bd902a4f"},{"url":"URL-parameters-Bbj7Po6E.js","revision":"69bcd904"},{"url":"User-Interface-BBvNuQjL.js","revision":"adde9fe4"},{"url":"Working-offline-BjcPaP9y.js","revision":"0f8eb060"},{"url":"Wrap-Tool-CvixOv1C.js","revision":"db37eaea"},{"url":"_Footer-CoCNk46l.js","revision":"6bcf9a6f"},{"url":"added-labels-BglKFe01.js","revision":"95e79d7a"},{"url":"af-B0mdRbfU.js","revision":"ebd8e9fb"},{"url":"ai-generator-C48K0u5G.js","revision":"afefcb6e"},{"url":"amazigh-c2ePpwi2.js","revision":"b91f4956"},{"url":"annex-mode-D42O-Y27.js","revision":"0b4ef08c"},{"url":"app-CrjOgon3.css","revision":"81035c46"},{"url":"app-DiGgBmmp.js","revision":"82538cbc"},{"url":"app-offer-C_bbUQCy.js","revision":"20460000"},{"url":"arabic-_qk2vfJW.js","revision":"5559882f"},{"url":"arachnid-CH_Qq1Ln.js","revision":"f75501b9"},{"url":"armenian-DAihfwDo.js","revision":"3ce336c1"},{"url":"assistant-VlqDDkEN.js","revision":"4a7a1f6e"},{"url":"atlas-library.js","revision":"a938a56d"},{"url":"auralis.html","revision":"03b1fd9f"},{"url":"auto-update-DL4zh-68.js","revision":"40fd81d0"},{"url":"axis-ChvWZg1j.js","revision":"6100f9ad"},{"url":"basque-BL33kQf_.js","revision":"665b12c5"},{"url":"battle-screen-wtAPi_8e.js","revision":"6712b0c9"},{"url":"battle-site-rK1cMwkl.js","revision":"a310b7c1"},{"url":"be-WwqaJlNy.js","revision":"f5dcf430"},{"url":"bg-x48OQC7t.js","revision":"abd8830f"},{"url":"biomes-editor-uJLZe5v5.js","revision":"e625cab1"},{"url":"biomes-generator-Dqb_Vsr-.js","revision":"396d611c"},{"url":"bn-DthxJa1Z.js","revision":"4529f4c1"},{"url":"browser-saves-BTPJiafo.js","revision":"01890381"},{"url":"brush-circle-BmAuBlss.js","revision":"8c099557"},{"url":"brush-utils-B5xtY9tr.js","revision":"da893237"},{"url":"burg-creator-BExjFBfS.js","revision":"3181c898"},{"url":"burg-economy-overview-Dcf5qkJ1.js","revision":"52d78c50"},{"url":"burg-editor-BPzLydxP.js","revision":"2b7723c4"},{"url":"burg-group-editor-CYjVShKo.js","revision":"4180c63b"},{"url":"burgs-overview-BWVaqT03.js","revision":"c47fb9f8"},{"url":"cantonese-Bq1aM6JU.js","revision":"920bb49b"},{"url":"canvas-uFsOG9qJ.js","revision":"ffa430a5"},{"url":"castillian-BwhjOxFc.js","revision":"f2551a83"},{"url":"celestial-t8rfiTuy.js","revision":"86222fa7"},{"url":"cell-info-CaroXR9N.js","revision":"d021e62b"},{"url":"charges-XaoNl-VI.js","revision":"70b970c3"},{"url":"charts-overview-BAUa-FDe.js","revision":"03573160"},{"url":"chinese-DocAyhvZ.js","revision":"f4c2fc20"},{"url":"chronicle-B_ny5XT3.js","revision":"41d5b88e"},{"url":"chronicle-record-editor-CijynKgj.js","revision":"a9e95906"},{"url":"cloud-Tp-RXdN-.js","revision":"6744d1fc"},{"url":"coastline-editor-DUm6XxkZ.js","revision":"bc5e310b"},{"url":"color-picker-DZMEPdrZ.js","revision":"ec3dd4ad"},{"url":"color-utils-FfZ2RT_a.js","revision":"c2bd3e1a"},{"url":"compare-prices-3ZWH5SJ3.js","revision":"7cfb4fe9"},{"url":"configuration-B0gI0wBd.js","revision":"b6d39c04"},{"url":"connection-D9kcYTgX.js","revision":"ee122b1e"},{"url":"constant-CUk6ox2a.js","revision":"1abf13b6"},{"url":"context-menu-DYZ67B5Z.js","revision":"8a260538"},{"url":"control-points-Dp9FrkB6.js","revision":"9de7e1ff"},{"url":"controllers-pqUYRY0K.js","revision":"0d9fff3f"},{"url":"controls-D4BeV2w0.js","revision":"14da3cea"},{"url":"cs-htmWZ3kH.js","revision":"e6a00e03"},{"url":"csv-DA-03OnC.js","revision":"14b69e89"},{"url":"csv-upload-BCjrh0b_.js","revision":"b40a23ba"},{"url":"cultures-editor-BBps5NUD.js","revision":"f103a65a"},{"url":"da-BFIexOcx.js","revision":"21c8bfbd"},{"url":"dark-elven-C8CIGdUc.js","revision":"f2a097c7"},{"url":"data-model-BpENbEbv.js","revision":"1458dc29"},{"url":"de-B4V68dJa.js","revision":"696a8950"},{"url":"development-editor-DV8ra0W9.js","revision":"ae60087b"},{"url":"development-overlay-CAP9XbH3.js","revision":"a0124728"},{"url":"development-view-D4ZMUOWT.js","revision":"3421a22e"},{"url":"dialog-C1o3pQOV.js","revision":"264c9e76"},{"url":"diplomacy-DiAp7VFA.js","revision":"d2bd1b68"},{"url":"diplomacy-editor-C4WzwNfT.js","revision":"bbf643f4"},{"url":"diplomacy-overview-Cipe9Wqb.js","revision":"7c0723df"},{"url":"divisions-yddbEqou.js","revision":"c211cf51"},{"url":"dothraki-DXp_MqGh.js","revision":"68158dd5"},{"url":"dovahzul-ZZRJF9Jb.js","revision":"d450175a"},{"url":"drag-DBsoJCzI.js","revision":"3699a3c8"},{"url":"draw-heightmap-C2r7SX3s.js","revision":"543e39a9"},{"url":"drawability-B4arnRV3.js","revision":"2898d2e3"},{"url":"dropbox.html","revision":"f77bfd7c"},{"url":"dutch-CT0ZZ0qs.js","revision":"36653e6b"},{"url":"dwarven-BT3kr8Tc.js","revision":"695ed1a0"},{"url":"economy-overview-oJOLT7ui.js","revision":"6bd4e6cf"},{"url":"economy-view-BsZSs3O4.js","revision":"6df1393d"},{"url":"effects-C0pNrRqM.js","revision":"d3eedf95"},{"url":"egyptian-DmQGSTN6.js","revision":"ffaa3229"},{"url":"el-D-qfpFen.js","revision":"3c2c15a4"},{"url":"elevation-profile-OEyfjqip.js","revision":"a8711d5d"},{"url":"emblem-image-BP-fGDkX.js","revision":"707ee108"},{"url":"emblems-editor-CFAwhMMS.js","revision":"5d9a0805"},{"url":"english-am4XVhGu.js","revision":"dab1b4fd"},{"url":"environment-BDBII_BV.js","revision":"b689f5f0"},{"url":"eras-editor-3_Lqw7hx.js","revision":"97795eda"},{"url":"es-BjLVLrRh.js","revision":"d8b4a958"},{"url":"ethiopic-BOKJr-7v.js","revision":"2649aec7"},{"url":"export-DYp4oM92.js","revision":"0800237b"},{"url":"export-json-DWiV1xs4.js","revision":"0815edec"},{"url":"features-overview-C9-1E3P3.js","revision":"1183384f"},{"url":"file-name-B95gRTjS.js","revision":"b656d430"},{"url":"finnic-DEqUWNyf.js","revision":"8a759fe2"},{"url":"fonts-DrHpRnZ2.js","revision":"b82c9464"},{"url":"fr-DCT4As_l.js","revision":"65d28cb5"},{"url":"french-uYnEWd5J.js","revision":"df9d538b"},{"url":"gaelic-xbI4A4HB.js","revision":"411717b2"},{"url":"gaulish-CVAUI7B9.js","revision":"d311797c"},{"url":"georgian-nqDdSGPc.js","revision":"653396a5"},{"url":"german-DqXUUn2s.js","revision":"30651d9b"},{"url":"giant-DqZg2H_y.js","revision":"270403fe"},{"url":"gifenc-DhA5Jr1n.js","revision":"63236564"},{"url":"gnome-ChitPYo2.js","revision":"3b9fde00"},{"url":"goblin-Or2MnIUt.js","revision":"13b400a2"},{"url":"good-editor-Bgo1UV58.js","revision":"cf784a49"},{"url":"goods-distribution-editor-DM_WXs18.js","revision":"e1d3213c"},{"url":"goods-editor-DfzRZTld.js","revision":"3952c53d"},{"url":"gothic-xWttlWi0.js","revision":"95a2c0d6"},{"url":"graph-override-CqTOnB8X.js","revision":"24b6acb7"},{"url":"greek-9WjB2XFM.js","revision":"e336521f"},{"url":"halfling-C3kHGh9U.js","revision":"2d137b42"},{"url":"hawaiian-C6BMCrKP.js","revision":"47c43ebe"},{"url":"header-BbMfhoGr.jpg","revision":"d1d09829"},{"url":"heightmap-editor-Brfse8ck.js","revision":"45921b9f"},{"url":"heightmap-generator-TllEnzUv.js","revision":"cff75cf0"},{"url":"heightmap-selection-BMgyNz22.js","revision":"4d84105b"},{"url":"heightmaps/africa-centric.png","revision":"5983b84f"},{"url":"heightmaps/arabia.png","revision":"60e4b200"},{"url":"heightmaps/atlantics.png","revision":"297ee191"},{"url":"heightmaps/britain.png","revision":"184d3e92"},{"url":"heightmaps/caribbean.png","revision":"e3a7f190"},{"url":"heightmaps/east-asia.png","revision":"7a7cc7e1"},{"url":"heightmaps/eurasia.png","revision":"b39d203b"},{"url":"heightmaps/europe-accented.png","revision":"e83ef22a"},{"url":"heightmaps/europe-and-central-asia.png","revision":"a78319b6"},{"url":"heightmaps/europe-central.png","revision":"28f7f5f5"},{"url":"heightmaps/europe-north.png","revision":"5c75687a"},{"url":"heightmaps/europe.png","revision":"7f7debbe"},{"url":"heightmaps/greenland.png","revision":"403c79ec"},{"url":"heightmaps/hellenica.png","revision":"a26c47fe"},{"url":"heightmaps/iceland.png","revision":"9e6b3932"},{"url":"heightmaps/import-rules.txt","revision":"717d7d5b"},{"url":"heightmaps/indian-ocean.png","revision":"0fde55cb"},{"url":"heightmaps/mediterranean-sea.png","revision":"da56ae5f"},{"url":"heightmaps/middle-east.png","revision":"f7764042"},{"url":"heightmaps/north-america.png","revision":"a34787a2"},{"url":"heightmaps/us-centric.png","revision":"8f491da6"},{"url":"heightmaps/us-mainland.png","revision":"4d5b9521"},{"url":"heightmaps/world-from-pacific.png","revision":"64a9b798"},{"url":"heightmaps/world.png","revision":"71e82ef4"},{"url":"hi-i-duXzFf.js","revision":"40fe2d1e"},{"url":"hierarchy-tree-BgzrfMju.js","revision":"b131251d"},{"url":"highlight-CPSkyPPS.js","revision":"7b199e88"},{"url":"highlighting-BEL5oOhA.js","revision":"8988385b"},{"url":"hindustani-DLk4vBWU.js","revision":"71945cb9"},{"url":"hu-DibUPmq5.js","revision":"aa93f1e6"},{"url":"human-generic-BsLZEjTk.js","revision":"46e3e810"},{"url":"hungarian-BbhjvegS.js","revision":"588cffdf"},{"url":"ice-editor-IbAErFQH.js","revision":"478d6217"},{"url":"ice-generator-RMMTuhOq.js","revision":"1e107b86"},{"url":"icon-picker-Bd2_c9tI.js","revision":"3fcabc81"},{"url":"icons-archive-BokpDWJ3.js","revision":"4112318f"},{"url":"icons-burgs-atlas-DLO2mD1F.js","revision":"a20352a1"},{"url":"icons-burgs-illustrated-Bn2vbxRI.js","revision":"e86821fd"},{"url":"icons-burgs-watabou-BOBteazN.js","revision":"507026df"},{"url":"icons-charges-agriculture-BkSBg_f6.js","revision":"19f0d99f"},{"url":"icons-charges-architecture-B6c1gnbZ.js","revision":"0777f472"},{"url":"icons-charges-arms-MHy39wx7.js","revision":"f08258d1"},{"url":"icons-charges-beastHeads-nljepei1.js","revision":"0ea79c2c"},{"url":"icons-charges-beasts-BJIBbmh6.js","revision":"dd66b3a1"},{"url":"icons-charges-birds-BR1O6XNf.js","revision":"2d1a4c38"},{"url":"icons-charges-bodyparts-Bek01AVe.js","revision":"904e8f73"},{"url":"icons-charges-bugs-wwzDs9Zt.js","revision":"10044536"},{"url":"icons-charges-conventional-B1h0IKUV.js","revision":"4f7f02bd"},{"url":"icons-charges-crosses-DvoLrs4k.js","revision":"74995521"},{"url":"icons-charges-fantastic-CPjyu_wB.js","revision":"977b3991"},{"url":"icons-charges-fishes-i_9RlJZd.js","revision":"93f208a7"},{"url":"icons-charges-miscellaneous-aiWaz9Fc.js","revision":"0f6c6f47"},{"url":"icons-charges-molluscs-C1P6pZ7O.js","revision":"eb03a9e9"},{"url":"icons-charges-ornaments-BIVHdTrq.js","revision":"a0b6e89f"},{"url":"icons-charges-people-CCNS8tEr.js","revision":"2a6917cf"},{"url":"icons-charges-plants-COpZoa6_.js","revision":"69a07de3"},{"url":"icons-charges-reptiles-BuoBB69G.js","revision":"dbb20fff"},{"url":"icons-charges-seafaring-BeYFjgok.js","revision":"ee8f3c0f"},{"url":"icons-charges-tools-D6ZR0Kb1.js","revision":"5e3b0920"},{"url":"icons-goods-BaT7RnvY.js","revision":"8859bbc5"},{"url":"icons-ports-C3vqFXcU.js","revision":"5e981a40"},{"url":"icons-relief-colored-Buf_LRYD.js","revision":"26502bc4"},{"url":"icons-relief-gray-DOBSOXRD.js","revision":"bb498b0d"},{"url":"icons-relief-illustrated-Cgy8warU.js","revision":"87f49af5"},{"url":"icons-relief-simple-Z6-zpwYe.js","revision":"fc9df39d"},{"url":"icons-relief-stickers-DJ9Ev8_D.js","revision":"97c104c2"},{"url":"id-DJzasgNv.js","revision":"02c0a807"},{"url":"images/Discord.png","revision":"c286fac8"},{"url":"images/Facebook.png","revision":"d8f6fd63"},{"url":"images/Pinterest.png","revision":"8180482a"},{"url":"images/Reddit.png","revision":"1d9fb4c9"},{"url":"images/Twitter.png","revision":"3d4be405"},{"url":"images/icons/favicon-16x16.png","revision":"ef1dc52c"},{"url":"images/icons/favicon-32x32.png","revision":"85b2ed24"},{"url":"images/icons/icon_x512.png","revision":"96db41ec"},{"url":"images/icons/maskable_icon_x128.png","revision":"43deca06"},{"url":"images/icons/maskable_icon_x192.png","revision":"8df7457d"},{"url":"images/icons/maskable_icon_x384.png","revision":"29269c99"},{"url":"images/icons/maskable_icon_x512.png","revision":"a4549048"},{"url":"images/kiwiroo.png","revision":"61f54115"},{"url":"images/markers/ship.svg","revision":"2ab0488f"},{"url":"images/markers/wagon.svg","revision":"b886e64e"},{"url":"images/pattern1.png","revision":"5bed361c"},{"url":"images/pattern2.png","revision":"f0940ccd"},{"url":"images/pattern3.png","revision":"e17a59c5"},{"url":"images/pattern4.png","revision":"4c29905f"},{"url":"images/pattern5.png","revision":"27767e4b"},{"url":"images/pattern6.png","revision":"54e9be30"},{"url":"images/preview.png","revision":"d30e01fe"},{"url":"images/style-presets/ancient.avif","revision":"1f8ce67c"},{"url":"images/style-presets/atlas.avif","revision":"8c4871c4"},{"url":"images/style-presets/cinderwood.avif","revision":"c24dd37c"},{"url":"images/style-presets/clean.avif","revision":"c4cccc45"},{"url":"images/style-presets/cyberpunk.avif","revision":"48b0c56e"},{"url":"images/style-presets/darkSeas.avif","revision":"44b7954c"},{"url":"images/style-presets/default.avif","revision":"347a7e43"},{"url":"images/style-presets/frostbite.avif","revision":"bbbbaeef"},{"url":"images/style-presets/gloom.avif","revision":"0ab45eb3"},{"url":"images/style-presets/ink.avif","revision":"b622b205"},{"url":"images/style-presets/light.avif","revision":"7196d45a"},{"url":"images/style-presets/monochrome.avif","revision":"39b3cdd1"},{"url":"images/style-presets/night.avif","revision":"8d13e517"},{"url":"images/style-presets/pale.avif","revision":"6827632a"},{"url":"images/style-presets/watercolor.avif","revision":"e0c90db2"},{"url":"images/textures/antique-big.jpg","revision":"e018ce4b"},{"url":"images/textures/antique-small.jpg","revision":"18ebde80"},{"url":"images/textures/folded-paper-big.jpg","revision":"eb156d1b"},{"url":"images/textures/folded-paper-small.jpg","revision":"d4588330"},{"url":"images/textures/gray-paper.jpg","revision":"79d3e355"},{"url":"images/textures/iran-small.jpg","revision":"7a2c9c37"},{"url":"images/textures/marble-big.jpg","revision":"264f0ff8"},{"url":"images/textures/marble-blue-big.jpg","revision":"85017608"},{"url":"images/textures/marble-blue-small.jpg","revision":"7aa3717b"},{"url":"images/textures/marble-small.jpg","revision":"062aabd9"},{"url":"images/textures/mars-big.jpg","revision":"e835a07b"},{"url":"images/textures/mars-small.jpg","revision":"6cefbda7"},{"url":"images/textures/mauritania-small.jpg","revision":"8886930b"},{"url":"images/textures/mercury-big.jpg","revision":"1603b5c7"},{"url":"images/textures/mercury-small.jpg","revision":"334fbff6"},{"url":"images/textures/ocean.jpg","revision":"4fc82bfc"},{"url":"images/textures/pergamena-small.jpg","revision":"eeb50ab4"},{"url":"images/textures/plaster.jpg","revision":"0094ce95"},{"url":"images/textures/soiled-paper-vertical.png","revision":"0b33f76d"},{"url":"images/textures/soiled-paper.jpg","revision":"af3e72ba"},{"url":"images/textures/spain-small.jpg","revision":"c7fdf23d"},{"url":"images/textures/timbercut-big.jpg","revision":"1f009d0e"},{"url":"images/textures/timbercut-small.jpg","revision":"93c12f56"},{"url":"images/waves.png","revision":"d6665b72"},{"url":"images/whitecaps.png","revision":"02c85e61"},{"url":"index-DVGgV4jm.js","revision":"915457b6"},{"url":"index-DzK-m6QN.css","revision":"0c18e1d8"},{"url":"index.html","revision":"a3859c80"},{"url":"infernal-CpzGnCWh.js","revision":"c950c5d2"},{"url":"inuit-DtIBOKHY.js","revision":"c3e75f2a"},{"url":"iranian-Bftupqx9.js","revision":"134a33a8"},{"url":"iroquoian-CRb5Guy3.js","revision":"684ad703"},{"url":"islands.html","revision":"2af53e86"},{"url":"it-aKJvDKgD.js","revision":"621cf651"},{"url":"italian-DEAMQ2JN.js","revision":"7ca30f08"},{"url":"ja-CMdyT5qm.js","revision":"71a40819"},{"url":"japanese-VHLA14JE.js","revision":"a7db3588"},{"url":"journey-editor-18myxo7B.js","revision":"2c1621ab"},{"url":"journey-travel-CvPjdErP.js","revision":"0830896b"},{"url":"journeys-generator-v17ljZsd.js","revision":"2c9bd34e"},{"url":"journeys-overview-h-ZzzPsF.js","revision":"a3f1339c"},{"url":"jszip.min-DHI56sS5.js","revision":"550a01ac"},{"url":"karnataka-B98TjwrK.js","revision":"274962f5"},{"url":"khmer-B8PQvpAA.js","revision":"146d5303"},{"url":"ko-DO8k8SpD.js","revision":"fc063083"},{"url":"korean-D8bg2oPh.js","revision":"d43b6860"},{"url":"label-creator-Dv9TBTc5.js","revision":"24ac53c4"},{"url":"labels-editor-DwVYVf7K.js","revision":"9560ebd8"},{"url":"labels-group-editor-TU5du0V6.js","revision":"e7bee140"},{"url":"labels-overview-D-WCQ0R6.js","revision":"c7095b22"},{"url":"lakes-editor-BhEQyWZ5.js","revision":"fc3ce299"},{"url":"layers-kKQqwmYM.js","revision":"2fe16f81"},{"url":"layers-order-CKCD9dZv.js","revision":"1e372e91"},{"url":"levantine-Eg_kP9p9.js","revision":"e7e8c283"},{"url":"limitation-picker-Cfa_bvfM.js","revision":"db8f796c"},{"url":"line-weights-DMXPYRDE.js","revision":"3eb2ea6e"},{"url":"linear-asdZ4baB.js","revision":"a7fb841b"},{"url":"lithuanian-UkEOwt_y.js","revision":"2bc17b60"},{"url":"load-hvTBmkFA.js","revision":"cb00ca31"},{"url":"local-db-TeeI9UQv.js","revision":"63228df1"},{"url":"logger-mqc6L8RD.js","revision":"5e13678c"},{"url":"lore-editor-FSvIHr7s.js","revision":"92117b6d"},{"url":"malay-Bes2ueEU.js","revision":"f54b9b27"},{"url":"manifest.webmanifest","revision":"217eb4dc"},{"url":"maori-Cr3MFa_F.js","revision":"ba0b56fa"},{"url":"map-brush-C54ywHEb.js","revision":"60daa1eb"},{"url":"map-history-CQXJVAJ-.js","revision":"76cccdf0"},{"url":"map-placement-BgxmU83a.js","revision":"cc99d20e"},{"url":"map-restoration-okvThgxV.js","revision":"7f149f57"},{"url":"markdown-CKLBkj6p.js","revision":"d0c2a7d9"},{"url":"marker-creator-CvsKb4YH.js","revision":"585d4d94"},{"url":"markers-editor-CUHEXkNw.js","revision":"c320aedc"},{"url":"markers-in-radius-DsNEtN_J.js","revision":"abd484af"},{"url":"markers-overview-DvzawfLJ.js","revision":"8f1fce89"},{"url":"markers-settings-ByIr6PV-.js","revision":"2c225db8"},{"url":"market-deals-overview-Bb_4veAg.js","revision":"7fb65b5d"},{"url":"market-overview-ikSpgWOV.js","revision":"810b492e"},{"url":"markets-overview-w-54zK7a.js","revision":"40d09ab4"},{"url":"maya-DFS4x615.js","revision":"87f144f6"},{"url":"measurers-editor-DdFAm3t3.js","revision":"5d4de6f0"},{"url":"measurers-generator-DazKvylb.js","revision":"b5a6a570"},{"url":"mesopotamian-BtU0q4MZ.js","revision":"4d14ac1a"},{"url":"military-generator-DRz3ofgU.js","revision":"f44c3a92"},{"url":"military-overview-fBhAz8pQ.js","revision":"39c69afb"},{"url":"minimap-Djd0GulA.js","revision":"0ac34851"},{"url":"mongolian-Db_uD1Pd.js","revision":"a196b9fc"},{"url":"nahuatl-NRIhwGpE.js","revision":"1c72bc22"},{"url":"name-concepts-B6wqJbI6.js","revision":"daa44d67"},{"url":"name-editor-D7r0tcpF.js","revision":"81d2cf16"},{"url":"name-patterns-DkQyZUMm.js","revision":"ded1f557"},{"url":"named-places-C9Bp2sU2.js","revision":"d29e1b2a"},{"url":"namesbase-editor-CS6NyqXG.js","revision":"f1dd5ea9"},{"url":"namesbase-file-BKvVFuxq.js","revision":"b63a162c"},{"url":"namesbases-overview-B49JZA3Y.js","revision":"fa2098dd"},{"url":"navajo-DvMswPZa.js","revision":"58a0b5cf"},{"url":"nigerian-Cxf9C-7C.js","revision":"287a9c60"},{"url":"nl-BOzhAioS.js","revision":"6fb1bfb6"},{"url":"node-utils-DZOQ1SIg.js","revision":"d7182fd7"},{"url":"nordic-DMryaDVM.js","revision":"1caae068"},{"url":"notes-Br9sChj3.js","revision":"f3a54e65"},{"url":"notes-editor-6UyN_PVS.js","revision":"41d8ca07"},{"url":"notes-editor-DVB7LGv8.css","revision":"f77202e3"},{"url":"notices-C-uepkhA.js","revision":"0e720e7f"},{"url":"ojibwe-DX5MwWxl.js","revision":"4dc85898"},{"url":"omnibar-D32KNcyr.js","revision":"e2d90f69"},{"url":"options-model-DI8vUxtr.js","revision":"f89724cc"},{"url":"orc-B0wHelOd.js","revision":"3d865146"},{"url":"ordinaries-DXI0TOB4.js","revision":"79525c24"},{"url":"pack-CyBKcrr4.js","revision":"f082fa13"},{"url":"pack-generator-CDMfFN1v.js","revision":"96950e8f"},{"url":"packed-graph-CEB7xWqO.js","revision":"6e85a573"},{"url":"paint-editor-eDSfL047.js","revision":"12e6b472"},{"url":"phoenician-DFN-7zyl.js","revision":"a23e3dce"},{"url":"pictures-nqjKCaKp.js","revision":"7b3b5deb"},{"url":"pl-bjduMq52.js","revision":"ce1afefc"},{"url":"platform-CM_RzioJ.js","revision":"e16c2f80"},{"url":"polish-BjFGMoBO.js","revision":"a19b064c"},{"url":"portuguese-CdQaDd0V.js","revision":"e972ca8f"},{"url":"production-chains-BaDRnYOI.js","revision":"726bac2e"},{"url":"production-generator-Dn0rc2PZ.js","revision":"aa82dce8"},{"url":"prosperity-2P_fma1S.js","revision":"e3c040dd"},{"url":"provinces-editor-CHh0p-dD.js","revision":"1f5a1a19"},{"url":"provinces-regeneration-DOKb-3DC.js","revision":"f084706c"},{"url":"pt-BR-DqRZDGzT.js","revision":"fea7e42c"},{"url":"pt-V5enaLd6.js","revision":"c75fc8c8"},{"url":"quechua-DU_q_pfM.js","revision":"f8271c51"},{"url":"quenya-Cm50K4zR.js","revision":"db5db41c"},{"url":"regiment-editor-ChCq_9GT.js","revision":"d8bde125"},{"url":"regiments-overview-Ds1ip8wk.js","revision":"658a75d3"},{"url":"registry-CwrTqJ86.js","revision":"f6d60ff3"},{"url":"release-notes-6FuBMsPy.js","revision":"541285e0"},{"url":"relief-editor-YtFwf4E7.js","revision":"cfc1a87f"},{"url":"relief-pool-editor-B6_bLTXk.js","revision":"30f97b7f"},{"url":"relief-previews-XWjJjlPn.js","revision":"0a9f4fb1"},{"url":"relief-rules-editor-BeoywDfA.js","revision":"f66620de"},{"url":"religions-editor-BVnoktE7.js","revision":"63319362"},{"url":"reveal-B8csJZDy.js","revision":"fd6374d8"},{"url":"river-auto-creator-CnCp5Zaa.js","revision":"f2ab39b9"},{"url":"river-creator-C3_ERghB.js","revision":"b32c27dd"},{"url":"river-editor-vaNsL6J8.js","revision":"95b5de0b"},{"url":"river-groups-editor-BZIswdfN.js","revision":"332f9bef"},{"url":"rivers-overview-DCDubLd4.js","revision":"083ffd60"},{"url":"ro-CNpKA3m1.js","revision":"25645010"},{"url":"robotic-SFESCask.js","revision":"77ebcdf0"},{"url":"rolldown-runtime-COiEfhsA.js","revision":"174e7e98"},{"url":"roman-Dl3-qdct.js","revision":"b2ef66a3"},{"url":"romanian-CvyQx7M5.js","revision":"dd7e7801"},{"url":"route-creator-JZhwEyAe.js","revision":"ab594371"},{"url":"route-editor-BQb8MLbd.js","revision":"24f71dda"},{"url":"route-groups-editor-CUIPNhiv.js","revision":"41e72599"},{"url":"routes-overview-TMqYXVhM.js","revision":"bbe3fdb7"},{"url":"ru-CeNshJR0.js","revision":"3dc4bbee"},{"url":"ruthenian-DVbEpwbm.js","revision":"3c8999f4"},{"url":"sanskrit-D6AhU7Je.js","revision":"720b45d7"},{"url":"schema-form-C4vTXrSJ.js","revision":"95f8253f"},{"url":"serbian-DG64XugW.js","revision":"e12092f8"},{"url":"serpents-CUe5QSHC.js","revision":"5e62deed"},{"url":"services-Bl6roS9i.js","revision":"29e3e876"},{"url":"shields-QQIBRbRT.js","revision":"20fc9de2"},{"url":"sindarin-CerLJCxp.js","revision":"9839abd6"},{"url":"siouan-cLBytvFv.js","revision":"3a82eed9"},{"url":"songhai-BMXsMwc3.js","revision":"f90c5359"},{"url":"sortable-list-CKHbjaTO.js","revision":"c80a360e"},{"url":"sortable-list-z9wS_2BE.css","revision":"597f47cc"},{"url":"stability-BwkY5IxH.js","revision":"eefc88c7"},{"url":"stability-overview-Bd4YhqJ2.js","revision":"c3dffeed"},{"url":"state-B2hBYDzv.js","revision":"566a1269"},{"url":"state-budget-editor-B525V3RG.js","revision":"b895fc3d"},{"url":"states-editor-boU4YD4B.js","revision":"ff5f517a"},{"url":"stratify-CGdiYggi.js","revision":"171bdc70"},{"url":"style-B_4pjFQS.js","revision":"a98c764d"},{"url":"style-preset-DDoyFy0Q.js","revision":"3a7a9301"},{"url":"style-presets-cXHehCm5.js","revision":"7b824967"},{"url":"style-reference-V_SeGAgs.js","revision":"33b1e699"},{"url":"style-writer-BdR0bwVD.js","revision":"df121121"},{"url":"styles-DofFVDoW.js","revision":"e2420706"},{"url":"styles/ancient.json","revision":"d7665409"},{"url":"styles/atlas.json","revision":"96de5274"},{"url":"styles/cinderwood.json","revision":"93dc4b67"},{"url":"styles/clean.json","revision":"ad65ab22"},{"url":"styles/cyberpunk.json","revision":"95917ea3"},{"url":"styles/darkSeas.json","revision":"bc50288a"},{"url":"styles/frostbite.json","revision":"18bc213e"},{"url":"styles/gloom.json","revision":"373b3ad4"},{"url":"styles/ink.json","revision":"5549e625"},{"url":"styles/light.json","revision":"9ba5cb9f"},{"url":"styles/monochrome.json","revision":"724d3ede"},{"url":"styles/night.json","revision":"e9310c6b"},{"url":"styles/pale.json","revision":"fa2fc1b8"},{"url":"styles/watercolor.json","revision":"b68f22fb"},{"url":"submap-tool-DJLgUjqe.js","revision":"c52e0ea0"},{"url":"sv-eG-44alu.js","revision":"f41d0bdb"},{"url":"swahili-CMkjf-iY.js","revision":"19267117"},{"url":"tagalog-BQYEhpnz.js","revision":"10f68ef8"},{"url":"temperature-generator-DRamG0bm.js","revision":"3e436501"},{"url":"temperature-graph-WimzfZd_.js","revision":"8fc649c8"},{"url":"textures-BTnMM7br.js","revision":"1b0ed023"},{"url":"th-CXSIXvbL.js","revision":"c9e9a002"},{"url":"thai-Dc-MInHt.js","revision":"3d2c92b6"},{"url":"tibetan-Y7wmsvJA.js","revision":"e3b316e5"},{"url":"tinctures-CsgIeV6I.js","revision":"f7c1cb15"},{"url":"tooltips-DgMVT9zv.js","revision":"a54f6090"},{"url":"tr-DRC-wB66.js","revision":"7611c652"},{"url":"trade-animation-editor-jm2S5rgO.js","revision":"bb5bf1d5"},{"url":"trade-details-IaI6oGYV.js","revision":"dc302cec"},{"url":"transform-tool-BoLWH1kg.js","revision":"2a266eba"},{"url":"transport-editor-CQ-RjVqP.js","revision":"3c5bab6f"},{"url":"turkic-Dt2A9waJ.js","revision":"980fb6ac"},{"url":"turkish-BTPbpNHY.js","revision":"e974aaca"},{"url":"ui-tour-CODbKHkF.js","revision":"bc90978b"},{"url":"ui-tour-CWXCubYt.css","revision":"ff1934a5"},{"url":"uk-BrIS26ft.js","revision":"b8ada6b5"},{"url":"units-DZ2CXT0B.js","revision":"e976c11b"},{"url":"units-editor-CMuqkoyQ.js","revision":"b2d95fa9"},{"url":"valyrian-D9M0lmSE.js","revision":"85652a95"},{"url":"vi-BsJA_mdD.js","revision":"cb4ea0e4"},{"url":"vietnamese-AS0L6Pup.js","revision":"28dbd7c2"},{"url":"view-3d-DETwhjXA.js","revision":"84543d44"},{"url":"view-3d-renderer-D2LsNEmk.js","revision":"3afaf22f"},{"url":"viewport-CfsP9UXS.js","revision":"7f81ff51"},{"url":"welsh-pd-h2EuP.js","revision":"20987e72"},{"url":"world-BXS39Mju.js","revision":"cb01775c"},{"url":"world-configurator-BWoFTLU2.js","revision":"153ad57c"},{"url":"wrap-tool-D8BUa4Tx.js","revision":"1f2b6ec8"},{"url":"zh-DDQIRi7D.js","revision":"95cd11d0"},{"url":"zh-TW-Uv3GZMER.js","revision":"ec130efb"},{"url":"zones-editor-BwKtTq-R.js","revision":"1b6b8350"},{"url":"zoom-BqUKjGhI.js","revision":"417aa369"},{"url":"zulu-B88gNMnP.js","revision":"3fcc2824"}] || []);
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
