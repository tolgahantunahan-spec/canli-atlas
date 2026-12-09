// Yalnızca 8 Aralık 2026'da kaynak sayfası açılıp karşılaştırılan bilgiler burada durur.
const S={y1881:'https://www.wikiwand.com/en/1881',y1300:'https://en.wikipedia.org/wiki/1300',
 brit:'https://www.britannica.com/biography/Kemal-Ataturk',ktb:'https://www.ktb.gov.tr/EN-118282/ataturk-mustafa-kemal.html',
 osm:'https://wikiwand.com/en/articles/Ottoman_Sultan',sel:'https://en.wikipedia.org/wiki/List_of_sultans_of_the_Seljuk_Empire',
 rum:'https://en.wikipedia.org/wiki/List_of_Seljuk_sultans_of_Rum',mon:'https://en.wikipedia.org/wiki/List_of_Mongol_rulers',
 mug:'https://wikiwand.com/en/articles/List_of_emperors_of_the_Mughal_Empire',tur:'https://en.wikipedia.org/wiki/List_of_presidents_of_Turkey'};
// kategori|Türkçe|English   (w savaş, a antlaşma, p siyaset, e ekonomi, c bilim ve kültür, d doğum, x ölüm)
window.YEARS={
1300:{src:S.y1300,items:`w|Fransa, Flandre'ı işgal etti; mayıs sonunda denetimi aldı.|France invaded Flanders and controlled it by late May.
w|İngiltere Kralı I. Edward İskoçya seferine çıktı (haziran–ağustos).|Edward I of England campaigned in Scotland (June–August).
w|Gazan Han Şam'ın fethini tamamladı (ocak); aralıkta yeniden Suriye'ye yürüdü.|Ghazan completed the conquest of Damascus (January) and marched on Syria again in December.
a|İngiltere ile İskoçya arasında Dumfries ateşkesi (30 Ekim).|Truce of Dumfries between England and Scotland (30 October).
p|II. Wenceslaus Polonya kralı olarak taç giydi.|Wenceslaus II was crowned King of Poland.
p|İngiliz parlamentosu Magna Carta'ya ek maddeleri onayladı.|English parliament approved additions to Magna Carta.
e|Bilbao, belediye beratıyla kuruldu (15 Haziran).|Bilbao was founded by charter (15 June).
c|Papa VIII. Bonifacius ilk Jübile (Kutsal Yıl) ilan etti.|Pope Boniface VIII proclaimed the first Jubilee.
c|Finlandiya'da Turku Katedrali kutsandı.|Turku Cathedral was consecrated.
d|Besteci ve şair Guillaume de Machaut.|Composer and poet Guillaume de Machaut.
x|Vietnamlı komutan Trần Hưng Đạo.|Vietnamese commander Trần Hưng Đạo.
x|İtalyan şair Guido Cavalcanti.|Italian poet Guido Cavalcanti.`},
1881:{src:S.y1881,items:`w|Rusya, Göktepe kuşatmasında Türkmenleri yendi (ocak).|Russia defeated the Turkmens at Geok Tepe (January).
w|Pasifik Savaşı: Şili, Lima'yı aldı (ocak).|War of the Pacific: Chile took Lima (January).
w|Birinci Boer Savaşı sona erdi (mart).|The First Boer War ended (March).
a|Saint Petersburg Antlaşması: İli havzasının doğusu Çin'e geri verildi.|Treaty of Saint Petersburg returned eastern Ili to China.
a|Şili–Arjantin sınır antlaşması.|Chile–Argentina boundary treaty.
a|Pretoria Sözleşmesi Boer–İngiliz savaşını resmen bitirdi.|The Pretoria Convention formally ended the Boer war.
p|Rus Çarı II. Aleksandr suikastla öldürüldü (13 Mart).|Tsar Alexander II was assassinated (13 March).
p|ABD Başkanı Garfield vuruldu, eylülde öldü.|US President Garfield was shot and died in September.
e|Kanada Pasifik Demiryolu şirketi kuruldu.|The Canadian Pacific Railway was incorporated.
c|Carlos Finlay, sarıhummayı sivrisineğin taşıdığını öne sürdü.|Carlos Finlay proposed that mosquitoes carry yellow fever.
c|İngiltere'de Godalming sokakları elektrikle aydınlatıldı.|Godalming lit its streets with electricity.
c|Pinokyo'nun ilk bölümü yayımlandı.|The first episode of Pinocchio appeared.
d|Mustafa Kemal Atatürk, Selanik.|Mustafa Kemal Atatürk, Salonika.
d|Balerin Anna Pavlova.|Ballerina Anna Pavlova.
d|Yazar Stefan Zweig.|Writer Stefan Zweig.
x|Romancı Dostoyevski (9 Şubat).|Novelist Dostoyevsky (9 February).
x|Besteci Mussorgski.|Composer Mussorgsky.`}};
// Ayrıntılı kişi kartları (anahtar: İngilizce ad)
window.DETAILS={'Mustafa Kemal Atatürk':{x:22.94,y:40.64,src:[['Britannica',S.brit],['T.C. Kültür ve Turizm Bakanlığı',S.ktb]],
 tr:['Doğum: 1881, Selanik. Kesin gün belli değil; kaynaklar farklı gün veriyor.','Eğitim: Manastır Askerî İdadisi, İstanbul Harp Okulu (1902), Kurmay okulu (1905).','1915: Çanakkale cephesi.','1920: TBMM açıldı (23 Nisan).','1921–1922: Sakarya zaferi ve Büyük Taarruz.','1923: Cumhuriyet ilan edildi (29 Ekim); ilk cumhurbaşkanı.','1924–1928: Halifeliğin kaldırılması, eğitimin birleştirilmesi, yeni Türk alfabesi.','1934: Atatürk soyadı verildi.','Ölüm: 10 Kasım 1938, İstanbul. 1953\'te Anıtkabir\'e taşındı.'],
 en:['Born 1881 in Salonika. The exact day is uncertain; sources give different dates.','Schooling: Monastir military school, War College in Istanbul (1902), Staff College (1905).','1915: Gallipoli front.','1920: Grand National Assembly opened (23 April).','1921–1922: Victory at Sakarya and the Great Offensive.','1923: Republic proclaimed (29 October); first president.','1924–1928: Caliphate abolished, education unified, new Turkish alphabet.','1934: Given the surname Atatürk.','Died 10 November 1938 in Istanbul; moved to Anıtkabir in 1953.']}};
