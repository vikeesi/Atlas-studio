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
precache.addToCacheList([{"url":"Advanced-options-DxeUOEDW.js","revision":"c690a202"},{"url":"Assistant-EyBgn0Wh.js","revision":"0718772c"},{"url":"Battle-Simulator-i-FHamqd.js","revision":"91b73757"},{"url":"Changelog-CsgDNQIN.js","revision":"fe936f79"},{"url":"Chronicle-BvRaB1Iz.js","revision":"65377401"},{"url":"Coastline-Editor-Bm7KFlWw.js","revision":"974602d0"},{"url":"Culture-sets-oduH_LM7.js","revision":"064f8faa"},{"url":"Culture-types-7rOSwQCu.js","revision":"9e7c81d9"},{"url":"Data-import-BS4L0z5R.js","revision":"42b1cf01"},{"url":"Dependencies-CNvYzxcl.js","revision":"b42a8bc5"},{"url":"Development-BN-b-y2l.js","revision":"ee55bc15"},{"url":"Dropbox-sdk.min-UGaBgXJl.js","revision":"662a9b2a"},{"url":"Economy-CnoDJDYl.js","revision":"19d89eda"},{"url":"Emblems-CwG4W3zg.js","revision":"d09743e1"},{"url":"GIS-data-export-BC98XCp8.js","revision":"a0decc22"},{"url":"Geographical-Features-Overview-CdHvki_h.js","revision":"81fba08e"},{"url":"Goods-spread-functions-CsPG_hhz.js","revision":"264f297b"},{"url":"Heightmap-customization-X4HE1tRU.js","revision":"c28b525c"},{"url":"Heightmap-image-overlay-DrFCjdsw.js","revision":"7d01eb38"},{"url":"Heightmap-template-editor-Dy3ZRcdZ.js","revision":"1fd8642f"},{"url":"Home-BX1PZHZx.js","revision":"b0d00169"},{"url":"Hotkeys-BR6peWmv.js","revision":"38155e9f"},{"url":"Icons-BkM6eRZn.js","revision":"bf9cb478"},{"url":"Install-with-Nix-DyyKMmMl.js","revision":"2a9164a2"},{"url":"Journeys-CYRbQVdj.js","revision":"623b0f17"},{"url":"Knowledge Base-DnfJUcEc.js","revision":"488d55de"},{"url":"Map-embellishments-Ds6n3Van.js","revision":"fa7c2f5e"},{"url":"Markers-PNqdas2L.js","revision":"bbb34abc"},{"url":"Military-Forces-DaSHZxiS.js","revision":"24d067d1"},{"url":"Names-D300BMUI.js","revision":"8369baaa"},{"url":"Ollama-text-generation-DP-WeU7w.js","revision":"b66b6c62"},{"url":"Omnibar-xZanHWOb.js","revision":"66fbe327"},{"url":"Performance-settings-DguNxvMG.js","revision":"5190a498"},{"url":"Policy-CQh8hApH.js","revision":"370f3c8f"},{"url":"Q_A-cMf8M3Gq.js","revision":"3edca12e"},{"url":"Quick-Start-Tutorial-BrewJwqQ.js","revision":"6a4e65e8"},{"url":"Reporting-bugs-and-ideas-CJDEmQvV.js","revision":"205507ae"},{"url":"River-Editor-DOlQCgfO.js","revision":"668a799d"},{"url":"Run-FMG-locally-DCjn9mNi.js","revision":"0677e9d0"},{"url":"Scale-and-distance-asbAKBP5.js","revision":"bd902a4f"},{"url":"URL-parameters-Bbj7Po6E.js","revision":"69bcd904"},{"url":"User-Interface-BBvNuQjL.js","revision":"adde9fe4"},{"url":"Working-offline-BjcPaP9y.js","revision":"0f8eb060"},{"url":"Wrap-Tool-CvixOv1C.js","revision":"db37eaea"},{"url":"_Footer-CoCNk46l.js","revision":"6bcf9a6f"},{"url":"added-labels-DRh2V2lT.js","revision":"dcba4efb"},{"url":"af-B0mdRbfU.js","revision":"ebd8e9fb"},{"url":"ai-generator-CxT6rgfn.js","revision":"2fb83714"},{"url":"amazigh-c2ePpwi2.js","revision":"b91f4956"},{"url":"annex-mode-SVqD1Ef5.js","revision":"03a07e15"},{"url":"app-B8v9Fyp6.css","revision":"17ca3696"},{"url":"app-RU8qet2I.js","revision":"8fa05da3"},{"url":"app-offer-BxRgq_0R.js","revision":"70e1661e"},{"url":"arabic-_qk2vfJW.js","revision":"5559882f"},{"url":"arachnid-CH_Qq1Ln.js","revision":"f75501b9"},{"url":"armenian-DAihfwDo.js","revision":"3ce336c1"},{"url":"assistant-KBcrL26-.js","revision":"86efe21f"},{"url":"auto-update-Den857B3.js","revision":"fe9885d4"},{"url":"axis-ChvWZg1j.js","revision":"6100f9ad"},{"url":"basque-BL33kQf_.js","revision":"665b12c5"},{"url":"battle-screen-BUvD1Tot.js","revision":"178c0cad"},{"url":"battle-site-DDcG040z.js","revision":"e2e3ad43"},{"url":"be-WwqaJlNy.js","revision":"f5dcf430"},{"url":"bg-x48OQC7t.js","revision":"abd8830f"},{"url":"biomes-editor-Da8S8QGF.js","revision":"ec1063e2"},{"url":"biomes-generator-C0GUR7ys.js","revision":"cfe06ff6"},{"url":"bn-DthxJa1Z.js","revision":"4529f4c1"},{"url":"browser-saves-BTPJiafo.js","revision":"01890381"},{"url":"brush-circle-nrRg6HFm.js","revision":"f5f3f135"},{"url":"brush-utils-B5xtY9tr.js","revision":"da893237"},{"url":"burg-creator-DvE1QtUf.js","revision":"c1f4627d"},{"url":"burg-economy-overview-B4GdLUVo.js","revision":"34f3131e"},{"url":"burg-editor-DGFUBVzM.js","revision":"0f30de5a"},{"url":"burg-group-editor-Cere2Iyi.js","revision":"b29798c6"},{"url":"burgs-overview-J9vJWi9V.js","revision":"6febbe0f"},{"url":"cantonese-Bq1aM6JU.js","revision":"920bb49b"},{"url":"canvas-DzRiuLX7.js","revision":"856c7e5a"},{"url":"castillian-BwhjOxFc.js","revision":"f2551a83"},{"url":"celestial-t8rfiTuy.js","revision":"86222fa7"},{"url":"cell-info-BnG10T2r.js","revision":"1c65d28a"},{"url":"charges-XaoNl-VI.js","revision":"70b970c3"},{"url":"charts-overview-BZ-6BZ3p.js","revision":"9cea1c70"},{"url":"chinese-DocAyhvZ.js","revision":"f4c2fc20"},{"url":"chronicle-DX3WS4bn.js","revision":"c22ffb5c"},{"url":"chronicle-record-editor-CUnZW1Rk.js","revision":"955583df"},{"url":"cloud-CPqK19KS.js","revision":"aca95ab2"},{"url":"coastline-editor-Czs1JwAG.js","revision":"79d14fc3"},{"url":"color-picker-BuwKvsst.js","revision":"f9da32be"},{"url":"color-utils-FfZ2RT_a.js","revision":"c2bd3e1a"},{"url":"compare-prices-bzqJl2de.js","revision":"d1670304"},{"url":"configuration-B0gI0wBd.js","revision":"b6d39c04"},{"url":"connection-CiXmGfLd.js","revision":"4e557f37"},{"url":"constant-CUk6ox2a.js","revision":"1abf13b6"},{"url":"context-menu-BlLDXce_.js","revision":"3db58266"},{"url":"control-points-DFbr587t.js","revision":"dc9779af"},{"url":"controllers-CRIt2REz.js","revision":"313c4357"},{"url":"controls-lAqWw6QP.js","revision":"c43f957a"},{"url":"cs-htmWZ3kH.js","revision":"e6a00e03"},{"url":"csv-Fk1sUShy.js","revision":"fabb8fe0"},{"url":"csv-upload-11mjip_a.js","revision":"17e3d077"},{"url":"cultures-editor-J8NhFj2q.js","revision":"fe06da3d"},{"url":"da-BFIexOcx.js","revision":"21c8bfbd"},{"url":"dark-elven-C8CIGdUc.js","revision":"f2a097c7"},{"url":"data-model-BpENbEbv.js","revision":"1458dc29"},{"url":"de-B4V68dJa.js","revision":"696a8950"},{"url":"development-editor-N_6VxWsE.js","revision":"fee76206"},{"url":"development-overlay-Bnc33lNw.js","revision":"f456b273"},{"url":"development-view-CKoui3UE.js","revision":"d271e898"},{"url":"dialog-DYsGfgr7.js","revision":"ceb643cd"},{"url":"diplomacy-CrdBSu8n.js","revision":"a76fbe08"},{"url":"diplomacy-editor-DirGGtEz.js","revision":"c99cdea1"},{"url":"diplomacy-overview-CBYcvMiR.js","revision":"3bb93181"},{"url":"divisions-yddbEqou.js","revision":"c211cf51"},{"url":"dothraki-DXp_MqGh.js","revision":"68158dd5"},{"url":"dovahzul-ZZRJF9Jb.js","revision":"d450175a"},{"url":"drag-DBsoJCzI.js","revision":"3699a3c8"},{"url":"draw-heightmap-VTZw4cyd.js","revision":"270c7d4b"},{"url":"drawability-DCTm-4Vq.js","revision":"3538e707"},{"url":"dropbox.html","revision":"f77bfd7c"},{"url":"dutch-CT0ZZ0qs.js","revision":"36653e6b"},{"url":"dwarven-BT3kr8Tc.js","revision":"695ed1a0"},{"url":"economy-overview-CEyJojVJ.js","revision":"bac643cf"},{"url":"economy-view-BJJfxKVm.js","revision":"61f9b760"},{"url":"effects-CbF91qxn.js","revision":"2f948c4c"},{"url":"egyptian-DmQGSTN6.js","revision":"ffaa3229"},{"url":"el-D-qfpFen.js","revision":"3c2c15a4"},{"url":"elevation-profile-shjg0Jr6.js","revision":"6f59746e"},{"url":"emblem-image-Di4Kc-GW.js","revision":"61a25b6f"},{"url":"emblems-editor-C_ZuUU2T.js","revision":"33cb2d97"},{"url":"english-am4XVhGu.js","revision":"dab1b4fd"},{"url":"environment-BDBII_BV.js","revision":"b689f5f0"},{"url":"eras-editor-CqqS-qHj.js","revision":"fce799a7"},{"url":"es-BjLVLrRh.js","revision":"d8b4a958"},{"url":"ethiopic-BOKJr-7v.js","revision":"2649aec7"},{"url":"export-BRmm8u1s.js","revision":"2eb3977a"},{"url":"export-json-BQmVKHbj.js","revision":"d6bce62a"},{"url":"features-overview-D9MMVaLp.js","revision":"515d52ee"},{"url":"file-name-B95gRTjS.js","revision":"b656d430"},{"url":"finnic-DEqUWNyf.js","revision":"8a759fe2"},{"url":"fonts-DY7dK6cC.js","revision":"bb5e1613"},{"url":"fr-DCT4As_l.js","revision":"65d28cb5"},{"url":"french-uYnEWd5J.js","revision":"df9d538b"},{"url":"gaelic-xbI4A4HB.js","revision":"411717b2"},{"url":"gaulish-CVAUI7B9.js","revision":"d311797c"},{"url":"georgian-nqDdSGPc.js","revision":"653396a5"},{"url":"german-DqXUUn2s.js","revision":"30651d9b"},{"url":"giant-DqZg2H_y.js","revision":"270403fe"},{"url":"gifenc-DhA5Jr1n.js","revision":"63236564"},{"url":"gnome-ChitPYo2.js","revision":"3b9fde00"},{"url":"goblin-Or2MnIUt.js","revision":"13b400a2"},{"url":"good-editor-T0yCemAr.js","revision":"ca6c0bd5"},{"url":"goods-distribution-editor-CUQzKa5u.js","revision":"843e4db1"},{"url":"goods-editor-DrX-TfKx.js","revision":"dce66024"},{"url":"gothic-xWttlWi0.js","revision":"95a2c0d6"},{"url":"graph-override-BLlrCKRC.js","revision":"2cce4c76"},{"url":"greek-9WjB2XFM.js","revision":"e336521f"},{"url":"halfling-C3kHGh9U.js","revision":"2d137b42"},{"url":"hawaiian-C6BMCrKP.js","revision":"47c43ebe"},{"url":"header-BbMfhoGr.jpg","revision":"d1d09829"},{"url":"heightmap-editor-Ds-pkHwO.js","revision":"75262525"},{"url":"heightmap-generator-BXH5et-J.js","revision":"db5b7798"},{"url":"heightmap-selection-CmxN6xS5.js","revision":"dd2c4eae"},{"url":"heightmaps/africa-centric.png","revision":"5983b84f"},{"url":"heightmaps/arabia.png","revision":"60e4b200"},{"url":"heightmaps/atlantics.png","revision":"297ee191"},{"url":"heightmaps/britain.png","revision":"184d3e92"},{"url":"heightmaps/caribbean.png","revision":"e3a7f190"},{"url":"heightmaps/east-asia.png","revision":"7a7cc7e1"},{"url":"heightmaps/eurasia.png","revision":"b39d203b"},{"url":"heightmaps/europe-accented.png","revision":"e83ef22a"},{"url":"heightmaps/europe-and-central-asia.png","revision":"a78319b6"},{"url":"heightmaps/europe-central.png","revision":"28f7f5f5"},{"url":"heightmaps/europe-north.png","revision":"5c75687a"},{"url":"heightmaps/europe.png","revision":"7f7debbe"},{"url":"heightmaps/greenland.png","revision":"403c79ec"},{"url":"heightmaps/hellenica.png","revision":"a26c47fe"},{"url":"heightmaps/iceland.png","revision":"9e6b3932"},{"url":"heightmaps/import-rules.txt","revision":"717d7d5b"},{"url":"heightmaps/indian-ocean.png","revision":"0fde55cb"},{"url":"heightmaps/mediterranean-sea.png","revision":"da56ae5f"},{"url":"heightmaps/middle-east.png","revision":"f7764042"},{"url":"heightmaps/north-america.png","revision":"a34787a2"},{"url":"heightmaps/us-centric.png","revision":"8f491da6"},{"url":"heightmaps/us-mainland.png","revision":"4d5b9521"},{"url":"heightmaps/world-from-pacific.png","revision":"64a9b798"},{"url":"heightmaps/world.png","revision":"71e82ef4"},{"url":"hi-i-duXzFf.js","revision":"40fe2d1e"},{"url":"hierarchy-tree-CBdcSh20.js","revision":"55e89d50"},{"url":"highlight-dfmirS_e.js","revision":"c067a31d"},{"url":"highlighting-D9cNsVpP.js","revision":"2822e27e"},{"url":"hindustani-DLk4vBWU.js","revision":"71945cb9"},{"url":"hu-DibUPmq5.js","revision":"aa93f1e6"},{"url":"human-generic-BsLZEjTk.js","revision":"46e3e810"},{"url":"hungarian-BbhjvegS.js","revision":"588cffdf"},{"url":"ice-editor-BP4F1IDe.js","revision":"94d32673"},{"url":"ice-generator-BohCBrSZ.js","revision":"ac55c540"},{"url":"icon-picker-saDtCmwV.js","revision":"f0d2c366"},{"url":"icons-archive-BXTGBnif.js","revision":"24472998"},{"url":"icons-burgs-atlas-DLO2mD1F.js","revision":"a20352a1"},{"url":"icons-burgs-illustrated-Bn2vbxRI.js","revision":"e86821fd"},{"url":"icons-burgs-watabou-BOBteazN.js","revision":"507026df"},{"url":"icons-charges-agriculture-BkSBg_f6.js","revision":"19f0d99f"},{"url":"icons-charges-architecture-B6c1gnbZ.js","revision":"0777f472"},{"url":"icons-charges-arms-MHy39wx7.js","revision":"f08258d1"},{"url":"icons-charges-beastHeads-nljepei1.js","revision":"0ea79c2c"},{"url":"icons-charges-beasts-BJIBbmh6.js","revision":"dd66b3a1"},{"url":"icons-charges-birds-BR1O6XNf.js","revision":"2d1a4c38"},{"url":"icons-charges-bodyparts-Bek01AVe.js","revision":"904e8f73"},{"url":"icons-charges-bugs-wwzDs9Zt.js","revision":"10044536"},{"url":"icons-charges-conventional-B1h0IKUV.js","revision":"4f7f02bd"},{"url":"icons-charges-crosses-DvoLrs4k.js","revision":"74995521"},{"url":"icons-charges-fantastic-CPjyu_wB.js","revision":"977b3991"},{"url":"icons-charges-fishes-i_9RlJZd.js","revision":"93f208a7"},{"url":"icons-charges-miscellaneous-aiWaz9Fc.js","revision":"0f6c6f47"},{"url":"icons-charges-molluscs-C1P6pZ7O.js","revision":"eb03a9e9"},{"url":"icons-charges-ornaments-BIVHdTrq.js","revision":"a0b6e89f"},{"url":"icons-charges-people-CCNS8tEr.js","revision":"2a6917cf"},{"url":"icons-charges-plants-COpZoa6_.js","revision":"69a07de3"},{"url":"icons-charges-reptiles-BuoBB69G.js","revision":"dbb20fff"},{"url":"icons-charges-seafaring-BeYFjgok.js","revision":"ee8f3c0f"},{"url":"icons-charges-tools-D6ZR0Kb1.js","revision":"5e3b0920"},{"url":"icons-goods-BaT7RnvY.js","revision":"8859bbc5"},{"url":"icons-ports-C3vqFXcU.js","revision":"5e981a40"},{"url":"icons-relief-colored-Buf_LRYD.js","revision":"26502bc4"},{"url":"icons-relief-gray-DOBSOXRD.js","revision":"bb498b0d"},{"url":"icons-relief-illustrated-Cgy8warU.js","revision":"87f49af5"},{"url":"icons-relief-simple-Z6-zpwYe.js","revision":"fc9df39d"},{"url":"icons-relief-stickers-DJ9Ev8_D.js","revision":"97c104c2"},{"url":"id-DJzasgNv.js","revision":"02c0a807"},{"url":"images/Discord.png","revision":"c286fac8"},{"url":"images/Facebook.png","revision":"d8f6fd63"},{"url":"images/Pinterest.png","revision":"8180482a"},{"url":"images/Reddit.png","revision":"1d9fb4c9"},{"url":"images/Twitter.png","revision":"3d4be405"},{"url":"images/icons/favicon-16x16.png","revision":"ef1dc52c"},{"url":"images/icons/favicon-32x32.png","revision":"85b2ed24"},{"url":"images/icons/icon_x512.png","revision":"96db41ec"},{"url":"images/icons/maskable_icon_x128.png","revision":"43deca06"},{"url":"images/icons/maskable_icon_x192.png","revision":"8df7457d"},{"url":"images/icons/maskable_icon_x384.png","revision":"29269c99"},{"url":"images/icons/maskable_icon_x512.png","revision":"a4549048"},{"url":"images/kiwiroo.png","revision":"61f54115"},{"url":"images/markers/ship.svg","revision":"2ab0488f"},{"url":"images/markers/wagon.svg","revision":"b886e64e"},{"url":"images/pattern1.png","revision":"5bed361c"},{"url":"images/pattern2.png","revision":"f0940ccd"},{"url":"images/pattern3.png","revision":"e17a59c5"},{"url":"images/pattern4.png","revision":"4c29905f"},{"url":"images/pattern5.png","revision":"27767e4b"},{"url":"images/pattern6.png","revision":"54e9be30"},{"url":"images/preview.png","revision":"d30e01fe"},{"url":"images/style-presets/ancient.avif","revision":"1f8ce67c"},{"url":"images/style-presets/atlas.avif","revision":"8c4871c4"},{"url":"images/style-presets/cinderwood.avif","revision":"c24dd37c"},{"url":"images/style-presets/clean.avif","revision":"c4cccc45"},{"url":"images/style-presets/cyberpunk.avif","revision":"48b0c56e"},{"url":"images/style-presets/darkSeas.avif","revision":"44b7954c"},{"url":"images/style-presets/default.avif","revision":"347a7e43"},{"url":"images/style-presets/frostbite.avif","revision":"bbbbaeef"},{"url":"images/style-presets/gloom.avif","revision":"0ab45eb3"},{"url":"images/style-presets/ink.avif","revision":"b622b205"},{"url":"images/style-presets/light.avif","revision":"7196d45a"},{"url":"images/style-presets/monochrome.avif","revision":"39b3cdd1"},{"url":"images/style-presets/night.avif","revision":"8d13e517"},{"url":"images/style-presets/pale.avif","revision":"6827632a"},{"url":"images/style-presets/watercolor.avif","revision":"e0c90db2"},{"url":"images/textures/antique-big.jpg","revision":"e018ce4b"},{"url":"images/textures/antique-small.jpg","revision":"18ebde80"},{"url":"images/textures/folded-paper-big.jpg","revision":"eb156d1b"},{"url":"images/textures/folded-paper-small.jpg","revision":"d4588330"},{"url":"images/textures/gray-paper.jpg","revision":"79d3e355"},{"url":"images/textures/iran-small.jpg","revision":"7a2c9c37"},{"url":"images/textures/marble-big.jpg","revision":"264f0ff8"},{"url":"images/textures/marble-blue-big.jpg","revision":"85017608"},{"url":"images/textures/marble-blue-small.jpg","revision":"7aa3717b"},{"url":"images/textures/marble-small.jpg","revision":"062aabd9"},{"url":"images/textures/mars-big.jpg","revision":"e835a07b"},{"url":"images/textures/mars-small.jpg","revision":"6cefbda7"},{"url":"images/textures/mauritania-small.jpg","revision":"8886930b"},{"url":"images/textures/mercury-big.jpg","revision":"1603b5c7"},{"url":"images/textures/mercury-small.jpg","revision":"334fbff6"},{"url":"images/textures/ocean.jpg","revision":"4fc82bfc"},{"url":"images/textures/pergamena-small.jpg","revision":"eeb50ab4"},{"url":"images/textures/plaster.jpg","revision":"0094ce95"},{"url":"images/textures/soiled-paper-vertical.png","revision":"0b33f76d"},{"url":"images/textures/soiled-paper.jpg","revision":"af3e72ba"},{"url":"images/textures/spain-small.jpg","revision":"c7fdf23d"},{"url":"images/textures/timbercut-big.jpg","revision":"1f009d0e"},{"url":"images/textures/timbercut-small.jpg","revision":"93c12f56"},{"url":"images/waves.png","revision":"d6665b72"},{"url":"images/whitecaps.png","revision":"02c85e61"},{"url":"index-BjFEapUb.js","revision":"fbe92129"},{"url":"index-DzK-m6QN.css","revision":"0c18e1d8"},{"url":"index.html","revision":"383ce0ca"},{"url":"infernal-CpzGnCWh.js","revision":"c950c5d2"},{"url":"inuit-DtIBOKHY.js","revision":"c3e75f2a"},{"url":"iranian-Bftupqx9.js","revision":"134a33a8"},{"url":"iroquoian-CRb5Guy3.js","revision":"684ad703"},{"url":"it-aKJvDKgD.js","revision":"621cf651"},{"url":"italian-DEAMQ2JN.js","revision":"7ca30f08"},{"url":"ja-CMdyT5qm.js","revision":"71a40819"},{"url":"japanese-VHLA14JE.js","revision":"a7db3588"},{"url":"journey-editor-JP97sYb4.js","revision":"2b768256"},{"url":"journey-travel-D41kFcLh.js","revision":"9a03ecba"},{"url":"journeys-generator-B0j5RnfR.js","revision":"bec81ac6"},{"url":"journeys-overview-DZFRuAT4.js","revision":"89318259"},{"url":"jszip.min-DHI56sS5.js","revision":"550a01ac"},{"url":"karnataka-B98TjwrK.js","revision":"274962f5"},{"url":"khmer-B8PQvpAA.js","revision":"146d5303"},{"url":"ko-DO8k8SpD.js","revision":"fc063083"},{"url":"korean-D8bg2oPh.js","revision":"d43b6860"},{"url":"label-creator-DATosXI6.js","revision":"37596447"},{"url":"labels-editor-BdEq3-IA.js","revision":"4329dd60"},{"url":"labels-group-editor-By4W5Vtn.js","revision":"cc4287c5"},{"url":"labels-overview-DdpThrcT.js","revision":"c4c24a0a"},{"url":"lakes-editor-B_8NzIzE.js","revision":"8408d821"},{"url":"layers-gtNckPeL.js","revision":"e34aaa46"},{"url":"layers-order-DzCZ2Gz-.js","revision":"c54fad2f"},{"url":"levantine-Eg_kP9p9.js","revision":"e7e8c283"},{"url":"limitation-picker-BuTIJv_F.js","revision":"21a1cdef"},{"url":"line-weights-DMXPYRDE.js","revision":"3eb2ea6e"},{"url":"linear-asdZ4baB.js","revision":"a7fb841b"},{"url":"lithuanian-UkEOwt_y.js","revision":"2bc17b60"},{"url":"load-C3ErkECO.js","revision":"9c196cf8"},{"url":"local-db-TeeI9UQv.js","revision":"63228df1"},{"url":"logger-mqc6L8RD.js","revision":"5e13678c"},{"url":"lore-editor-6iD9QApZ.js","revision":"9c56f032"},{"url":"malay-Bes2ueEU.js","revision":"f54b9b27"},{"url":"manifest.webmanifest","revision":"217eb4dc"},{"url":"maori-Cr3MFa_F.js","revision":"ba0b56fa"},{"url":"map-brush-Vihz25LM.js","revision":"67e1fbfe"},{"url":"map-history-C8VjtQ5l.js","revision":"63371d43"},{"url":"map-placement-YFsUFsUI.js","revision":"fed0bcd4"},{"url":"map-restoration-zeuoau08.js","revision":"43265d0b"},{"url":"markdown-CKLBkj6p.js","revision":"d0c2a7d9"},{"url":"marker-creator-CO8mCzq-.js","revision":"134e193f"},{"url":"markers-editor-BWx_COZY.js","revision":"e270c801"},{"url":"markers-in-radius-B_hgnydU.js","revision":"debe86aa"},{"url":"markers-overview-CpMXULnP.js","revision":"b5f7d96c"},{"url":"markers-settings-BTC8y9l3.js","revision":"9043725d"},{"url":"market-deals-overview-D_cjymi1.js","revision":"702947ee"},{"url":"market-overview-IwPHuX-y.js","revision":"45d8575b"},{"url":"markets-overview-BKKWH8kA.js","revision":"1561d24a"},{"url":"maya-DFS4x615.js","revision":"87f144f6"},{"url":"measurers-editor-BdUuhk5S.js","revision":"32c3a0ff"},{"url":"measurers-generator-DazKvylb.js","revision":"b5a6a570"},{"url":"mesopotamian-BtU0q4MZ.js","revision":"4d14ac1a"},{"url":"military-generator-23JjumiZ.js","revision":"08446ddc"},{"url":"military-overview-CZTbHnH7.js","revision":"0d494bc7"},{"url":"minimap-Bg0m0ogl.js","revision":"dbba657e"},{"url":"mongolian-Db_uD1Pd.js","revision":"a196b9fc"},{"url":"nahuatl-NRIhwGpE.js","revision":"1c72bc22"},{"url":"name-concepts-B6wqJbI6.js","revision":"daa44d67"},{"url":"name-editor-2QCCd09m.js","revision":"7acc621a"},{"url":"name-patterns-DkQyZUMm.js","revision":"ded1f557"},{"url":"named-places-BiDxSV6X.js","revision":"b2189f7b"},{"url":"namesbase-editor-VrMYbzto.js","revision":"20521a1f"},{"url":"namesbase-file-XRsOEfmY.js","revision":"7c9dc136"},{"url":"namesbases-overview-29re6Rh-.js","revision":"2911eabb"},{"url":"navajo-DvMswPZa.js","revision":"58a0b5cf"},{"url":"nigerian-Cxf9C-7C.js","revision":"287a9c60"},{"url":"nl-BOzhAioS.js","revision":"6fb1bfb6"},{"url":"node-utils-DZOQ1SIg.js","revision":"d7182fd7"},{"url":"nordic-DMryaDVM.js","revision":"1caae068"},{"url":"notes-CJOTvFX-.js","revision":"cab0ddf8"},{"url":"notes-editor-DVB7LGv8.css","revision":"f77202e3"},{"url":"notes-editor-DdI50udB.js","revision":"974f7513"},{"url":"notices-DFtQ0Q4k.js","revision":"0ffa4798"},{"url":"ojibwe-DX5MwWxl.js","revision":"4dc85898"},{"url":"omnibar-BCnwV3SZ.js","revision":"01708960"},{"url":"options-model-BYPFlRkL.js","revision":"26c34006"},{"url":"orc-B0wHelOd.js","revision":"3d865146"},{"url":"ordinaries-DXI0TOB4.js","revision":"79525c24"},{"url":"pack-CyBKcrr4.js","revision":"f082fa13"},{"url":"pack-generator-BpxZp5lv.js","revision":"b82458ce"},{"url":"packed-graph-CEB7xWqO.js","revision":"6e85a573"},{"url":"paint-editor-DSJ1_VSX.js","revision":"a051ff37"},{"url":"phoenician-DFN-7zyl.js","revision":"a23e3dce"},{"url":"pictures-zKQkLYgr.js","revision":"ab58cbbd"},{"url":"pl-bjduMq52.js","revision":"ce1afefc"},{"url":"platform-Bcpc0vDF.js","revision":"080f8dd8"},{"url":"polish-BjFGMoBO.js","revision":"a19b064c"},{"url":"portuguese-CdQaDd0V.js","revision":"e972ca8f"},{"url":"production-chains-B-Y-FL2a.js","revision":"bbeccc36"},{"url":"production-generator-DINCBmBQ.js","revision":"6548f503"},{"url":"prosperity-BDctmKz5.js","revision":"7ff90380"},{"url":"provinces-editor-Ca9hvaIq.js","revision":"eecbbcb2"},{"url":"provinces-regeneration-pT1k58Iw.js","revision":"6f025d80"},{"url":"pt-BR-DqRZDGzT.js","revision":"fea7e42c"},{"url":"pt-V5enaLd6.js","revision":"c75fc8c8"},{"url":"quechua-DU_q_pfM.js","revision":"f8271c51"},{"url":"quenya-Cm50K4zR.js","revision":"db5db41c"},{"url":"regiment-editor-Djlz3ppM.js","revision":"05d94e25"},{"url":"regiments-overview-DnrsQI4a.js","revision":"2bd2dc0a"},{"url":"registry-CwrTqJ86.js","revision":"f6d60ff3"},{"url":"release-notes-C7PGJC2H.js","revision":"2a938530"},{"url":"relief-editor-RnKt2YZP.js","revision":"1736e54b"},{"url":"relief-pool-editor-DbRr8iZ-.js","revision":"30759852"},{"url":"relief-previews-D2v6QFRu.js","revision":"57c4ca7a"},{"url":"relief-rules-editor-CdtzaAW4.js","revision":"ceee9a87"},{"url":"religions-editor-BiiAfosT.js","revision":"8c485e8d"},{"url":"reveal-Dwv_9de4.js","revision":"c6e22209"},{"url":"river-auto-creator-Bkkn2DQw.js","revision":"da3d4426"},{"url":"river-creator-BgJrnmmH.js","revision":"44ca1022"},{"url":"river-editor-BgHkt-Xm.js","revision":"963db69a"},{"url":"river-groups-editor-BV9IcS_J.js","revision":"6cf82a60"},{"url":"rivers-overview-B7mwamem.js","revision":"a4bd841c"},{"url":"ro-CNpKA3m1.js","revision":"25645010"},{"url":"robotic-SFESCask.js","revision":"77ebcdf0"},{"url":"rolldown-runtime-COiEfhsA.js","revision":"174e7e98"},{"url":"roman-Dl3-qdct.js","revision":"b2ef66a3"},{"url":"romanian-CvyQx7M5.js","revision":"dd7e7801"},{"url":"route-creator-DfcBG-Jm.js","revision":"fe93712c"},{"url":"route-editor-B-vBvGoE.js","revision":"b767266b"},{"url":"route-groups-editor-tSfJ9oK6.js","revision":"ba3e175a"},{"url":"routes-overview-Bmml-9ir.js","revision":"81422f52"},{"url":"ru-CeNshJR0.js","revision":"3dc4bbee"},{"url":"ruthenian-DVbEpwbm.js","revision":"3c8999f4"},{"url":"sanskrit-D6AhU7Je.js","revision":"720b45d7"},{"url":"schema-form-DHshpw4H.js","revision":"89571915"},{"url":"serbian-DG64XugW.js","revision":"e12092f8"},{"url":"serpents-CUe5QSHC.js","revision":"5e62deed"},{"url":"services-Jdmfnnfc.js","revision":"68697007"},{"url":"shields-QQIBRbRT.js","revision":"20fc9de2"},{"url":"sindarin-CerLJCxp.js","revision":"9839abd6"},{"url":"siouan-cLBytvFv.js","revision":"3a82eed9"},{"url":"songhai-BMXsMwc3.js","revision":"f90c5359"},{"url":"sortable-list-CZ7hMrRD.js","revision":"1ef4554c"},{"url":"sortable-list-z9wS_2BE.css","revision":"597f47cc"},{"url":"stability-m7P3qv8i.js","revision":"1cf56c55"},{"url":"stability-overview-VhinvA00.js","revision":"5687c387"},{"url":"state-B2hBYDzv.js","revision":"566a1269"},{"url":"state-budget-editor-6kCMFtnb.js","revision":"edaa5983"},{"url":"states-editor-C6xQaMZk.js","revision":"6b9ff55a"},{"url":"stratify-CGdiYggi.js","revision":"171bdc70"},{"url":"style-BpitA923.js","revision":"ea494b08"},{"url":"style-preset-C4qZSMYg.js","revision":"175e9044"},{"url":"style-presets-CZKesLHq.js","revision":"fb06fec2"},{"url":"style-reference-By5kIyPv.js","revision":"a1fba06b"},{"url":"style-writer-BdR0bwVD.js","revision":"df121121"},{"url":"styles-JV_WqG1i.js","revision":"04f0e56f"},{"url":"styles/ancient.json","revision":"d7665409"},{"url":"styles/atlas.json","revision":"96de5274"},{"url":"styles/cinderwood.json","revision":"93dc4b67"},{"url":"styles/clean.json","revision":"ad65ab22"},{"url":"styles/cyberpunk.json","revision":"95917ea3"},{"url":"styles/darkSeas.json","revision":"bc50288a"},{"url":"styles/frostbite.json","revision":"18bc213e"},{"url":"styles/gloom.json","revision":"373b3ad4"},{"url":"styles/ink.json","revision":"5549e625"},{"url":"styles/light.json","revision":"9ba5cb9f"},{"url":"styles/monochrome.json","revision":"724d3ede"},{"url":"styles/night.json","revision":"e9310c6b"},{"url":"styles/pale.json","revision":"fa2fc1b8"},{"url":"styles/watercolor.json","revision":"b68f22fb"},{"url":"submap-tool-DCobEuM2.js","revision":"d36b5bff"},{"url":"sv-eG-44alu.js","revision":"f41d0bdb"},{"url":"swahili-CMkjf-iY.js","revision":"19267117"},{"url":"tagalog-BQYEhpnz.js","revision":"10f68ef8"},{"url":"temperature-generator-D7DIE7AJ.js","revision":"562df642"},{"url":"temperature-graph-KGgPkfet.js","revision":"b21d77d8"},{"url":"textures-6FTRh7Ql.js","revision":"555f6fa8"},{"url":"th-CXSIXvbL.js","revision":"c9e9a002"},{"url":"thai-Dc-MInHt.js","revision":"3d2c92b6"},{"url":"tibetan-Y7wmsvJA.js","revision":"e3b316e5"},{"url":"tinctures-CsgIeV6I.js","revision":"f7c1cb15"},{"url":"tooltips-BL6SKKS-.js","revision":"d4e29cbf"},{"url":"tr-DRC-wB66.js","revision":"7611c652"},{"url":"trade-animation-editor-CulUL6yc.js","revision":"3ca3e384"},{"url":"trade-details-BfnI1JrY.js","revision":"000db2ca"},{"url":"transform-tool-Dbkcy1ZL.js","revision":"7cd9c8ee"},{"url":"transport-editor-DXiAg2sD.js","revision":"5bf99960"},{"url":"turkic-Dt2A9waJ.js","revision":"980fb6ac"},{"url":"turkish-BTPbpNHY.js","revision":"e974aaca"},{"url":"ui-tour-CWXCubYt.css","revision":"ff1934a5"},{"url":"ui-tour-CmzQQHcX.js","revision":"f9f54296"},{"url":"uk-BrIS26ft.js","revision":"b8ada6b5"},{"url":"units-0_dA3_9B.js","revision":"3bc85445"},{"url":"units-editor-Bx0m4Y3G.js","revision":"2960d289"},{"url":"valyrian-D9M0lmSE.js","revision":"85652a95"},{"url":"vi-BsJA_mdD.js","revision":"cb4ea0e4"},{"url":"vietnamese-AS0L6Pup.js","revision":"28dbd7c2"},{"url":"view-3d-COopTNGn.js","revision":"973b00a7"},{"url":"view-3d-renderer-Dz3zJVG-.js","revision":"01e50132"},{"url":"viewport-CfsP9UXS.js","revision":"7f81ff51"},{"url":"welsh-pd-h2EuP.js","revision":"20987e72"},{"url":"world-B1hJAMmt.js","revision":"f9a8e11d"},{"url":"world-configurator-BYmmpmvg.js","revision":"7e36c485"},{"url":"wrap-tool-jdpAK_Zk.js","revision":"d71f0144"},{"url":"zh-DDQIRi7D.js","revision":"95cd11d0"},{"url":"zh-TW-Uv3GZMER.js","revision":"ec130efb"},{"url":"zones-editor-DNbw6twa.js","revision":"6e8f8dc4"},{"url":"zoom-DYqaWXND.js","revision":"7b956c89"},{"url":"zulu-B88gNMnP.js","revision":"3fcc2824"}] || []);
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
