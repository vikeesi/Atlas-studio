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
precache.addToCacheList([{"url":"Advanced-options-DxeUOEDW.js","revision":"c690a202"},{"url":"Assistant-EyBgn0Wh.js","revision":"0718772c"},{"url":"Battle-Simulator-i-FHamqd.js","revision":"91b73757"},{"url":"Changelog-CsgDNQIN.js","revision":"fe936f79"},{"url":"Chronicle-BvRaB1Iz.js","revision":"65377401"},{"url":"Coastline-Editor-Bm7KFlWw.js","revision":"974602d0"},{"url":"Culture-sets-oduH_LM7.js","revision":"064f8faa"},{"url":"Culture-types-7rOSwQCu.js","revision":"9e7c81d9"},{"url":"Data-import-BS4L0z5R.js","revision":"42b1cf01"},{"url":"Dependencies-CNvYzxcl.js","revision":"b42a8bc5"},{"url":"Development-BN-b-y2l.js","revision":"ee55bc15"},{"url":"Dropbox-sdk.min-UGaBgXJl.js","revision":"662a9b2a"},{"url":"Economy-CnoDJDYl.js","revision":"19d89eda"},{"url":"Emblems-CwG4W3zg.js","revision":"d09743e1"},{"url":"GIS-data-export-BC98XCp8.js","revision":"a0decc22"},{"url":"Geographical-Features-Overview-CdHvki_h.js","revision":"81fba08e"},{"url":"Goods-spread-functions-CsPG_hhz.js","revision":"264f297b"},{"url":"Heightmap-customization-X4HE1tRU.js","revision":"c28b525c"},{"url":"Heightmap-image-overlay-DrFCjdsw.js","revision":"7d01eb38"},{"url":"Heightmap-template-editor-Dy3ZRcdZ.js","revision":"1fd8642f"},{"url":"Home-BX1PZHZx.js","revision":"b0d00169"},{"url":"Hotkeys-BR6peWmv.js","revision":"38155e9f"},{"url":"Icons-BkM6eRZn.js","revision":"bf9cb478"},{"url":"Install-with-Nix-DyyKMmMl.js","revision":"2a9164a2"},{"url":"Journeys-CYRbQVdj.js","revision":"623b0f17"},{"url":"Knowledge Base-DnfJUcEc.js","revision":"488d55de"},{"url":"Map-embellishments-Ds6n3Van.js","revision":"fa7c2f5e"},{"url":"Markers-PNqdas2L.js","revision":"bbb34abc"},{"url":"Military-Forces-DaSHZxiS.js","revision":"24d067d1"},{"url":"Names-D300BMUI.js","revision":"8369baaa"},{"url":"Ollama-text-generation-DP-WeU7w.js","revision":"b66b6c62"},{"url":"Omnibar-xZanHWOb.js","revision":"66fbe327"},{"url":"Performance-settings-DguNxvMG.js","revision":"5190a498"},{"url":"Policy-CQh8hApH.js","revision":"370f3c8f"},{"url":"Q_A-cMf8M3Gq.js","revision":"3edca12e"},{"url":"Quick-Start-Tutorial-BrewJwqQ.js","revision":"6a4e65e8"},{"url":"Reporting-bugs-and-ideas-CJDEmQvV.js","revision":"205507ae"},{"url":"River-Editor-DOlQCgfO.js","revision":"668a799d"},{"url":"Run-FMG-locally-DCjn9mNi.js","revision":"0677e9d0"},{"url":"Scale-and-distance-asbAKBP5.js","revision":"bd902a4f"},{"url":"URL-parameters-Bbj7Po6E.js","revision":"69bcd904"},{"url":"User-Interface-BBvNuQjL.js","revision":"adde9fe4"},{"url":"Working-offline-BjcPaP9y.js","revision":"0f8eb060"},{"url":"Wrap-Tool-CvixOv1C.js","revision":"db37eaea"},{"url":"_Footer-CoCNk46l.js","revision":"6bcf9a6f"},{"url":"added-labels-BmcSBFe7.js","revision":"83b1f712"},{"url":"af-B0mdRbfU.js","revision":"ebd8e9fb"},{"url":"ai-generator-QbAo29EO.js","revision":"6d7a8b49"},{"url":"amazigh-c2ePpwi2.js","revision":"b91f4956"},{"url":"annex-mode-B7wi9nnD.js","revision":"7500fa1d"},{"url":"app-CrjOgon3.css","revision":"81035c46"},{"url":"app-DRmOO4AP.js","revision":"8774db2c"},{"url":"app-offer-CvUfOaid.js","revision":"931cd6b6"},{"url":"arabic-_qk2vfJW.js","revision":"5559882f"},{"url":"arachnid-CH_Qq1Ln.js","revision":"f75501b9"},{"url":"armenian-DAihfwDo.js","revision":"3ce336c1"},{"url":"assistant-DtHXg8Cz.js","revision":"3adf2b73"},{"url":"atlas-library.js","revision":"a938a56d"},{"url":"auralis.html","revision":"85bad11e"},{"url":"auto-update-BbaruVOx.js","revision":"3d02e8b2"},{"url":"axis-ChvWZg1j.js","revision":"6100f9ad"},{"url":"basque-BL33kQf_.js","revision":"665b12c5"},{"url":"battle-screen-Czd4a4US.js","revision":"d26c79dd"},{"url":"battle-site-7WDNBrlX.js","revision":"883fead5"},{"url":"be-WwqaJlNy.js","revision":"f5dcf430"},{"url":"bg-x48OQC7t.js","revision":"abd8830f"},{"url":"biomes-editor-CvigTnCQ.js","revision":"fa922d1b"},{"url":"biomes-generator-CYE_poPH.js","revision":"a301a60d"},{"url":"bn-DthxJa1Z.js","revision":"4529f4c1"},{"url":"browser-saves-BTPJiafo.js","revision":"01890381"},{"url":"brush-circle-CHuc0L-C.js","revision":"847297ca"},{"url":"brush-utils-B5xtY9tr.js","revision":"da893237"},{"url":"burg-creator-zTgqWBdM.js","revision":"52445862"},{"url":"burg-economy-overview-z-dIQ_Ub.js","revision":"99653068"},{"url":"burg-editor-BZwwTzD2.js","revision":"aa0f1e91"},{"url":"burg-group-editor-P8OVGyqo.js","revision":"76e3f4ff"},{"url":"burgs-overview-UIZUwFa2.js","revision":"2a2479d0"},{"url":"cantonese-Bq1aM6JU.js","revision":"920bb49b"},{"url":"canvas-DpjnyFvC.js","revision":"217f238e"},{"url":"castillian-BwhjOxFc.js","revision":"f2551a83"},{"url":"celestial-t8rfiTuy.js","revision":"86222fa7"},{"url":"cell-info-BVYcvvH4.js","revision":"1ad2f680"},{"url":"charges-XaoNl-VI.js","revision":"70b970c3"},{"url":"charts-overview-uhTP1KQD.js","revision":"a89304ff"},{"url":"chinese-DocAyhvZ.js","revision":"f4c2fc20"},{"url":"chronicle-BjgQeRhj.js","revision":"7d7e0788"},{"url":"chronicle-record-editor-BZZLQfeH.js","revision":"f1d1d1e5"},{"url":"cloud-BTvVEaqL.js","revision":"f72bdbad"},{"url":"coastline-editor-Fma1wBcy.js","revision":"68647ea6"},{"url":"color-picker-nzOAAQyN.js","revision":"780af1f3"},{"url":"color-utils-FfZ2RT_a.js","revision":"c2bd3e1a"},{"url":"compare-prices-BB8w3FHc.js","revision":"1e78b66d"},{"url":"configuration-B0gI0wBd.js","revision":"b6d39c04"},{"url":"connection-C2u-zSZp.js","revision":"c3a477fc"},{"url":"constant-CUk6ox2a.js","revision":"1abf13b6"},{"url":"context-menu-qnOk7Y4b.js","revision":"2df2b778"},{"url":"control-points-CgvO-uY_.js","revision":"9c36ac74"},{"url":"controllers-Cnd5CVVS.js","revision":"82960ed8"},{"url":"controls-D9cb5H-O.js","revision":"834d5877"},{"url":"cs-htmWZ3kH.js","revision":"e6a00e03"},{"url":"csv-D6ywKtah.js","revision":"70bc88b3"},{"url":"csv-upload-SKw1030K.js","revision":"337a4966"},{"url":"cultures-editor-BY3w8Haq.js","revision":"35ede5e9"},{"url":"da-BFIexOcx.js","revision":"21c8bfbd"},{"url":"dark-elven-C8CIGdUc.js","revision":"f2a097c7"},{"url":"data-model-BpENbEbv.js","revision":"1458dc29"},{"url":"de-B4V68dJa.js","revision":"696a8950"},{"url":"development-editor-CiMDqiBo.js","revision":"79d123fd"},{"url":"development-overlay-R6WaW2cX.js","revision":"0fa67f35"},{"url":"development-view-BUPqPnVc.js","revision":"d3019509"},{"url":"dialog-BhMGwxVZ.js","revision":"52bd3d50"},{"url":"diplomacy-CH6rVchX.js","revision":"96666d39"},{"url":"diplomacy-editor-B3j76Zqm.js","revision":"16bd279d"},{"url":"diplomacy-overview-ZGXX-1AW.js","revision":"acc6a435"},{"url":"divisions-yddbEqou.js","revision":"c211cf51"},{"url":"dothraki-DXp_MqGh.js","revision":"68158dd5"},{"url":"dovahzul-ZZRJF9Jb.js","revision":"d450175a"},{"url":"drag-DBsoJCzI.js","revision":"3699a3c8"},{"url":"draw-heightmap-BmLVYfWA.js","revision":"073795fa"},{"url":"drawability-DMZKNVkc.js","revision":"5007c9dc"},{"url":"dropbox.html","revision":"f77bfd7c"},{"url":"dutch-CT0ZZ0qs.js","revision":"36653e6b"},{"url":"dwarven-BT3kr8Tc.js","revision":"695ed1a0"},{"url":"economy-overview-BIY5RXoq.js","revision":"8331f845"},{"url":"economy-view-BkOHm9vK.js","revision":"3b9feeb2"},{"url":"effects-BD8bgmzZ.js","revision":"d4b6c8e1"},{"url":"egyptian-DmQGSTN6.js","revision":"ffaa3229"},{"url":"el-D-qfpFen.js","revision":"3c2c15a4"},{"url":"elevation-profile-BPiEE_hR.js","revision":"25911e2b"},{"url":"emblem-image-CldCfJVu.js","revision":"cd24aa2c"},{"url":"emblems-editor-CnOu99Sf.js","revision":"d5214fad"},{"url":"english-am4XVhGu.js","revision":"dab1b4fd"},{"url":"environment-BDBII_BV.js","revision":"b689f5f0"},{"url":"eras-editor-CzOlcGVX.js","revision":"a3517ce8"},{"url":"es-BjLVLrRh.js","revision":"d8b4a958"},{"url":"ethiopic-BOKJr-7v.js","revision":"2649aec7"},{"url":"export-4o4jRJOr.js","revision":"82135600"},{"url":"export-json-DaUq2cRX.js","revision":"ee092253"},{"url":"features-overview-Cbdt7TbU.js","revision":"919cde68"},{"url":"file-name-B95gRTjS.js","revision":"b656d430"},{"url":"finnic-DEqUWNyf.js","revision":"8a759fe2"},{"url":"fonts-B0tSQBKz.js","revision":"98e07813"},{"url":"fr-DCT4As_l.js","revision":"65d28cb5"},{"url":"french-uYnEWd5J.js","revision":"df9d538b"},{"url":"gaelic-xbI4A4HB.js","revision":"411717b2"},{"url":"gaulish-CVAUI7B9.js","revision":"d311797c"},{"url":"georgian-nqDdSGPc.js","revision":"653396a5"},{"url":"german-DqXUUn2s.js","revision":"30651d9b"},{"url":"giant-DqZg2H_y.js","revision":"270403fe"},{"url":"gifenc-DhA5Jr1n.js","revision":"63236564"},{"url":"gnome-ChitPYo2.js","revision":"3b9fde00"},{"url":"goblin-Or2MnIUt.js","revision":"13b400a2"},{"url":"good-editor-BABTs132.js","revision":"0a1caefd"},{"url":"goods-distribution-editor-EiSEyBef.js","revision":"d01a5740"},{"url":"goods-editor-CFAZ-3mK.js","revision":"c13a59fe"},{"url":"gothic-xWttlWi0.js","revision":"95a2c0d6"},{"url":"graph-override-BSkrOnXR.js","revision":"d7a5d2e4"},{"url":"greek-9WjB2XFM.js","revision":"e336521f"},{"url":"halfling-C3kHGh9U.js","revision":"2d137b42"},{"url":"hawaiian-C6BMCrKP.js","revision":"47c43ebe"},{"url":"header-BbMfhoGr.jpg","revision":"d1d09829"},{"url":"heightmap-editor-DhgknlGl.js","revision":"8bb161da"},{"url":"heightmap-generator-dWZuaJKx.js","revision":"d1fa671a"},{"url":"heightmap-selection-DCt3T95i.js","revision":"73869dad"},{"url":"heightmaps/africa-centric.png","revision":"5983b84f"},{"url":"heightmaps/arabia.png","revision":"60e4b200"},{"url":"heightmaps/atlantics.png","revision":"297ee191"},{"url":"heightmaps/britain.png","revision":"184d3e92"},{"url":"heightmaps/caribbean.png","revision":"e3a7f190"},{"url":"heightmaps/east-asia.png","revision":"7a7cc7e1"},{"url":"heightmaps/eurasia.png","revision":"b39d203b"},{"url":"heightmaps/europe-accented.png","revision":"e83ef22a"},{"url":"heightmaps/europe-and-central-asia.png","revision":"a78319b6"},{"url":"heightmaps/europe-central.png","revision":"28f7f5f5"},{"url":"heightmaps/europe-north.png","revision":"5c75687a"},{"url":"heightmaps/europe.png","revision":"7f7debbe"},{"url":"heightmaps/greenland.png","revision":"403c79ec"},{"url":"heightmaps/hellenica.png","revision":"a26c47fe"},{"url":"heightmaps/iceland.png","revision":"9e6b3932"},{"url":"heightmaps/import-rules.txt","revision":"717d7d5b"},{"url":"heightmaps/indian-ocean.png","revision":"0fde55cb"},{"url":"heightmaps/mediterranean-sea.png","revision":"da56ae5f"},{"url":"heightmaps/middle-east.png","revision":"f7764042"},{"url":"heightmaps/north-america.png","revision":"a34787a2"},{"url":"heightmaps/us-centric.png","revision":"8f491da6"},{"url":"heightmaps/us-mainland.png","revision":"4d5b9521"},{"url":"heightmaps/world-from-pacific.png","revision":"64a9b798"},{"url":"heightmaps/world.png","revision":"71e82ef4"},{"url":"hi-i-duXzFf.js","revision":"40fe2d1e"},{"url":"hierarchy-tree-BjFice1u.js","revision":"b0ef1572"},{"url":"highlight-FaANJCaI.js","revision":"1c46c9a9"},{"url":"highlighting-D4PMQfYg.js","revision":"8d534c80"},{"url":"hindustani-DLk4vBWU.js","revision":"71945cb9"},{"url":"hu-DibUPmq5.js","revision":"aa93f1e6"},{"url":"human-generic-BsLZEjTk.js","revision":"46e3e810"},{"url":"hungarian-BbhjvegS.js","revision":"588cffdf"},{"url":"ice-editor-eHkFY3FO.js","revision":"3d6eca33"},{"url":"ice-generator-D4Q_pEpK.js","revision":"32f68503"},{"url":"icon-picker-BZBLcFhD.js","revision":"a5841a97"},{"url":"icons-archive-B-vmEg7b.js","revision":"e549bf55"},{"url":"icons-burgs-atlas-DLO2mD1F.js","revision":"a20352a1"},{"url":"icons-burgs-illustrated-Bn2vbxRI.js","revision":"e86821fd"},{"url":"icons-burgs-watabou-BOBteazN.js","revision":"507026df"},{"url":"icons-charges-agriculture-BkSBg_f6.js","revision":"19f0d99f"},{"url":"icons-charges-architecture-B6c1gnbZ.js","revision":"0777f472"},{"url":"icons-charges-arms-MHy39wx7.js","revision":"f08258d1"},{"url":"icons-charges-beastHeads-nljepei1.js","revision":"0ea79c2c"},{"url":"icons-charges-beasts-BJIBbmh6.js","revision":"dd66b3a1"},{"url":"icons-charges-birds-BR1O6XNf.js","revision":"2d1a4c38"},{"url":"icons-charges-bodyparts-Bek01AVe.js","revision":"904e8f73"},{"url":"icons-charges-bugs-wwzDs9Zt.js","revision":"10044536"},{"url":"icons-charges-conventional-B1h0IKUV.js","revision":"4f7f02bd"},{"url":"icons-charges-crosses-DvoLrs4k.js","revision":"74995521"},{"url":"icons-charges-fantastic-CPjyu_wB.js","revision":"977b3991"},{"url":"icons-charges-fishes-i_9RlJZd.js","revision":"93f208a7"},{"url":"icons-charges-miscellaneous-aiWaz9Fc.js","revision":"0f6c6f47"},{"url":"icons-charges-molluscs-C1P6pZ7O.js","revision":"eb03a9e9"},{"url":"icons-charges-ornaments-BIVHdTrq.js","revision":"a0b6e89f"},{"url":"icons-charges-people-CCNS8tEr.js","revision":"2a6917cf"},{"url":"icons-charges-plants-COpZoa6_.js","revision":"69a07de3"},{"url":"icons-charges-reptiles-BuoBB69G.js","revision":"dbb20fff"},{"url":"icons-charges-seafaring-BeYFjgok.js","revision":"ee8f3c0f"},{"url":"icons-charges-tools-D6ZR0Kb1.js","revision":"5e3b0920"},{"url":"icons-goods-BaT7RnvY.js","revision":"8859bbc5"},{"url":"icons-ports-C3vqFXcU.js","revision":"5e981a40"},{"url":"icons-relief-colored-Buf_LRYD.js","revision":"26502bc4"},{"url":"icons-relief-gray-DOBSOXRD.js","revision":"bb498b0d"},{"url":"icons-relief-illustrated-Cgy8warU.js","revision":"87f49af5"},{"url":"icons-relief-simple-Z6-zpwYe.js","revision":"fc9df39d"},{"url":"icons-relief-stickers-DJ9Ev8_D.js","revision":"97c104c2"},{"url":"id-DJzasgNv.js","revision":"02c0a807"},{"url":"images/Discord.png","revision":"c286fac8"},{"url":"images/Facebook.png","revision":"d8f6fd63"},{"url":"images/Pinterest.png","revision":"8180482a"},{"url":"images/Reddit.png","revision":"1d9fb4c9"},{"url":"images/Twitter.png","revision":"3d4be405"},{"url":"images/icons/favicon-16x16.png","revision":"ef1dc52c"},{"url":"images/icons/favicon-32x32.png","revision":"85b2ed24"},{"url":"images/icons/icon_x512.png","revision":"96db41ec"},{"url":"images/icons/maskable_icon_x128.png","revision":"43deca06"},{"url":"images/icons/maskable_icon_x192.png","revision":"8df7457d"},{"url":"images/icons/maskable_icon_x384.png","revision":"29269c99"},{"url":"images/icons/maskable_icon_x512.png","revision":"a4549048"},{"url":"images/kiwiroo.png","revision":"61f54115"},{"url":"images/markers/ship.svg","revision":"2ab0488f"},{"url":"images/markers/wagon.svg","revision":"b886e64e"},{"url":"images/pattern1.png","revision":"5bed361c"},{"url":"images/pattern2.png","revision":"f0940ccd"},{"url":"images/pattern3.png","revision":"e17a59c5"},{"url":"images/pattern4.png","revision":"4c29905f"},{"url":"images/pattern5.png","revision":"27767e4b"},{"url":"images/pattern6.png","revision":"54e9be30"},{"url":"images/preview.png","revision":"d30e01fe"},{"url":"images/style-presets/ancient.avif","revision":"1f8ce67c"},{"url":"images/style-presets/atlas.avif","revision":"8c4871c4"},{"url":"images/style-presets/cinderwood.avif","revision":"c24dd37c"},{"url":"images/style-presets/clean.avif","revision":"c4cccc45"},{"url":"images/style-presets/cyberpunk.avif","revision":"48b0c56e"},{"url":"images/style-presets/darkSeas.avif","revision":"44b7954c"},{"url":"images/style-presets/default.avif","revision":"347a7e43"},{"url":"images/style-presets/frostbite.avif","revision":"bbbbaeef"},{"url":"images/style-presets/gloom.avif","revision":"0ab45eb3"},{"url":"images/style-presets/ink.avif","revision":"b622b205"},{"url":"images/style-presets/light.avif","revision":"7196d45a"},{"url":"images/style-presets/monochrome.avif","revision":"39b3cdd1"},{"url":"images/style-presets/night.avif","revision":"8d13e517"},{"url":"images/style-presets/pale.avif","revision":"6827632a"},{"url":"images/style-presets/watercolor.avif","revision":"e0c90db2"},{"url":"images/textures/antique-big.jpg","revision":"e018ce4b"},{"url":"images/textures/antique-small.jpg","revision":"18ebde80"},{"url":"images/textures/folded-paper-big.jpg","revision":"eb156d1b"},{"url":"images/textures/folded-paper-small.jpg","revision":"d4588330"},{"url":"images/textures/gray-paper.jpg","revision":"79d3e355"},{"url":"images/textures/iran-small.jpg","revision":"7a2c9c37"},{"url":"images/textures/marble-big.jpg","revision":"264f0ff8"},{"url":"images/textures/marble-blue-big.jpg","revision":"85017608"},{"url":"images/textures/marble-blue-small.jpg","revision":"7aa3717b"},{"url":"images/textures/marble-small.jpg","revision":"062aabd9"},{"url":"images/textures/mars-big.jpg","revision":"e835a07b"},{"url":"images/textures/mars-small.jpg","revision":"6cefbda7"},{"url":"images/textures/mauritania-small.jpg","revision":"8886930b"},{"url":"images/textures/mercury-big.jpg","revision":"1603b5c7"},{"url":"images/textures/mercury-small.jpg","revision":"334fbff6"},{"url":"images/textures/ocean.jpg","revision":"4fc82bfc"},{"url":"images/textures/pergamena-small.jpg","revision":"eeb50ab4"},{"url":"images/textures/plaster.jpg","revision":"0094ce95"},{"url":"images/textures/soiled-paper-vertical.png","revision":"0b33f76d"},{"url":"images/textures/soiled-paper.jpg","revision":"af3e72ba"},{"url":"images/textures/spain-small.jpg","revision":"c7fdf23d"},{"url":"images/textures/timbercut-big.jpg","revision":"1f009d0e"},{"url":"images/textures/timbercut-small.jpg","revision":"93c12f56"},{"url":"images/waves.png","revision":"d6665b72"},{"url":"images/whitecaps.png","revision":"02c85e61"},{"url":"index-DADq4tVh.js","revision":"37bf3f05"},{"url":"index-DzK-m6QN.css","revision":"0c18e1d8"},{"url":"index.html","revision":"d90a2d10"},{"url":"infernal-CpzGnCWh.js","revision":"c950c5d2"},{"url":"inuit-DtIBOKHY.js","revision":"c3e75f2a"},{"url":"iranian-Bftupqx9.js","revision":"134a33a8"},{"url":"iroquoian-CRb5Guy3.js","revision":"684ad703"},{"url":"islands.html","revision":"2af53e86"},{"url":"it-aKJvDKgD.js","revision":"621cf651"},{"url":"italian-DEAMQ2JN.js","revision":"7ca30f08"},{"url":"ja-CMdyT5qm.js","revision":"71a40819"},{"url":"japanese-VHLA14JE.js","revision":"a7db3588"},{"url":"journey-editor-CIz3ljS6.js","revision":"73d3767d"},{"url":"journey-travel-BjsSHgpZ.js","revision":"03f3f467"},{"url":"journeys-generator-BjFZd_jb.js","revision":"9440b363"},{"url":"journeys-overview-D0xCG73l.js","revision":"dd9f6dc6"},{"url":"jszip.min-DHI56sS5.js","revision":"550a01ac"},{"url":"karnataka-B98TjwrK.js","revision":"274962f5"},{"url":"khmer-B8PQvpAA.js","revision":"146d5303"},{"url":"ko-DO8k8SpD.js","revision":"fc063083"},{"url":"korean-D8bg2oPh.js","revision":"d43b6860"},{"url":"label-creator-DfvaF9Dh.js","revision":"5d3001d4"},{"url":"labels-editor-BAQPC3Z5.js","revision":"a0f49d27"},{"url":"labels-group-editor-BlQYNh8v.js","revision":"a935fba3"},{"url":"labels-overview-Bhh9CpQD.js","revision":"ac205079"},{"url":"lakes-editor-CSDD0o4m.js","revision":"054df204"},{"url":"layers-DeMo0Ct-.js","revision":"5490fabd"},{"url":"layers-order-Bq2Kdkm9.js","revision":"e3dc7da8"},{"url":"levantine-Eg_kP9p9.js","revision":"e7e8c283"},{"url":"limitation-picker-Be_hKTcZ.js","revision":"69995195"},{"url":"line-weights-DMXPYRDE.js","revision":"3eb2ea6e"},{"url":"linear-asdZ4baB.js","revision":"a7fb841b"},{"url":"lithuanian-UkEOwt_y.js","revision":"2bc17b60"},{"url":"load-BmZJ-6yY.js","revision":"211eb6f6"},{"url":"local-db-TeeI9UQv.js","revision":"63228df1"},{"url":"logger-mqc6L8RD.js","revision":"5e13678c"},{"url":"lore-editor-CyAugv0j.js","revision":"6fbb5f26"},{"url":"malay-Bes2ueEU.js","revision":"f54b9b27"},{"url":"manifest.webmanifest","revision":"217eb4dc"},{"url":"maori-Cr3MFa_F.js","revision":"ba0b56fa"},{"url":"map-brush-DWQpE1OP.js","revision":"b6fb08c3"},{"url":"map-history-CyiglsMP.js","revision":"d2696ea3"},{"url":"map-placement-C-x0-Mso.js","revision":"47be6e76"},{"url":"map-restoration-BvJvLjip.js","revision":"f210d52c"},{"url":"markdown-CKLBkj6p.js","revision":"d0c2a7d9"},{"url":"marker-creator-C6Rx-5NX.js","revision":"6490b29a"},{"url":"markers-editor-CEdCiVpE.js","revision":"b5e6bb95"},{"url":"markers-in-radius-DgWDa2zK.js","revision":"cc5c2df0"},{"url":"markers-overview-C58p1NUC.js","revision":"8c1549aa"},{"url":"markers-settings-D0HryJo5.js","revision":"d5ba3880"},{"url":"market-deals-overview-Cz90oGLE.js","revision":"78581e5c"},{"url":"market-overview-ufWshqZQ.js","revision":"9eab0c66"},{"url":"markets-overview-CX2IRTl4.js","revision":"68c75d5c"},{"url":"maya-DFS4x615.js","revision":"87f144f6"},{"url":"measurers-editor-CgiFzmj6.js","revision":"cdbcc0f7"},{"url":"measurers-generator-DazKvylb.js","revision":"b5a6a570"},{"url":"mesopotamian-BtU0q4MZ.js","revision":"4d14ac1a"},{"url":"military-generator-BHHzITW0.js","revision":"1f3e60b7"},{"url":"military-overview-C0qDL4Gi.js","revision":"7394859d"},{"url":"minimap-8QpDWZDs.js","revision":"6b080b62"},{"url":"mongolian-Db_uD1Pd.js","revision":"a196b9fc"},{"url":"nahuatl-NRIhwGpE.js","revision":"1c72bc22"},{"url":"name-concepts-B6wqJbI6.js","revision":"daa44d67"},{"url":"name-editor-BVhdbY9A.js","revision":"522365c1"},{"url":"name-patterns-DkQyZUMm.js","revision":"ded1f557"},{"url":"named-places-CvIQwNI1.js","revision":"23fba39b"},{"url":"namesbase-editor-DdW30QxX.js","revision":"fade0544"},{"url":"namesbase-file-DKvKgtX7.js","revision":"91485bab"},{"url":"namesbases-overview-49Nd4eMs.js","revision":"09753540"},{"url":"navajo-DvMswPZa.js","revision":"58a0b5cf"},{"url":"nigerian-Cxf9C-7C.js","revision":"287a9c60"},{"url":"nl-BOzhAioS.js","revision":"6fb1bfb6"},{"url":"node-utils-DZOQ1SIg.js","revision":"d7182fd7"},{"url":"nordic-DMryaDVM.js","revision":"1caae068"},{"url":"notes-B6K2rUPR.js","revision":"fec67a34"},{"url":"notes-editor-D6KvQcg3.js","revision":"1cc47d93"},{"url":"notes-editor-DVB7LGv8.css","revision":"f77202e3"},{"url":"notices-CaiwtXqv.js","revision":"e3cbf255"},{"url":"ojibwe-DX5MwWxl.js","revision":"4dc85898"},{"url":"omnibar-CQ5aGtTW.js","revision":"1b1b1d78"},{"url":"options-model-FOlTZ3ya.js","revision":"acb0b798"},{"url":"orc-B0wHelOd.js","revision":"3d865146"},{"url":"ordinaries-DXI0TOB4.js","revision":"79525c24"},{"url":"pack-CyBKcrr4.js","revision":"f082fa13"},{"url":"pack-generator-DTr_vOjb.js","revision":"d625e44a"},{"url":"packed-graph-CEB7xWqO.js","revision":"6e85a573"},{"url":"paint-editor-BcZrqyfF.js","revision":"53b95c82"},{"url":"phoenician-DFN-7zyl.js","revision":"a23e3dce"},{"url":"pictures-DgK-ZyAw.js","revision":"b885dea1"},{"url":"pl-bjduMq52.js","revision":"ce1afefc"},{"url":"platform-J14xOSC7.js","revision":"46dcb37a"},{"url":"polish-BjFGMoBO.js","revision":"a19b064c"},{"url":"portuguese-CdQaDd0V.js","revision":"e972ca8f"},{"url":"production-chains-Bi-88W19.js","revision":"ea7a6da4"},{"url":"production-generator-ZnBFEpiS.js","revision":"8ed0cbd3"},{"url":"prosperity-BMmDuRHh.js","revision":"a80b7130"},{"url":"provinces-editor-DSMdLUca.js","revision":"ddb89b1e"},{"url":"provinces-regeneration-Du84iDlh.js","revision":"036c51b3"},{"url":"pt-BR-DqRZDGzT.js","revision":"fea7e42c"},{"url":"pt-V5enaLd6.js","revision":"c75fc8c8"},{"url":"quechua-DU_q_pfM.js","revision":"f8271c51"},{"url":"quenya-Cm50K4zR.js","revision":"db5db41c"},{"url":"regiment-editor-ChlUyooy.js","revision":"b804c020"},{"url":"regiments-overview-CIsIR63F.js","revision":"2d76d5c2"},{"url":"registry-CwrTqJ86.js","revision":"f6d60ff3"},{"url":"release-notes-DPFdqMGm.js","revision":"53ee4dd4"},{"url":"relief-editor-As9Lf7Tt.js","revision":"7d82fc9a"},{"url":"relief-pool-editor-DCs0Bik1.js","revision":"58eeecb9"},{"url":"relief-previews-BGITTdrz.js","revision":"44d11a94"},{"url":"relief-rules-editor-BerPbCkp.js","revision":"8531b4d1"},{"url":"religions-editor-sWV5SWxO.js","revision":"53418fa3"},{"url":"reveal-b4j-R1Pe.js","revision":"8c50ab70"},{"url":"river-auto-creator-Db1mxaGO.js","revision":"54dc9c4c"},{"url":"river-creator-DwziRiVX.js","revision":"81ac8dea"},{"url":"river-editor-B0m9uINq.js","revision":"a5cf3fa4"},{"url":"river-groups-editor-DtB7fAkx.js","revision":"c323e014"},{"url":"rivers-overview-D8OXgXkQ.js","revision":"cc6766fe"},{"url":"ro-CNpKA3m1.js","revision":"25645010"},{"url":"robotic-SFESCask.js","revision":"77ebcdf0"},{"url":"rolldown-runtime-COiEfhsA.js","revision":"174e7e98"},{"url":"roman-Dl3-qdct.js","revision":"b2ef66a3"},{"url":"romanian-CvyQx7M5.js","revision":"dd7e7801"},{"url":"route-creator-GNzbaye8.js","revision":"95d99ee3"},{"url":"route-editor-Ckaxk2cG.js","revision":"caeafb59"},{"url":"route-groups-editor-Cy-hxf3w.js","revision":"51f953d9"},{"url":"routes-overview-DoAhsRtY.js","revision":"f8d5949a"},{"url":"ru-CeNshJR0.js","revision":"3dc4bbee"},{"url":"ruthenian-DVbEpwbm.js","revision":"3c8999f4"},{"url":"sanskrit-D6AhU7Je.js","revision":"720b45d7"},{"url":"schema-form-DsxRnD--.js","revision":"14e49be9"},{"url":"serbian-DG64XugW.js","revision":"e12092f8"},{"url":"serpents-CUe5QSHC.js","revision":"5e62deed"},{"url":"services-CJ8gx4u9.js","revision":"a8ffea53"},{"url":"shields-QQIBRbRT.js","revision":"20fc9de2"},{"url":"sindarin-CerLJCxp.js","revision":"9839abd6"},{"url":"siouan-cLBytvFv.js","revision":"3a82eed9"},{"url":"songhai-BMXsMwc3.js","revision":"f90c5359"},{"url":"sortable-list-CtKfXTcG.js","revision":"7d2160da"},{"url":"sortable-list-z9wS_2BE.css","revision":"597f47cc"},{"url":"stability-CTOT0tCA.js","revision":"31f53194"},{"url":"stability-overview-Bnr2kmOi.js","revision":"3dc0e05c"},{"url":"state-B2hBYDzv.js","revision":"566a1269"},{"url":"state-budget-editor-D7ACzKeD.js","revision":"e3697024"},{"url":"states-editor-owUZeAaJ.js","revision":"01395423"},{"url":"stratify-CGdiYggi.js","revision":"171bdc70"},{"url":"style-D1SvhLfD.js","revision":"e1c8f222"},{"url":"style-preset-lyAy2_a_.js","revision":"0e75be4c"},{"url":"style-presets-9sjEmkda.js","revision":"03a0b5e5"},{"url":"style-reference-CPhUpwsh.js","revision":"1115eff0"},{"url":"style-writer-BdR0bwVD.js","revision":"df121121"},{"url":"styles-DHhDjytp.js","revision":"d5a5c063"},{"url":"styles/ancient.json","revision":"d7665409"},{"url":"styles/atlas.json","revision":"96de5274"},{"url":"styles/cinderwood.json","revision":"93dc4b67"},{"url":"styles/clean.json","revision":"ad65ab22"},{"url":"styles/cyberpunk.json","revision":"95917ea3"},{"url":"styles/darkSeas.json","revision":"bc50288a"},{"url":"styles/frostbite.json","revision":"18bc213e"},{"url":"styles/gloom.json","revision":"373b3ad4"},{"url":"styles/ink.json","revision":"5549e625"},{"url":"styles/light.json","revision":"9ba5cb9f"},{"url":"styles/monochrome.json","revision":"724d3ede"},{"url":"styles/night.json","revision":"e9310c6b"},{"url":"styles/pale.json","revision":"fa2fc1b8"},{"url":"styles/watercolor.json","revision":"b68f22fb"},{"url":"submap-tool-BruOWzom.js","revision":"7b09199a"},{"url":"sv-eG-44alu.js","revision":"f41d0bdb"},{"url":"swahili-CMkjf-iY.js","revision":"19267117"},{"url":"tagalog-BQYEhpnz.js","revision":"10f68ef8"},{"url":"temperature-generator-BCO28-r_.js","revision":"b5dfdc56"},{"url":"temperature-graph-CpBWoLfx.js","revision":"66efbb06"},{"url":"textures-B6J2ibYU.js","revision":"c82600f9"},{"url":"th-CXSIXvbL.js","revision":"c9e9a002"},{"url":"thai-Dc-MInHt.js","revision":"3d2c92b6"},{"url":"tibetan-Y7wmsvJA.js","revision":"e3b316e5"},{"url":"tinctures-CsgIeV6I.js","revision":"f7c1cb15"},{"url":"tooltips-Bd4dNrV3.js","revision":"c49497f9"},{"url":"tr-DRC-wB66.js","revision":"7611c652"},{"url":"trade-animation-editor-C0J3I6Hq.js","revision":"5e2114fd"},{"url":"trade-details-GnZnzF_B.js","revision":"4f6b8bbd"},{"url":"transform-tool-DC-T744z.js","revision":"8c6747fa"},{"url":"transport-editor-ClNpHagZ.js","revision":"bda200b5"},{"url":"turkic-Dt2A9waJ.js","revision":"980fb6ac"},{"url":"turkish-BTPbpNHY.js","revision":"e974aaca"},{"url":"ui-tour-CWXCubYt.css","revision":"ff1934a5"},{"url":"ui-tour-rE1sL2wr.js","revision":"355e308e"},{"url":"uk-BrIS26ft.js","revision":"b8ada6b5"},{"url":"units-editor-D1MWwbmO.js","revision":"2e091720"},{"url":"units-hW4U0Vfw.js","revision":"b1e7d589"},{"url":"valyrian-D9M0lmSE.js","revision":"85652a95"},{"url":"vi-BsJA_mdD.js","revision":"cb4ea0e4"},{"url":"vietnamese-AS0L6Pup.js","revision":"28dbd7c2"},{"url":"view-3d-Dzor5AI9.js","revision":"89d0dcd9"},{"url":"view-3d-renderer-BfEa8c-Y.js","revision":"75278060"},{"url":"viewport-CfsP9UXS.js","revision":"7f81ff51"},{"url":"welsh-pd-h2EuP.js","revision":"20987e72"},{"url":"world-B4sVN7Ns.js","revision":"f3373347"},{"url":"world-configurator-CK9Tgi9D.js","revision":"e43e8ae9"},{"url":"wrap-tool-BiB8a7ke.js","revision":"7caf84bb"},{"url":"zh-DDQIRi7D.js","revision":"95cd11d0"},{"url":"zh-TW-Uv3GZMER.js","revision":"ec130efb"},{"url":"zones-editor-BHgIGOIR.js","revision":"b2bfa593"},{"url":"zoom-NIfKrNeQ.js","revision":"7c27837d"},{"url":"zulu-B88gNMnP.js","revision":"3fcc2824"}] || []);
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