// Devlet kartları: harita adları, kuruluş, yıkılış, yöneticiler (ad:başlangıç-bitiş; 0 = sürüyor)
window.STATES=[
{ids:['Ottoman Empire','Ottoman Sultanate'],n:{tr:'Osmanlı Devleti',en:'Ottoman Empire'},from:1299,to:1922,src:S.osm,cap:{tr:'Padişahlar',en:'Sultans'},
 r:'I. Osman:1299-1324;Orhan:1324-1362;I. Murad:1362-1389;I. Bayezid:1389-1402;I. Mehmed:1413-1421;II. Murad:1421-1444;II. Mehmed (Fatih):1444-1446;II. Murad:1446-1451;II. Mehmed (Fatih):1451-1481;II. Bayezid:1481-1512;I. Selim (Yavuz):1512-1520;I. Süleyman (Kanuni):1520-1566;II. Selim:1566-1574;III. Murad:1574-1595;III. Mehmed:1595-1603;I. Ahmed:1603-1617;I. Mustafa:1617-1618;II. Osman:1618-1622;I. Mustafa:1622-1623;IV. Murad:1623-1640;İbrahim:1640-1648;IV. Mehmed:1648-1687;II. Süleyman:1687-1691;II. Ahmed:1691-1695;II. Mustafa:1695-1703;III. Ahmed:1703-1730;I. Mahmud:1730-1754;III. Osman:1754-1757;III. Mustafa:1757-1774;I. Abdülhamid:1774-1789;III. Selim:1789-1807;IV. Mustafa:1807-1808;II. Mahmud:1808-1839;Abdülmecid:1839-1861;Abdülaziz:1861-1876;V. Murad:1876-1876;II. Abdülhamid:1876-1909;V. Mehmed (Reşad):1909-1918;VI. Mehmed (Vahdettin):1918-1922'},
{ids:['Seljuk Empire'],n:{tr:'Büyük Selçuklu Devleti',en:'Great Seljuk Empire'},from:1037,to:1194,src:S.sel,cap:{tr:'Sultanlar',en:'Sultans'},
 r:'Tuğrul Bey:1037-1063;Alp Arslan:1063-1072;I. Melikşah:1072-1092;I. Mahmud:1092-1094;Berkyaruk:1094-1105;II. Melikşah:1105-1105;Muhammed Tapar:1105-1118;II. Mahmud:1118-1131;Sencer:1118-1153;Davud:1131-1132;II. Tuğrul:1132-1134;Mesud:1134-1152;III. Melikşah:1152-1153;Muhammed Şah:1153-1159;Süleyman Şah:1159-1161;Arslan Şah:1161-1176;III. Tuğrul:1176-1191;Kızıl Arslan:1191-1191;III. Tuğrul:1192-1194'},
{ids:['Seljuk Caliphate','Sultanate of Rum'],n:{tr:'Anadolu Selçuklu Devleti',en:'Seljuk Sultanate of Rum'},from:1077,to:1308,src:S.rum,cap:{tr:'Sultanlar',en:'Sultans'},
 r:'I. Süleyman Şah:1077-1086;Ebu\'l-Kasım (naip):1086-1092;I. Kılıç Arslan:1092-1107;Melikşah:1110-1116;I. Mesud:1116-1156;II. Kılıç Arslan:1156-1192;I. Keyhüsrev:1192-1196;II. Süleyman Şah:1196-1204;III. Kılıç Arslan:1204-1205;I. Keyhüsrev:1205-1211;I. Keykavus:1211-1220;I. Keykubad:1220-1237;II. Keyhüsrev:1237-1246;II. Keykavus:1246-1262;II. Keykubad:1249-1254;IV. Kılıç Arslan:1249-1254;IV. Kılıç Arslan:1257-1266;III. Keyhüsrev:1266-1284;II. Mesud:1284-1297;III. Keykubad:1297-1302;II. Mesud:1303-1307;III. Mesud:1307-1308'},
{ids:['Mongol Empire','Great Khanate','Mongols'],n:{tr:'Moğol İmparatorluğu',en:'Mongol Empire'},from:1206,to:1368,src:S.mon,cap:{tr:'Büyük Hanlar',en:'Great Khans'},
 r:'Cengiz Han:1206-1227;Tuluy (naip):1227-1229;Ögeday:1229-1241;Töregene (naip):1242-1246;Güyük:1246-1248;Oğul Gaymış (naip):1248-1251;Möngke:1251-1259;Kubilay:1260-1294;Temür:1294-1307'},
{ids:['Mughal Empire'],n:{tr:'Babür İmparatorluğu',en:'Mughal Empire'},from:1526,to:1857,src:S.mug,cap:{tr:'Hükümdarlar',en:'Emperors'},
 r:'Babür:1526-1530;Hümayun:1530-1540;Hümayun:1555-1556;Ekber:1556-1605;Cihangir:1605-1627;Şah Cihan:1628-1658;Evrengzib:1658-1707;Azam Şah:1707-1707;I. Bahadır Şah:1707-1712;Cihandar Şah:1712-1713;Ferruhsiyar:1713-1719;Refiüdderecat:1719-1719;II. Şah Cihan:1719-1719;Muhammed Şah:1719-1748;Ahmed Şah Bahadır:1748-1754;II. Alemgir:1754-1759;III. Şah Cihan:1759-1760;II. Şah Alem:1760-1788;IV. Şah Cihan:1788-1788;II. Şah Alem:1788-1806;II. Ekber Şah:1806-1837;II. Bahadır Şah:1837-1857'},
{ids:['Turkey'],n:{tr:'Türkiye Cumhuriyeti',en:'Republic of Turkey'},from:1923,to:0,src:S.tur,cap:{tr:'Cumhurbaşkanları',en:'Presidents'},
 r:'Mustafa Kemal Atatürk:1923-1938;İsmet İnönü:1938-1950;Celâl Bayar:1950-1960;Cemal Gürsel:1961-1966;Cevdet Sunay:1966-1973;Fahri Korutürk:1973-1980;Kenan Evren:1982-1989;Turgut Özal:1989-1993;Süleyman Demirel:1993-2000;Ahmet Necdet Sezer:2000-2007;Abdullah Gül:2007-2014;Recep Tayyip Erdoğan:2014-0'}];
