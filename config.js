// Canlı Atlas: GERÇEK sunucu ayarı. Kendi sitende (Netlify, Cloudflare Pages, GitHub Pages vb.) yayınlarken
// uygulama klasöründeki config.js yerine bu dosyayı config.js adıyla koy.
// Claude içindeki yayın sayfası dış sunuculara bağlanamaz, orada demo ayarı (demo:true) kalır.
// Buraya yalnızca "publishable" (genel) anahtar yazılır. Secret key veya service_role ASLA yazılmaz.
window.ATLAS_CFG={
 url:'https://smrqcmvhcuyqafojxosc.supabase.co',
 key:'sb_publishable_1xr1Olprbag5pt6BQiDpKQ_znImoaUd',
 demo:false,             // gerçek hesaplar
 gating:false,           // true olunca ücretsiz plan freeYears ile sınırlanır (3. adım)
 freeYears:[1453],
 freeFeatures:[],
 redirect:'',            // boşsa sayfanın kendi adresi; Supabase > Authentication > URL Configuration içinde izinli olmalı
 consent:true,           // kayıtta gizlilik/koşul onay kutusu
 privacyUrl:'',          // yayından önce doldurulacak
 termsUrl:''             // yayından önce doldurulacak
};
