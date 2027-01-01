// Large cities and capitals from GeoNames, https://www.geonames.org/, under CC BY 4.0. Made by scripts/make-cities.mjs.
// id|name|region|country|latitude|longitude|people in thousands|1 for a capital
const CITY_LINES = `
1796236|Shanghai|Shanghai|CN|31.22|121.46|24875|
1814906|Chongqing|Chongqing|CN|29.56|106.56|22000|
1815286|Chengdu|Sichuan|CN|30.67|104.07|20938|
1816670|Beijing|Beijing|CN|39.91|116.40|18961|1
1809858|Guangzhou|Guangdong|CN|23.12|113.25|18677|
1795565|Shenzhen|Guangdong|CN|22.55|114.07|17494|
2314302|Kinshasa|Kinshasa|CD|-4.33|15.31|16000|1
745044|Istanbul|Istanbul|TR|41.01|28.95|15702|
2332459|Lagos|Lagos|NG|6.45|3.39|15388|
1566083|Ho Chi Minh City|Ho Chi Minh City (HCMC)|VN|10.82|106.63|14003|
1792947|Tianjin|Tianjin|CN|39.14|117.18|13866|
1791247|Wuhan|Hubei|CN|30.58|114.27|13739|
1172451|Lahore|Punjab|PK|31.56|74.35|13004|
1790630|Xi’an|Shaanxi|CN|34.26|108.93|12953|
1275339|Mumbai|Maharashtra|IN|19.07|72.88|12692|
3448439|São Paulo|São Paulo|BR|-23.55|-46.64|12400|
3530597|Mexico City|Mexico City|MX|19.43|-99.13|12294|1
1808926|Hangzhou|Zhejiang|CN|30.29|120.16|11936|
1174872|Karachi|Sindh|PK|24.86|67.01|11624|
1273294|Delhi|Delhi|IN|28.65|77.23|11035|
524901|Moscow|Moscow|RU|55.75|37.62|10381|1
1185241|Dhaka|Dhaka Division|BD|23.71|90.41|10357|1
1835848|Seoul|Seoul|KR|37.57|126.98|10349|1
2037013|Harbin|Heilongjiang|CN|45.75|126.65|10010|
1850147|Tokyo|Tokyo|JP|35.69|139.69|9733|1
1812545|Dongguan|Guangdong|CN|23.02|113.75|9645|
360630|Cairo|Cairo|EG|30.06|31.25|9607|1
1808722|Hefei|Anhui|CN|31.86|117.28|9466|
993800|Johannesburg|Gauteng|ZA|-26.20|28.04|9418|
1791681|Weifang|Shandong|CN|36.71|119.10|9387|
1799962|Nanjing|Jiangsu|CN|32.06|118.78|9315|
2034937|Shenyang|Liaoning|CN|41.79|123.43|9070|
1811103|Foshan|Guangdong|CN|23.03|113.13|9043|
2643743|London|England|GB|51.51|-0.13|8962|1
5128581|New York City|New York|US|40.71|-74.01|8804|
1642911|Jakarta|Jakarta|ID|-6.21|106.85|8540|1
1277333|Bengaluru|Karnataka|IN|12.97|77.59|8495|
1805753|Jinan|Shandong|CN|36.67|117.00|8353|
1581130|Hanoi|Hanoi|VN|21.02|105.84|8054|1
1668341|Taipei|Taiwan|TW|25.05|121.53|7872|1
3936456|Lima|Lima Province|PE|-12.04|-77.03|7737|1
3688689|Bogotá|Bogota D.C.|CO|4.61|-74.08|7674|1
1814087|Dalian|Liaoning|CN|38.91|121.60|7451|
1819729|Hong Kong||HK|22.28|114.17|7396|1
98182|Baghdad|Baghdad|IQ|33.34|44.40|7216|1
1790842|Wuzhong|Ningxia|CN|37.99|106.20|7203|
1797929|Qingdao|Shandong|CN|36.06|120.38|7172|
112931|Tehran|Tehran|IR|35.69|51.42|7153|1
1787093|Yantai|Shandong|CN|37.48|121.44|7102|
1269843|Hyderabad|Telangana|IN|17.38|78.46|6993|
3451190|Rio de Janeiro|Rio de Janeiro|BR|-22.91|-43.18|6748|
1886760|Suzhou|Jiangsu|CN|31.30|120.60|6716|
1784658|Zhengzhou|Henan|CN|34.76|113.65|6651|
1279233|Ahmedabad|Gujarat|IN|23.03|72.59|6358|
2293538|Abidjan|Abidjan Autonomous District|CI|5.35|-4.00|6321|
1799869|Nanning|Guangxi|CN|22.82|108.32|5977|
1804651|Kunming|Yunnan|CN|25.04|102.72|5951|
1795270|Shijiazhuang|Hebei|CN|38.04|114.48|5758|
2038180|Changchun|Jilin|CN|43.88|125.32|5691|
1798524|Pudong|Shanghai|CN|31.24|121.50|5682|
2147714|Sydney|New South Wales|AU|-33.87|151.21|5639|
1880252|Singapore||SG|1.29|103.85|5639|1
2158177|Melbourne|Victoria|AU|-37.81|144.96|5436|
160263|Dar es Salaam|Dar es Salaam Region|TZ|-6.82|39.27|5384|
498817|Saint Petersburg|St. Petersburg|RU|59.94|30.31|5352|
1793511|Taiyuan|Shanxi|CN|37.87|112.56|5305|
361058|Alexandria|Alexandria|EG|31.20|29.92|5264|
1609350|Bangkok|Bangkok|TH|13.75|100.50|5104|1
2335204|Kano|Kano State|NG|12.00|8.52|4910|
3871336|Santiago|Santiago Metropolitan|CL|-33.46|-70.65|4837|1
3369157|Cape Town|Western Cape|ZA|-33.93|18.42|4773|
1168197|Peshawar|Khyber Pakhtunkhwa|PK|34.01|71.58|4759|
1785286|Zibo|Shandong|CN|36.79|118.06|4704|
105343|Jeddah|Mecca Region|SA|21.49|39.19|4697|
1264527|Chennai|Tamil Nadu|IN|13.09|80.28|4681|
1275004|Kolkata|West Bengal|IN|22.56|88.36|4631|
1790645|Xiamen|Fujian|CN|24.48|118.08|4617|
1255364|Surat|Gujarat|IN|21.20|72.83|4591|
1787227|Yangzhou|Jiangsu|CN|32.40|119.44|4560|
1797873|Huai'an|Jiangsu|CN|33.59|119.02|4556|
1809461|Guiyang|Guizhou|CN|26.58|106.72|4506|
1298824|Yangon|Yangon|MM|16.81|96.16|4478|
13308620|Bao'an|Guangdong|CN|22.55|113.88|4477|
1138958|Kabul|Kabul|AF|34.53|69.17|4435|1
184745|Nairobi|Nairobi County|KE|-1.28|36.82|4397|1
1790923|Wuxi|Jiangsu|CN|31.57|120.29|4397|
360995|Giza|Giza|EG|30.01|31.21|4367|
1804430|Lanzhou|Gansu|CN|36.06|103.84|4359|
2460596|Bamako|Bamako|ML|12.61|-7.98|4228|1
108410|Riyadh|Riyadh Region|SA|24.69|46.72|4206|1
1810821|Fuzhou|Fujian|CN|26.06|119.31|4094|
1529102|Ürümqi|Xinjiang|CN|43.80|87.60|4054|
12908892|New Taipei City|Taipei|TW|25.06|121.46|4004|
1205733|Chattogram|Chittagong|BD|22.34|91.83|3920|
344979|Addis Ababa|Addis Ababa|ET|9.02|38.75|3860|1
1785453|Zaozhuang|Shandong|CN|34.86|117.55|3856|
6986104|Zhongshan|Guangdong|CN|22.52|113.38|3842|
1795940|Shantou|Guangdong|CN|23.35|116.68|3839|
5368361|Los Angeles|California|US|34.05|-118.24|3821|
1179400|Faisalabad|Punjab|PK|31.42|73.09|3800|
292223|Dubai|Dubai|AE|25.08|55.31|3790|
1848354|Yokohama|Kanagawa|JP|35.43|139.65|3777|
1799397|Ningbo|Zhejiang|CN|29.88|121.55|3731|
2553604|Casablanca|Casablanca-Settat|MA|33.59|-7.61|3666|
2339354|Ibadan|Oyo State|NG|7.38|3.91|3649|
1798425|Puyang|Zhejiang|CN|29.46|119.89|3590|
323786|Ankara|Ankara|TR|39.92|32.85|3517|1
1794903|Shiyan|Hubei|CN|32.65|110.78|3460|
2036892|Hohhot|Inner Mongolia|CN|40.81|111.65|3446|
2950159|Berlin|State of Berlin|DE|52.52|13.41|3426|1
1793346|Tangshan|Hebei|CN|39.64|118.18|3372|
1166993|Rawalpindi|Punjab|PK|33.60|73.05|3358|
13512505|Lüliang|Shanxi|CN|37.52|111.14|3347|
1007311|Durban|KwaZulu-Natal|ZA|-29.86|31.03|3338|
2038632|Anshan|Liaoning|CN|41.12|122.99|3325|
1815456|Changzhou|Jiangsu|CN|31.77|119.95|3291|
1838524|Busan|Busan|KR|35.10|129.03|3285|
3117735|Madrid|Madrid|ES|40.42|-3.70|3256|1
1871859|Pyongyang|Pyongyang|KP|39.03|125.75|3222|1
1259229|Pune|Maharashtra|IN|18.52|73.86|3124|
2037799|Datong|Shanxi|CN|40.09|113.29|3106|
750269|Bursa|Bursa Province|TR|40.20|29.06|3102|
1815577|Changsha|Hunan|CN|28.20|112.97|3094|
1692192|Quezon City|National Capital Region|PH|14.65|121.05|3084|
1269515|Jaipur|Rajasthan|IN|26.92|75.79|3046|
1807681|Huainan|Anhui|CN|32.63|117.00|3034|
1625822|Surabaya|East Java|ID|-7.25|112.75|3018|
1843564|Incheon|Incheon|KR|37.46|126.71|3015|
1809078|Haikou|Hainan|CN|20.03|110.35|3002|
3646738|Caracas|Distrito Federal|VE|10.49|-66.88|3000|1
703448|Kyiv|Kyiv City|UA|50.45|30.52|2952|1
311046|İzmir|İzmir Province|TR|38.41|27.14|2938|
1806776|Huizhou|Guangdong|CN|23.11|114.42|2900|
3435910|Buenos Aires|Buenos Aires F.D.|AR|-34.61|-58.38|2891|1
1786657|Yinchuan|Ningxia|CN|38.47|106.27|2859|
1668399|Taichung|Taiwan|TW|24.15|120.68|2850|
1267995|Kanpur|Uttar Pradesh|IN|26.47|80.35|2823|
6167865|Toronto|Ontario|CA|43.65|-79.38|2794|
3652462|Quito|Pichincha|EC|-0.23|-78.52|2782|1
2174003|Brisbane|Queensland|AU|-27.47|153.03|2780|
2240449|Luanda|Luanda|AO|-8.84|13.23|2776|1
2038432|Baotou|Inner Mongolia|CN|40.65|109.84|2762|
1853909|Osaka|Osaka|JP|34.69|135.50|2754|
1803318|Linyi|Shandong|CN|35.06|118.34|2744|
1816971|Baoding|Hebei|CN|38.87|115.46|2740|
1673820|Kaohsiung|Takao|TW|22.62|120.31|2738|
5110302|Brooklyn|New York|US|40.65|-73.95|2736|
3657509|Guayaquil|Guayas|EC|-2.20|-79.89|2724|
3470127|Belo Horizonte|Minas Gerais|BR|-19.92|-43.94|2722|
1800480|Minhang|Shanghai|CN|31.11|121.37|2717|
11995100|Bazhong|Sichuan|CN|31.87|106.74|2713|
3450554|Salvador|Bahia|BR|-12.98|-38.49|2712|
2352778|Abuja|FCT|NG|9.06|7.50|2690|1
1200109|Gazipur|Dhaka Division|BD|24.00|90.42|2675|
4887398|Chicago|Illinois|US|41.85|-87.65|2664|
1791388|Wenzhou|Zhejiang|CN|28.00|120.67|2650|
1649378|Bekasi|West Java|ID|-6.23|106.99|2648|
2253354|Dakar|Dakar|SN|14.69|-17.44|2647|1
1581298|Haiphong|Hai Phong|VN|20.86|106.68|2625|
1785725|Yunfu|Guangdong|CN|22.93|112.04|2613|
53654|Mogadishu|Banaadir|SO|2.04|45.34|2587|1
2298890|Kumasi|Ashanti|GH|6.69|-1.62|2545|
1650357|Bandung|West Java|ID|-6.92|107.61|2528|
1177662|Gujranwala|Punjab|PK|32.16|74.19|2511|
1214520|Medan|North Sumatra|ID|3.58|98.67|2486|
1264733|Lucknow|Uttar Pradesh|IN|26.84|80.92|2472|
1788852|Xining|Qinghai|CN|36.63|101.76|2468|
2357048|Ouagadougou|Centre|BF|12.37|-1.53|2415|1
1262180|Nagpur|Maharashtra|IN|21.15|79.08|2406|
3399415|Fortaleza|Ceará|BR|-3.72|-38.54|2400|
3687925|Cali|Valle del Cauca Department|CO|3.43|-76.52|2393|
2063523|Perth|Western Australia|AU|-31.95|115.86|2384|
1835329|Daegu|Daegu|KR|35.87|128.60|2366|
2507480|Algiers|Algiers|DZ|36.73|3.09|2364|1
1800163|Nanchang|Jiangxi|CN|28.68|115.85|2358|
587084|Baku|Baki|AZ|40.38|49.89|2351|1
1856057|Nagoya|Aichi|JP|35.18|136.91|2332|
3169070|Rome|Lazio|IT|41.89|12.51|2319|1
5133273|Queens|New York|US|40.68|-73.84|2317|
4699066|Houston|Texas|US|29.76|-95.36|2314|
124665|Mashhad|Razavi Khorasan|IR|36.30|59.61|2307|
1795855|Shaoxing|Zhejiang|CN|30.00|120.58|2300|
1799722|Nantong|Jiangsu|CN|32.03|120.87|2273|
1816917|Baoshan|Shanghai|CN|31.41|121.49|2266|
314830|Gaziantep|Gaziantep|TR|37.06|37.38|2222|
922704|Lubumbashi|Haut-Katanga|CD|-11.66|27.48|2222|
3663517|Manaus|Amazonas|BR|-3.10|-60.02|2220|
909137|Lusaka|Lusaka Province|ZM|-15.41|28.29|2212|1
3469058|Brasília|Federal District|BR|-15.78|-47.93|2208|1
1790437|Zhuhai|Guangdong|CN|22.28|113.57|2207|
3492908|Santo Domingo|Nacional|DO|18.47|-69.89|2202|1
2365267|Lomé|Maritime|TG|6.13|1.22|2188|1
1169825|Multan|Punjab|PK|30.20|71.48|2170|
3553478|Havana|Havana|CU|23.13|-82.38|2164|1
1645524|Depok|West Java|ID|-6.40|106.82|2164|
8347664|Ordos|Inner Mongolia|CN|39.61|109.78|2154|
2988507|Paris|Île-de-France|FR|48.85|2.35|2139|1
1273865|Coimbatore|Tamil Nadu|IN|11.01|76.97|2137|
12359313|Qingyang|Gansu|CN|35.71|107.64|2125|
2324774|Port Harcourt|Rivers State|NG|4.78|7.01|2120|
964137|Pretoria|Gauteng|ZA|-25.74|28.19|2113|1
3860259|Córdoba|Cordoba|AR|-31.41|-64.19|2107|
209228|Mbuji-Mayi|East Kasai|CD|-6.14|23.59|2101|
170063|Aleppo|Aleppo|SY|36.20|37.16|2098|
1785623|Kunshan|Jiangsu|CN|31.38|120.95|2092|
1783621|Zunyi|Guizhou|CN|27.69|106.91|2038|
3911925|La Paz|La Paz Department|BO|-16.50|-68.15|2005|
10859300|Lianyungang|Jiangsu|CN|34.60|119.22|2001|
3674962|Medellín|Antioquia|CO|6.25|-75.57|2000|
1802940|Puning|Guangdong|CN|23.31|116.17|1999|
1269743|Indore|Madhya Pradesh|IN|22.72|75.83|1994|
2260535|Brazzaville|Brazzaville|CG|-4.27|15.28|1982|1
1512569|Tashkent|Tashkent|UZ|41.26|69.22|1978|1
1810638|Ganzhou|Jiangxi|CN|25.85|114.93|1977|
1526384|Almaty|Almaty|KZ|43.25|76.91|1977|
379252|Khartoum|Khartoum|SD|15.55|32.53|1975|1
2911298|Hamburg|Hamburg|DE|53.55|9.99|1974|
2128295|Sapporo|Hokkaido|JP|43.07|141.35|1974|
1794035|Songjiang|Shanghai|CN|31.03|121.22|1974|
2306104|Accra|Greater Accra|GH|5.56|-0.20|1963|1
3464975|Curitiba|Paraná|BR|-25.43|-49.27|1949|
71137|Sanaa|Amanat Alasimah|YE|15.35|44.21|1937|1
2422465|Conakry|Conakry|GN|9.54|-13.68|1928|1
1625084|Tangerang|Banten|ID|-6.18|106.63|1928|
3981609|Tijuana|Baja California|MX|32.50|-117.00|1923|
1176734|Hyderabad|Sindh|PK|25.40|68.38|1921|
276781|Beirut|Beirut|LB|33.89|35.50|1916|1
1797121|Jieyang|Guangdong|CN|23.54|116.37|1899|
2036502|Jilin|Jilin|CN|43.85|126.56|1896|
1806508|Jiading|Shanghai|CN|31.39|121.24|1886|
683506|Bucharest|Bucharest|RO|44.43|26.11|1877|1
2422488|Camayenne|Conakry|GN|9.54|-13.69|1871|
195272|Kakamega|Kakamega County|KE|0.28|34.75|1868|
1796134|Shangqiu|Henan|CN|34.41|115.66|1860|
1800146|Nanchong|Sichuan|CN|30.80|106.08|1859|
1668355|Tainan|Taiwan|TW|22.99|120.21|1857|
2335727|Kaduna|Kaduna State|NG|10.53|7.44|1850|
365137|Omdurman|Khartoum|SD|15.64|32.48|1850|
1715348|Davao|Davao Region|PH|7.07|125.61|1849|
1254661|Thāne|Maharashtra|IN|19.20|72.96|1841|
3526683|Iztapalapa|Mexico City|MX|19.36|-99.06|1835|
316541|Diyarbakır|Diyarbakır Province|TR|37.91|40.22|1834|
3904906|Santa Cruz de la Sierra|Santa Cruz Department|BO|-17.79|-63.18|1831|
1253573|Vadodara|Gujarat|IN|22.30|73.21|1822|
325363|Adana|Adana|TR|36.99|35.33|1817|
1799629|Nanyang|Henan|CN|33.01|112.55|1812|
292968|Abu Dhabi|Abu Dhabi|AE|24.45|54.40|1807|1
1633070|Palembang|South Sumatra|ID|-2.92|104.75|1801|
292672|Sharjah|Sharjah|AE|25.33|55.41|1800|
1275841|Bhopal|Madhya Pradesh|IN|23.25|77.40|1798|
1806299|Jiangmen|Guangdong|CN|22.58|113.08|1795|
2347283|Benin City|Edo State|NG|6.34|5.63|1782|
1815251|Jiangyin|Jiangsu|CN|31.91|120.26|1780|
1810845|Fuyang|Anhui|CN|32.90|115.82|1769|
6077243|Montréal|Quebec|CA|45.51|-73.59|1763|
11838258|Bayan Nur|Inner Mongolia|CN|40.74|107.39|1760|
1793036|Chengtangcun|Shandong|CN|35.08|117.19|1756|
3633009|Maracaibo|Zulia|VE|10.64|-71.61|1753|
1815395|Chaozhou|Guangdong|CN|23.65|116.62|1751|
625144|Minsk|Minsk City|BY|53.90|27.57|1742|1
3054643|Budapest|Budapest|HU|47.50|19.04|1741|1
1797945|Qingyuan|Guangdong|CN|23.70|113.03|1738|
1793724|Tai’an|Shandong|CN|36.19|117.12|1735|
1258393|Rasapūdipalem|Andhra Pradesh|IN|17.73|83.32|1728|
7626690|Pimpri-Chinchwad|Maharashtra|IN|18.62|73.80|1728|
1720151|Caloocan|National Capital Region|PH|14.65|120.97|1713|
756135|Warsaw|Mazovia|PL|52.23|21.01|1702|1
953781|Soweto|Gauteng|ZA|-26.27|27.86|1695|
1627896|Semarang|Central Java|ID|-6.99|110.42|1695|
3521081|Puebla|Puebla|MX|19.05|-98.21|1692|
2761369|Vienna|Vienna|AT|48.21|16.37|1691|1
3128760|Barcelona|Catalonia|ES|41.39|2.16|1686|
1260086|Patna|Bihar|IN|25.59|85.14|1684|
99072|Mosul|Nineveh|IQ|36.34|43.12|1683|
12165956|Kallakurichi|Tamil Nadu|IN|11.73|78.96|1683|
232422|Kampala|Central Region|UG|0.32|32.58|1681|1
7283386|Changshu|Jiangsu|CN|31.65|120.74|1677|
2538475|Rabat|Rabat-Salé-Kénitra|MA|34.01|-6.83|1656|1
3390760|Recife|Pernambuco|BR|-8.05|-34.88|1653|
5308655|Phoenix|Arizona|US|33.45|-112.07|1650|
1793743|Suzhou|Anhui|CN|33.64|116.98|1648|
3529612|Ecatepec de Morelos|México|MX|19.60|-99.05|1645|
1802206|Lu’an|Anhui|CN|31.74|116.52|1644|
3625549|Valencia|Carabobo|VE|10.16|-68.00|1619|
1264728|Ludhiana|Punjab|IN|30.91|75.85|1619|
1787746|Yancheng|Jiangsu|CN|33.36|120.16|1616|
1496747|Novosibirsk|Novosibirsk Oblast|RU|55.02|82.93|1613|
95446|Erbil|Erbil|IQ|36.19|44.01|1613|
1863967|Fukuoka|Fukuoka|JP|33.60|130.42|1612|
1793505|Taizhou|Jiangsu|CN|32.49|119.91|1607|
2037860|Daqing|Heilongjiang|CN|46.58|125.00|1604|
212730|Kisangani|Tshopo|CD|0.52|25.19|1602|
1701668|Manila|National Capital Region|PH|14.60|120.98|1600|1
1791236|Wuhu|Anhui|CN|31.35|118.43|1598|
3991164|Santiago de Querétaro|Querétaro|MX|20.59|-100.39|1594|
1813325|Dazhou|Sichuan|CN|31.21|107.46|1589|
3998655|León de los Aldama|Guanajuato|MX|21.12|-101.68|1580|
104515|Makkah|Mecca Region|SA|21.43|39.83|1579|
4560349|Philadelphia|Pennsylvania|US|39.95|-75.16|1574|
1821306|Phnom Penh|Phnom Penh|KH|11.56|104.92|1574|1
1809498|Guilin|Guangxi|CN|25.28|110.30|1572|
170654|Damascus|Damascus Governorate|SY|33.51|36.29|1569|1
1167528|Quetta|Balochistan|PK|30.18|67.00|1566|
1784853|Zhaoqing|Guangdong|CN|23.05|112.46|1553|
2326016|Onitsha|Anambra|NG|6.15|6.79|1553|
1800627|Mianyang|Sichuan|CN|31.47|104.68|1550|
2193733|Auckland|Auckland|NZ|-36.85|174.76|1547|
418863|Isfahan|Isfahan|IR|32.65|51.67|1547|
12358576|Wanzhou|Chongqing|CN|30.76|108.40|1546|
1526273|Astana|Astana|KZ|51.18|71.45|1544|1
890299|Harare|Harare|ZW|-17.83|31.05|1543|1
2274895|Monrovia|Montserrado County|LR|6.30|-10.80|1543|1
1798449|Putian|Fujian|CN|25.44|119.01|1539|
1859642|Kawasaki|Kanagawa|JP|35.52|139.72|1538|
3462377|Goiânia|Goiás|BR|-16.68|-49.25|1536|
4726206|San Antonio|Texas|US|29.42|-98.49|1527|
1859171|Kobe|Hyōgo|JP|34.69|135.18|1525|
2036427|Jinzhou|Liaoning|CN|41.11|121.14|1524|
2673730|Stockholm|Stockholm|SE|59.33|18.07|1515|1
4013708|Ciudad Juárez|Chihuahua|MX|31.72|-106.46|1512|
1586203|Cần Thơ|Can Tho City|VN|10.04|105.79|1507|
2867714|Munich|Bavaria|DE|48.14|11.58|1505|
1336135|Khulna|Khulna Division|BD|22.81|89.56|1501|
3405870|Belém|Pará|BR|-1.46|-48.50|1500|
1486209|Yekaterinburg|Sverdlovsk Oblast|RU|56.86|60.62|1495|
3452925|Porto Alegre|Rio Grande do Sul|BR|-30.03|-51.23|1488|
5125771|Manhattan|New York|US|40.78|-73.97|1488|
1261731|Nashik|Maharashtra|IN|20.00|73.79|1486|
8400694|Taizhou|Zhejiang|CN|28.66|121.43|1486|
3439389|Asunción|Asuncion|PY|-25.29|-57.65|1482|1
1814870|Yiwu|Zhejiang|CN|29.32|120.08|1481|
3979770|Zapopan|Jalisco|MX|20.72|-103.39|1476|
1622786|Makassar|South Sulawesi|ID|-5.15|119.43|1474|
2078025|Adelaide|South Australia|AU|-34.93|138.60|1469|
1797353|Quanzhou|Fujian|CN|24.91|118.59|1469|
1264521|Madurai|Tamil Nadu|IN|9.92|78.12|1466|
1805528|Jinhua|Zhejiang|CN|29.11|119.64|1464|
1857910|Kyoto|Kyoto|JP|35.02|135.75|1464|
1806602|Cixi|Zhejiang|CN|30.18|121.25|1458|
1791121|Changde|Hunan|CN|29.03|111.70|1457|
1735161|Kuala Lumpur|Kuala Lumpur|MY|3.14|101.69|1454|1
308464|Kayseri|Kayseri|TR|38.73|35.49|1452|
1804879|Kaifeng|Henan|CN|34.80|114.31|1452|
128747|Karaj|Alborz Province|IR|35.83|50.99|1448|
1283240|Kathmandu|Bagmati Province|NP|27.70|85.32|1442|1
1835235|Daejeon|Daejeon|KR|36.35|127.38|1441|
10942359|Baoji|Shaanxi|CN|34.37|107.24|1438|
1793771|Suqian|Jiangsu|CN|33.95|118.30|1438|
1803300|Liuzhou|Guangxi|CN|24.32|109.41|1437|
1254361|Tirunelveli|Tamil Nadu|IN|8.73|77.68|1436|
306571|Konya|Konya|TR|37.87|32.48|1434|
1787331|Zhangjiagang|Jiangsu|CN|31.86|120.54|1432|
1279259|Agra|Uttar Pradesh|IN|27.18|78.02|1430|
8581443|South Tangerang|Banten|ID|-6.29|106.72|1430|
113646|Tabriz|East Azerbaijan|IR|38.08|46.29|1425|
706483|Kharkiv|Kharkiv|UA|49.98|36.25|1421|
1788534|Xinyang|Henan|CN|32.12|114.07|1417|
1797658|Jinjiang|Fujian|CN|24.82|118.57|1416|
1271951|Faridabad|Haryana|IN|28.41|77.31|1414|
1816234|Bozhou|Anhui|CN|33.88|115.77|1409|
1797318|Qujing|Yunnan|CN|25.48|103.78|1409|
5391811|San Diego|California|US|32.72|-117.16|1404|
1841811|Gwangju|Gwangju|KR|35.15|126.92|1401|
1784990|Zhanjiang|Guangdong|CN|21.23|110.39|1401|
2037355|Fushun|Liaoning|CN|41.89|123.94|1401|
1258847|Rājkot|Gujarat|IN|22.29|70.79|1391|
1801792|Luoyang|Henan|CN|34.67|112.44|1391|
4005539|Guadalajara|Jalisco|MX|20.68|-103.35|1386|
5110266|The Bronx|New York|US|40.85|-73.87|1385|
1802875|Guankou|Hunan|CN|28.16|113.63|1380|
1580240|Huế|Thừa Thiên Huế Province|VN|16.46|107.60|1380|
3173435|Milan|Lombardy|IT|45.46|9.19|1371|
1262111|Najafgarh|Delhi|IN|28.61|76.98|1365|
1804120|Lianjiang|Guangdong|CN|21.65|110.28|1363|
2427123|N'Djamena|N’Djaména|TD|12.11|15.04|1360|1
1808963|Handan|Hebei|CN|36.61|114.49|1358|
1183460|Bannu|Khyber Pakhtunkhwa|PK|32.99|70.60|1358|
1786764|Yichang|Hubei|CN|30.71|111.28|1350|
1070940|Antananarivo|Analamanga|MG|-18.91|47.54|1350|1
1808198|Heze|Shandong|CN|35.24|115.47|1347|
3461786|Guarulhos|São Paulo|BR|-23.46|-46.53|1345|
2293521|Abobo|Abidjan Autonomous District|CI|5.42|-4.02|1340|
1269300|Jamshedpur|Jharkhand|IN|22.80|86.19|1339|
2232593|Douala|Littoral|CM|4.05|9.70|1338|
323777|Antalya|Antalya|TR|36.91|30.70|1335|
611717|Tbilisi|Tbilisi|GE|41.69|44.83|1331|1
99532|Basrah|Basra|IQ|30.51|47.78|1327|
4684888|Dallas|Texas|US|32.78|-96.81|1326|
6940394|Saitama|Saitama|JP|35.91|139.66|1325|
2440485|Niamey|Niamey|NE|13.51|2.11|1324|1
8533133|Liupanshui|Guizhou|CN|26.59|104.83|1321|
1684308|Taguig|National Capital Region|PH|14.52|121.08|1308|
1801180|Maoming|Guangdong|CN|21.67|110.91|1308|
5913490|Calgary|Alberta|CA|51.05|-114.09|1307|
2210247|Tripoli|Tripoli|LY|32.89|13.19|1303|1
109223|Madinah|Medina Region|SA|24.47|39.61|1300|
2220957|Yaoundé|Centre|CM|3.87|11.52|1299|1
6295587|Batam|Riau|ID|1.15|104.02|1297|
1797551|Qinzhou|Guangxi|CN|21.98|108.65|1296|
1801934|Luohe|Henan|CN|33.57|114.03|1295|
1790587|Xiangyang|Hubei|CN|32.04|112.14|1295|
1806408|Yangjiang|Guangdong|CN|21.86|111.96|1293|
1786760|Yixing|Jiangsu|CN|31.36|119.82|1286|
1259652|Pimpri|Maharashtra|IN|18.62|73.81|1285|
1583992|Da Nang|Da Nang City|VN|16.07|108.22|1276|
250441|Amman|Amman|JO|31.96|35.95|1276|1
1723510|Budta|Autonomous Region in Muslim Mindanao|PH|7.20|124.44|1274|
792680|Belgrade|Central Serbia|RS|44.80|20.47|1274|1
1587923|Biên Hòa|Dong Nai|VN|10.94|106.82|1272|
214481|Kananga|Kasai-Central|CD|-5.90|22.42|1272|
1797798|Qingpu|Shanghai|CN|31.15|121.11|1271|
3441575|Montevideo|Montevideo Department|UY|-34.90|-56.19|1271|1
1788046|Xuchang|Henan|CN|34.03|113.86|1266|
1268295|Kalyān|Maharashtra|IN|19.24|73.14|1262|
1783745|Zigong|Sichuan|CN|29.34|104.78|1262|
520555|Nizhniy Novgorod|Nizhny Novgorod Oblast|RU|56.33|44.00|1259|
1642548|Jepara|Central Java|ID|-6.59|110.67|1258|
1040652|Maputo|Maputo City|MZ|-25.97|32.58|1255|1
10630003|Xuzhou|Jiangsu|CN|34.20|117.28|1254|
110336|Dammam|Eastern Province|SA|26.43|50.10|1253|
1799491|Neijiang|Sichuan|CN|29.58|105.06|1251|
115019|Shiraz|Fars|IR|29.61|52.53|1250|
1808316|Heshan|Hunan|CN|28.57|112.35|1250|
1272423|Dombivali|Maharashtra|IN|19.22|73.08|1247|
551487|Kazan|Tatarstan Republic|RU|55.79|49.12|1244|
1805518|Jining|Shandong|CN|35.41|116.58|1241|
3648522|Barquisimeto|Lara|VE|10.06|-69.36|1241|
349076|Shubrā al Khaymah|Qalyubia|EG|30.13|31.25|1240|
1798439|Putuo|Shanghai|CN|31.25|121.39|1239|
3718426|Port-au-Prince|Ouest|HT|18.54|-72.34|1235|1
1835553|Suwon|Gyeonggi-do|KR|37.28|127.03|1235|
1803834|Liaocheng|Shandong|CN|36.45|116.00|1230|
10942283|Jinzhong|Shanxi|CN|37.68|112.75|1227|
3946083|Callao|Callao|PE|-12.05|-77.13|1226|
1263214|Meerut|Uttar Pradesh|IN|28.98|77.71|1223|
1253133|Virār|Maharashtra|IN|19.46|72.81|1222|
1261162|Nowrangapur|Odisha|IN|19.23|82.55|1221|
94824|Karbala|Karbala|IQ|32.62|44.02|1219|
1808956|Changzhi|Shanxi|CN|36.18|113.11|1215|
1792892|Tianshui|Gansu|CN|34.58|105.74|1213|
7802746|Sadr City|Baghdad|IQ|33.39|44.46|1212|
1787375|Yangpu|Shanghai|CN|31.26|121.52|1211|
186301|Mombasa|Mombasa County|KE|-4.05|39.66|1208|
1311874|Mandalay|Mandalay Region|MM|21.97|96.08|1208|
1255634|Srinagar|Jammu and Kashmir|IN|34.09|74.81|1206|
3689147|Barranquilla|Atlántico|CO|10.97|-74.78|1206|
1508291|Chelyabinsk|Chelyabinsk|RU|55.16|61.43|1202|
3523349|Mérida|Yucatán|MX|20.97|-89.62|1201|
1862415|Hiroshima|Hiroshima|JP|34.40|132.45|1201|
3492914|Santiago de los Caballeros|Santiago Province|DO|19.45|-70.69|1200|
1518980|Shymkent|Shymkent|KZ|42.31|69.60|1200|
1791636|Weinan|Shaanxi|CN|34.50|109.51|1199|
1271308|Ghāziābād|Uttar Pradesh|IN|28.67|77.44|1199|
1039854|Matola|Maputo Province|MZ|-25.96|32.46|1199|
1272979|Dhanbad|Jharkhand|IN|23.80|86.43|1196|
3947322|Arequipa|Arequipa|PE|-16.40|-71.54|1196|
2548885|Fes|Fes-Meknes|MA|34.03|-5.00|1192|
3514674|Gustavo Adolfo Madero|Mexico City|MX|19.49|-99.11|1186|
2377450|Nouakchott||MR|18.09|-15.98|1185|1
1805953|Jiaxing|Zhejiang|CN|30.75|120.75|1180|
1278149|Aurangabad|Maharashtra|IN|19.88|75.34|1175|
1784285|Zhongwei|Ningxia|CN|37.51|105.19|1175|
1496153|Omsk|Omsk Oblast|RU|54.99|73.37|1172|
2246678|Pikine|Dakar|SN|14.76|-17.39|1171|
1631761|Pekanbaru|Riau|ID|0.52|101.44|1168|
10794003|Panjin|Liaoning|CN|41.12|122.07|1166|
3067696|Prague|Prague|CZ|50.09|14.42|1166|1
1253405|Varanasi|Uttar Pradesh|IN|25.32|83.01|1164|
1805179|Jiujiang|Jiangxi|CN|29.70|116.00|1164|
499099|Samara|Samara Oblast|RU|53.21|50.14|1163|
2353151|Aba|Abia State|NG|5.11|7.37|1160|
1278710|Amritsar|Punjab|IN|31.62|74.88|1159|
2655603|Birmingham|England|GB|52.48|-1.90|1158|
2618425|Copenhagen|Capital Region|DK|55.68|12.57|1154|1
727011|Sofia|Sofia-Capital|BG|42.70|23.32|1153|1
1785294|Anyang|Henan|CN|36.10|114.38|1147|
616052|Yerevan|Yerevan|AM|40.18|44.51|1145|1
1253184|Vijayawada|Andhra Pradesh|IN|16.51|80.65|1143|
13608002|Fengxiang|Shanghai|CN|30.86|121.47|1141|
1816373|Bijie|Guizhou|CN|27.30|105.29|1137|
3995465|Monterrey|Nuevo León|MX|25.68|-100.32|1136|
202061|Kigali|Kigali|RW|-1.95|30.06|1133|1
501175|Rostov-on-Don|Rostov|RU|47.22|39.71|1130|
1783763|Zhuzhou|Hunan|CN|27.83|113.15|1130|
1797063|Rui’an|Zhejiang|CN|27.78|120.66|1125|
1978681|Malingao|Soccsksargen|PH|7.16|124.47|1122|
2244322|Touba|Diourbel Region|SN|14.86|-15.88|1121|
479561|Ufa|Bashkortostan Republic|RU|54.74|55.97|1121|
1258526|Ranchi|Jharkhand|IN|23.34|85.31|1120|
1783633|Zoucheng|Shandong|CN|35.40|116.97|1117|
1787858|Shangrao|Jiangxi|CN|28.45|117.94|1116|
927967|Lilongwe|Central Region|MW|-13.97|33.79|1116|1
1807700|Huaibei|Anhui|CN|33.97|116.79|1113|
2331447|Maiduguri|Borno State|NG|11.85|13.16|1110|
1787957|Xuhui|Shanghai|CN|31.20|121.45|1110|
1800818|Meishan|Sichuan|CN|30.04|103.84|1108|
152224|Mwanza|Mwanza|TZ|-2.52|32.90|1105|
1833747|Ulsan|Ulsan|KR|35.54|129.31|1098|
2111149|Sendai|Miyagi|JP|38.27|140.87|1097|
1502026|Krasnoyarsk|Krasnoyarsk Krai|RU|56.04|92.93|1091|
1810820|Fuzhou|Jiangxi|CN|27.96|116.33|1090|
1624917|Bandar Lampung|Lampung|ID|-5.43|105.26|1088|
1809532|Guigang|Guangxi|CN|23.12|109.59|1086|
3143244|Oslo|Oslo|NO|59.91|10.75|1083|1
1269633|Jabalpur|Madhya Pradesh|IN|23.17|79.95|1082|
2337639|Ilorin|Kwara State|NG|8.50|4.54|1080|
415189|Aden|Aden|YE|12.78|45.04|1080|
1648473|Bogor|West Java|ID|-6.59|106.79|1078|
3530589|Ciudad Nezahualcoyotl|México|MX|19.40|-99.01|1077|
1808370|Hengyang|Hunan|CN|26.89|112.62|1076|
1278994|Prayagraj|Uttar Pradesh|IN|25.44|81.84|1073|
3691175|Trujillo|La Libertad|PE|-8.12|-79.03|1068|
1253102|Visakhapatnam|Andhra Pradesh|IN|17.68|83.20|1063|
1842485|Goyang-si|Gyeonggi-do|KR|37.66|126.83|1062|
1785781|Yulin|Guangxi|CN|22.63|110.15|1057|
1268865|Jodhpur|Rajasthan|IN|26.27|73.01|1056|
1270583|Gwalior|Madhya Pradesh|IN|26.23|78.17|1054|
1805540|Jingzhou|Hubei|CN|30.35|112.19|1052|
964420|Gqeberha|Eastern Cape|ZA|-33.96|25.61|1050|
472045|Voronezh|Voronezh Oblast|RU|51.67|39.19|1048|
1788572|Xinxiang|Henan|CN|35.19|113.80|1047|
1786746|Yichun|Jiangxi|CN|27.83|114.40|1046|
2322911|Sokoto|Sokoto|NG|13.06|5.24|1040|
2335953|Jos|Plateau State|NG|9.93|8.89|1040|
2530335|Tangier|Tanger-Tetouan-Al Hoceima|MA|35.77|-5.80|1035|
1790353|Xianyang|Shaanxi|CN|34.34|108.70|1034|
3996069|Mexicali|Baja California|MX|32.63|-115.45|1033|
2255414|Pointe-Noire|Pointe-Noire|CG|-4.78|11.86|1032|
3395981|Maceió|Alagoas|BR|-9.67|-35.74|1032|
3467865|Campinas|São Paulo|BR|-22.91|-47.06|1032|
1796556|Sanya|Hainan|CN|18.25|109.51|1031|
1185188|Rangpur|Rangpur Division|BD|25.75|89.25|1031|
94787|Kirkuk|Kirkuk|IQ|35.47|44.39|1031|
162183|Ashgabat|Ashgabat|TM|37.95|58.38|1030|1
1795874|Shaoguan|Guangdong|CN|24.80|113.58|1028|
1270396|Howrah|West Bengal|IN|22.58|88.32|1028|
1258980|Raipur|Chhattisgarh|IN|21.23|81.63|1027|
1846326|Changwon|Gyeongsangnam-do|KR|35.23|128.68|1026|
1802276|Longyan|Fujian|CN|25.07|117.02|1025|
2886242|Köln|North Rhine-Westphalia|DE|50.93|6.95|1025|
2964574|Dublin|Leinster|IE|53.33|-6.25|1024|1
1254388|Tiruchirappalli|Tamil Nadu|IN|10.82|78.70|1023|
1786217|Yongzhou|Hunan|CN|26.42|111.61|1021|
2800866|Brussels|Brussels Capital|BE|50.85|4.35|1019|1
1679432|Zamboanga|Zamboanga Peninsula|PH|6.91|122.07|1019|
6094817|Ottawa|Ontario|CA|45.41|-75.70|1017|1
1806535|Huzhou|Zhejiang|CN|30.87|120.09|1016|
1812057|Xinyi|Guangdong|CN|22.37|110.95|1015|
472757|Volgograd|Volgograd Oblast|RU|48.71|44.50|1014|
379251|Khartoum North|Khartoum|SD|15.65|32.53|1012|
5946768|Edmonton|Alberta|CA|53.55|-113.47|1011|
1803936|Wuwei|Gansu|CN|37.93|102.63|1010|
4160021|Jacksonville|Florida|US|30.33|-81.66|1010|
4691930|Fort Worth|Texas|US|32.73|-97.32|1008|
1786455|Yishui|Shandong|CN|35.78|118.63|1007|
1808857|Hanzhong|Shaanxi|CN|33.08|107.02|1007|
7576887|Hezhou|Guangxi|CN|24.40|111.57|1005|
1266049|Kota|Rajasthan|IN|25.18|75.84|1002|
7602670|Zhu Cheng City|Shandong|CN|36.00|119.40|1000|
1812101|Dongying|Shandong|CN|37.46|118.49|999|
1801640|Luzhou|Sichuan|CN|28.89|105.43|999|
5392171|San Jose|California|US|37.34|-121.89|997|
1256436|Sholapur|Maharashtra|IN|17.67|75.91|997|
2542997|Marrakesh|Marrakesh-Safi|MA|31.63|-8.00|996|
3598132|Guatemala City|Guatemala|GT|14.64|-90.51|995|1
1800779|Meizhou|Guangdong|CN|24.29|116.12|992|
1927639|Yueyang|Hunan|CN|29.37|113.09|991|
1804591|Laiwu|Shandong|CN|36.19|117.66|990|
702550|Lviv|Lviv|UA|49.84|24.02|986|
747323|Esenyurt|Istanbul|TR|41.03|28.68|984|
511196|Perm|Perm Krai|RU|58.01|56.25|982|
2317765|Zaria|Kaduna State|NG|11.11|7.72|980|
2113015|Chiba|Chiba|JP|35.60|140.12|980|
1798827|Pingdingshan|Henan|CN|33.73|113.32|979|
3645528|Ciudad Guayana|Bolívar|VE|8.35|-62.64|978|
1166000|Sargodha|Punjab|PK|32.09|72.67|976|
709930|Dnipro|Dnipropetrovsk|UA|48.47|35.04|975|
4671654|Austin|Texas|US|30.27|-97.74|974|
3617763|Managua|Managua Department|NI|12.13|-86.25|973|1
1816440|Bengbu|Anhui|CN|32.94|117.36|973|
2537763|Salé|Rabat-Salé-Kénitra|MA|34.05|-6.80|972|
281184|Jerusalem|Jerusalem|IL|31.77|35.22|972|
1274746|Chandigarh|Chandigarh|IN|30.74|76.79|971|
1789176|Feicheng|Shandong|CN|36.25|116.77|968|
1717512|Cebu City|Central Visayas|PH|10.32|123.89|965|
1796823|Sanhe|Hebei|CN|39.98|117.07|965|
1809412|Guli|Zhejiang|CN|28.88|120.03|964|
1254348|Tiruppur|Tamil Nadu|IN|11.12|77.35|963|
1271476|Guwahati|Assam|IN|26.18|91.75|962|
1790492|Xiangtan|Hunan|CN|27.85|112.90|959|
1803567|Linfen|Shanxi|CN|36.09|111.52|959|
1931681|Victoria|Central and Western|HK|22.29|114.14|957|
1784642|Zhenjiang|Jiangsu|CN|32.21|119.46|951|
2343279|Enugu|Enugu State|NG|6.44|7.50|950|
3838583|Rosario|Santa Fe|AR|-32.95|-60.64|948|
101760|Sulţānah|Medina Region|SA|24.49|39.59|947|
2036662|Huludao|Liaoning|CN|40.75|120.84|944|
1269920|Hubballi|Karnataka|IN|15.35|75.13|944|
1633419|Padang|West Sumatra|ID|-0.95|100.35|943|
1859307|Kitakyushu|Fukuoka|JP|33.85|130.85|941|
70225|Taiz|Ta‘izz|YE|13.58|44.02|941|
3489854|Kingston|Kingston|JM|18.00|-76.79|938|1
1281673|Baoshan|Yunnan|CN|25.12|99.16|936|
4014338|Chihuahua|Chihuahua|MX|28.64|-106.09|926|
6611854|Nay Pyi Taw|Nay Pyi Taw|MM|19.75|96.13|925|1
315202|Eskişehir|Eskişehir|TR|39.78|30.52|922|
1262321|Mysuru|Karnataka|IN|12.30|76.64|921|
2038087|Chengde|Hebei|CN|40.95|117.96|920|
1257629|Salem|Tamil Nadu|IN|11.65|78.16|917|
3388368|São Luís|Maranhão|BR|-2.53|-44.30|917|
1897000|Seongnam-si|Gyeonggi-do|KR|37.44|127.14|915|
3687238|Cartagena|Bolívar|CO|10.40|-75.49|915|
1730501|Antipolo|Calabarzon|PH|14.63|121.12|914|
4509177|Columbus|Ohio|US|39.96|-83.00|913|
1164909|Sialkot|Punjab|PK|32.49|74.53|912|
4460243|Charlotte|North Carolina|US|35.23|-80.84|911|
1804609|Laibin|Guangxi|CN|23.75|109.22|910|
2319133|Warri|Delta|NG|5.52|5.75|910|
3172394|Naples|Campania|IT|40.85|14.27|909|
1790254|Xiaogan|Hubei|CN|30.93|113.92|908|
1800829|Wuchuan|Guangdong|CN|21.46|110.77|907|
698740|Odesa|Odesa|UA|46.49|30.74|907|
3467747|Campo Grande|Mato Grosso do Sul|BR|-20.44|-54.65|906|
1783683|Ziyang|Sichuan|CN|30.12|104.65|906|
2362344|Bobo-Dioulasso|Hauts-Bassins|BF|11.18|-4.29|905|
1183880|Bahawalpur|Punjab|PK|29.40|71.68|904|
1797264|Quzhou|Zhejiang|CN|28.96|118.87|903|
931755|Blantyre|Southern Region|MW|-15.78|35.01|903|
709717|Donetsk|Donetsk|UA|48.02|37.80|902|
100077|Abū Ghurayb|Baghdad|IQ|33.31|44.18|900|
119208|Qom|Qom Province|IR|34.64|50.88|900|
1528675|Bishkek|Bishkek|KG|42.87|74.59|900|1
542420|Krasnodar|Krasnodar Krai|RU|45.05|38.98|900|
3394023|Natal|Rio Grande do Norte|BR|-5.79|-35.21|897|
1798654|Pingxiang|Jiangxi|CN|27.62|113.85|894|
1636722|Malang|East Java|ID|-7.98|112.63|889|
3531673|Cancún|Quintana Roo|MX|21.17|-86.85|889|
4259418|Indianapolis|Indiana|US|39.77|-86.16|888|
1270642|Gurugram|Haryana|IN|28.46|77.03|887|
1275817|Bhubaneswar|Odisha|IN|20.27|85.83|885|
12498284|El Alto|La Paz Department|BO|-16.50|-68.16|885|
1886762|Zhoushan|Zhejiang|CN|29.99|122.20|883|
2035265|Qiqihar|Heilongjiang|CN|47.34|123.96|882|
8307074|Mulenvos|Luanda|AO|-8.87|13.33|882|
98463|Sulaymaniyah|Sulaymaniyah|IQ|35.56|45.43|878|
2995469|Marseille|Provence-Alpes-Côte d'Azur|FR|43.30|5.38|877|
1275901|Bhiwandi|Maharashtra|IN|19.30|73.06|874|
954013|Soshanguve|Gauteng|ZA|-25.47|28.10|872|
1804586|Laiyang|Shandong|CN|36.98|120.71|872|
1813206|Daye|Hubei|CN|30.08|114.95|871|
3386496|Teresina|Piauí|BR|-5.09|-42.80|871|
1789065|Ankang|Shaanxi|CN|32.68|109.02|870|
1268782|Jalandhar|Punjab|IN|31.33|75.58|869|
2747891|Rotterdam|South Holland|NL|51.92|4.48|868|
1804540|Langfang|Hebei|CN|39.52|116.71|868|
1280737|Lhasa|Tibet|CN|29.65|91.10|868|
3464374|Duque de Caxias|Rio de Janeiro|BR|-22.79|-43.31|866|
2236500|Viana|Luanda|AO|-8.91|13.37|866|
1805987|Jiaozuo|Henan|CN|35.24|113.24|865|
1629001|Samarinda|East Kalimantan|ID|-0.49|117.15|865|
2038300|Benxi|Liaoning|CN|41.29|123.77|865|
1791748|Wanxian|Chongqing|CN|30.82|108.37|860|
1799194|Guang’an|Sichuan|CN|30.47|106.64|858|
1732752|Johor Bahru|Johor|MY|1.47|103.76|858|
1184370|Arifwala|Punjab|PK|30.29|73.07|854|
7290466|Pasig City|National Capital Region|PH|14.59|121.06|853|
1845604|Cheongju-si|North Chungcheong|KR|36.64|127.49|852|
12501153|Kanayannur|Kerala|IN|9.97|76.27|851|
3600949|Tegucigalpa|Francisco Morazán Department|HN|14.08|-87.21|851|1
1838716|Bucheon-si|Gyeonggi-do|KR|37.50|126.78|851|
1566166|Thanh Hóa|Thanh Hóa Province|VN|19.80|105.77|850|
3165524|Turin|Piedmont|IT|45.07|7.69|847|
292913|Al Ain City|Abu Dhabi|AE|24.19|55.76|847|
2399697|Libreville|Estuaire|GA|0.39|9.45|846|1
498677|Saratov|Saratov Oblast|RU|51.54|45.99|845|
2028462|Ulan Bator|Ulaanbaatar|MN|47.91|106.88|845|1
1791673|Weihai|Shandong|CN|37.51|122.11|844|
1821940|Takeo|Takeo|KH|10.99|104.78|844|
3456160|Nova Iguaçu|Rio de Janeiro|BR|-22.76|-43.45|843|
3919968|Cochabamba|Cochabamba|BO|-17.38|-66.16|841|
144448|Ahvaz|Khuzestan|IR|31.32|48.68|841|
1651944|Vientiane|Vientiane Prefecture|LA|17.97|102.60|841|1
3449344|São Bernardo do Campo|São Paulo|BR|-23.69|-46.56|840|
1817720|Shangyu|Zhejiang|CN|30.02|120.87|840|
1788508|Xinyu|Jiangxi|CN|27.80|114.93|839|
965301|Pietermaritzburg|KwaZulu-Natal|ZA|-29.62|30.39|839|
1786770|Yibin|Sichuan|CN|28.76|104.64|836|
3522790|Naucalpan de Juárez|México|MX|19.48|-99.24|834|
1771023|Kampung Baru Subang|Selangor|MY|3.15|101.53|834|
2290956|Bouaké|Vallée du Bandama District|CI|7.69|-5.03|832|
1793703|Taicang|Jiangsu|CN|31.45|121.09|831|
5391959|San Francisco|California|US|37.77|-122.42|828|
1853195|Sakai|Osaka|JP|34.58|135.47|826|
2509954|Valencia|Valencia|ES|39.47|-0.38|824|
13608000|Jinshan|Shanghai|CN|30.84|121.29|823|
1815059|Chenzhou|Hunan|CN|25.80|113.03|823|
3397277|João Pessoa|Paraíba|BR|-7.12|-34.86|818|
217831|Bukavu|South Kivu|CD|-2.49|28.84|817|
3094802|Kraków|Lesser Poland|PL|50.06|19.94|817|
2037886|Dandong|Liaoning|CN|40.13|124.39|816|
3648559|Barcelona|Anzoátegui|VE|10.14|-64.69|815|
2389853|Bangui|Bangui|CF|4.36|18.55|812|1
4004898|Hermosillo|Sonora|MX|29.09|-110.97|812|
1276014|Bhayandar|Maharashtra|IN|19.30|72.85|809|
4012176|Culiacán|Sinaloa|MX|24.80|-107.39|808|
1735158|Petaling Jaya|Selangor|MY|3.11|101.61|808|
1817993|Anqing|Anhui|CN|30.51|117.05|804|
2485926|Oran|Oran|DZ|35.70|-0.64|803|
2409306|Freetown|Western Area|SL|8.49|-13.24|803|1
3601782|San Pedro Sula|Cortés Department|HN|15.51|-88.03|801|
1261809|Narela|Delhi|IN|28.85|77.09|800|
1788927|Xingtai|Hebei|CN|37.06|114.49|799|
1855431|Niigata|Niigata|JP|37.92|139.04|798|
287286|Muscat|Muscat|OM|23.58|58.41|797|1
250090|Zarqa|Zarqa|JO|32.07|36.09|793|
6955677|Çankaya|Ankara|TR|39.92|32.86|792|
742394|Küçükçekmece|Istanbul|TR|40.99|28.77|792|
1863289|Hamamatsu|Shizuoka|JP|34.70|137.73|792|
922773|Kolwezi|Lualaba|CD|-10.71|25.47|790|
1562798|Vinh|Nghệ An Province|VN|18.67|105.69|790|
1254163|Thiruvananthapuram|Kerala|IN|8.49|76.95|788|
1784841|Zhaotong|Yunnan|CN|27.32|103.72|788|
6929460|Panzhihua|Sichuan|CN|26.59|101.71|787|
1814757|Chuzhou|Anhui|CN|32.32|118.30|783|
5809844|Seattle|Washington|US|47.61|-122.33|781|
358619|Port Said|Port Said|EG|31.27|32.30|781|
3685533|Cúcuta|Norte de Santander Department|CO|7.91|-72.50|777|
169577|Homs|Homs|SY|34.72|36.73|775|
1788081|Xuancheng|Anhui|CN|30.95|118.76|774|
74477|Ibb|Ibb Governorate|YE|13.97|44.18|772|
1624647|Tasikmalaya|West Java|ID|-7.33|108.22|771|
1033356|Nampula|Nampula|MZ|-15.12|39.27|770|
425378|Bujumbura|Bujumbura Mairie|BI|-3.38|29.36|769|
1488754|Tyumen|Tyumen Oblast|RU|57.15|65.53|768|
315368|Erzurum|Erzurum|TR|39.91|41.28|768|
1817968|Anshun|Guizhou|CN|26.25|105.93|765|
160196|Dodoma|Dodoma|TZ|-6.17|35.74|765|1
1185128|Rajshahi|Rajshahi Division|BD|24.37|88.60|764|
1180281|Dera Ismail Khan|Khyber Pakhtunkhwa|PK|31.83|70.90|763|
3447399|Sorocaba|São Paulo|BR|-23.50|-47.46|762|
1790840|Wuzhou|Guangxi|CN|23.48|111.29|762|
1734634|Ipoh|Perak|MY|4.58|101.08|760|
1797595|Qinhuangdao|Hebei|CN|39.94|119.59|760|
88319|Benghazi|Banghazi|LY|32.11|20.07|757|
3445831|Uberlândia|Minas Gerais|BR|-18.92|-48.28|755|
1279017|Alīgarh|Uttar Pradesh|IN|27.88|78.07|753|
1816920|Shaoyang|Hunan|CN|27.24|111.46|753|
304922|Malatya|Malatya|TR|38.35|38.32|750|
6183235|Winnipeg|Manitoba|CA|49.88|-97.15|750|
8469289|Ōta|Tokyo|JP|35.56|139.72|748|
1514588|Andijon|Andijan Region|UZ|40.78|72.35|748|
1277013|Bareilly|Uttar Pradesh|IN|28.37|79.43|745|
107304|Buraydah|Al-Qassim Region|SA|26.33|43.97|745|
2036986|Hegang|Heilongjiang|CN|47.35|130.29|743|
3995402|Morelia|Michoacán|MX|19.70|-101.18|743|
456172|Riga|Riga|LV|56.95|24.11|743|1
1784055|Zhuanghe|Liaoning|CN|39.70|122.99|742|
2759794|Amsterdam|North Holland|NL|52.37|4.89|742|1
1721080|Cagayan de Oro|Northern Mindanao|PH|8.48|124.65|742|
1801620|Ma’anshan|Anhui|CN|31.69|118.51|742|
1732903|Shah Alam|Selangor|MY|3.09|101.53|741|
751324|Bağcılar|Istanbul|TR|41.04|28.86|740|
12324556|Shizuishan|Ningxia|CN|38.98|106.39|739|
1858421|Kumamoto|Kumamoto|JP|32.81|130.69|739|
2325200|Oyo|Oyo State|NG|7.85|3.93|736|
1627549|Serang|Banten|ID|-6.12|106.15|736|
3981254|Torreón|Coahuila|MX|25.54|-103.42|735|
1812961|Deyang|Sichuan|CN|31.13|104.38|735|
2352947|Abeokuta|Ogun State|NG|7.16|3.35|735|
79415|Al Ḩudaydah|Al Hudaydah|YE|14.80|42.95|735|
1787351|Yangquan|Shanxi|CN|37.86|113.56|731|
2350841|Akure|Ondo State|NG|7.25|5.19|730|
5419384|Denver|Colorado|US|39.74|-104.98|729|
3455775|Osasco|São Paulo|BR|-23.53|-46.79|729|
7758790|Kikolo|Luanda|AO|-8.78|13.33|728|
2239888|Maianga|Luanda|AO|-8.85|13.24|728|
3448636|São José dos Campos|São Paulo|BR|-23.18|-45.89|727|
1865689|Aihara|Kanagawa|JP|35.60|139.32|725|
1004866|Evaton|Gauteng|ZA|-26.53|27.85|725|
1680102|Valenzuela|National Capital Region|PH|14.70|120.97|725|
1169607|Muzaffarābād|Azad Kashmir|PK|34.37|73.47|725|
1854383|Okayama|Okayama|JP|34.65|133.93|725|
3985606|San Luis Potosí|San Luis Potosí|MX|22.15|-100.97|723|
4019233|Aguascalientes|Aguascalientes|MX|21.88|-102.28|722|
1713022|General Santos|Soccsksargen|PH|6.11|125.17|722|
1783873|Zhumadian|Henan|CN|32.98|114.03|722|
1262801|Morādābād|Uttar Pradesh|IN|28.84|78.78|721|
11611609|Sagamihara|Kanagawa|JP|35.57|139.24|721|
6075357|Mississauga|Ontario|CA|43.58|-79.66|718|
1513157|Namangan|Namangan|UZ|41.00|71.67|713|
687700|Zaporizhzhya|Zaporizhzhia|UA|47.85|35.12|710|
148730|Zanzibar|Zanzibar Urban/West|TZ|-6.16|39.20|710|
3988086|Saltillo|Coahuila|MX|25.43|-100.98|710|
173576|Latakia|Latakia|SY|35.53|35.79|709|
1252948|Warangal|Telangana|IN|18.00|79.58|705|
1694781|Paranaque City|National Capital Region|PH|14.48|121.02|703|
482283|Tolyatti|Samara Oblast|RU|53.53|49.35|703|
7874116|Santo Domingo Oeste|Santo Domingo Province|DO|18.50|-70.00|701|
8601412|Santo Domingo Este|Santo Domingo Province|DO|18.49|-69.85|700|
1183105|Battagram|Khyber Pakhtunkhwa|PK|34.68|73.02|700|
359796|Suez|Suez|EG|29.97|32.53|700|
1815463|Changzhi|Shanxi|CN|35.21|111.74|700|
3451328|Ribeirão Preto|São Paulo|BR|-21.18|-47.81|699|
2561668|Agadir|Souss-Massa|MA|30.42|-9.60|698|
3191281|Sarajevo|Federation of B&H|BA|43.85|18.36|697|1
1650527|Balikpapan|East Kalimantan|ID|-1.27|116.83|695|
1815611|Changning|Shanghai|CN|31.22|121.42|695|
2347470|Bauchi|Bauchi|NG|10.31|9.84|694|
1851717|Shizuoka|Shizuoka|JP|34.98|138.38|693|
2464470|Tunis|Tunis Governorate|TN|36.82|10.17|693|1
2033196|Zhangjiakou|Hebei|CN|40.78|114.87|693|
4140963|Washington|District of Columbia|US|38.90|-77.04|690|1
4644585|Nashville|Tennessee|US|36.17|-86.78|689|
2037346|Fuxin|Liaoning|CN|42.02|121.66|689|
107968|Ta’if|Mecca Region|SA|21.27|40.42|689|
1796989|Changsha|Guangdong|CN|22.38|112.68|688|
1807234|Huangshi|Hubei|CN|30.25|115.05|688|
2036113|Liaoyang|Liaoning|CN|41.27|123.17|688|
8740157|Hlaingthaya|Yangon|MM|16.85|96.07|688|
1052373|Beira|Sofala|MZ|-19.84|34.84|688|
1808090|Hongkou|Shanghai|CN|31.25|121.49|688|
3104324|Zaragoza|Aragon|ES|41.66|-0.88|687|
2510911|Sevilla|Andalusia|ES|37.38|-5.97|687|
1816269|Baise|Guangxi|CN|23.89|106.63|686|
1630789|Pontianak|West Kalimantan|ID|-0.03|109.33|686|
1626801|Situbondo|East Java|ID|-7.71|114.01|686|
2351943|Agege|Lagos|NG|6.62|3.33|684|
1816336|Binzhou|Shandong|CN|37.37|118.02|683|
4544349|Oklahoma City|Oklahoma|US|35.47|-97.52|681|
1785738|Yuncheng|Shanxi|CN|35.02|110.99|680|
1812955|Dezhou|Shandong|CN|37.45|116.37|680|
1221874|Dushanbe|Dushanbe|TJ|38.54|68.78|679|1
2394819|Cotonou|Littoral|BJ|6.37|2.42|679|
5520993|El Paso|Texas|US|31.76|-106.49|679|
1270927|Gorakhpur|Uttar Pradesh|IN|26.77|83.37|674|
4005492|Guadalupe|Nuevo León|MX|25.68|-100.26|674|
3081368|Wrocław|Lower Silesia|PL|51.10|17.03|673|
1645528|Denpasar|Bali|ID|-8.65|115.22|670|
1270668|Guntur|Andhra Pradesh|IN|16.30|80.46|670|
2334802|Katsina|Katsina State|NG|12.99|7.60|670|
1796669|Sanmenxia|Henan|CN|34.78|111.19|669|
6642286|E’zhou|Hubei|CN|30.40|114.89|669|
2591957|Camama|Luanda|AO|-8.94|13.27|667|
101628|Tabuk|Tabuk Region|SA|28.40|36.57|667|
911148|Kitwe|Copperbelt|ZM|-12.80|28.21|666|
894701|Bulawayo|Bulawayo|ZW|-20.15|28.58|666|
2035715|Mudanjiang|Heilongjiang|CN|44.55|129.63|666|
3471872|Aracaju|Sergipe|BR|-10.91|-37.07|665|
3459712|Joinville|Santa Catarina|BR|-26.30|-48.85|665|
264371|Athens|Attica|GR|37.98|23.73|664|1
3186886|Zagreb|Zagreb|HR|45.81|15.98|664|1
1804153|Leshan|Sichuan|CN|29.56|103.76|663|
3449701|Santo André|São Paulo|BR|-23.66|-46.54|662|
6173331|Vancouver|British Columbia|CA|49.25|-123.12|662|
9072919|Rizhao|Shandong|CN|35.41|119.53|662|
658225|Helsinki|Uusimaa|FI|60.17|24.94|659|1
1845759|Cheonan|Chungcheongnam-do|KR|36.81|127.15|659|
3533462|Acapulco de Juárez|Guerrero|MX|16.85|-99.91|659|
1812621|Dongcun|Shandong|CN|36.78|121.16|658|
1650213|Banjarmasin|South Kalimantan|ID|-3.32|114.59|658|
1259425|Puducherry|Puducherry|IN|11.93|79.83|657|
1793900|Suining|Sichuan|CN|30.51|105.57|657|
5907364|Brampton|Ontario|CA|43.68|-79.77|656|
8307452|Huangpu|Shanghai|CN|31.24|121.48|656|
2591953|Golfe|Luanda|AO|-8.87|13.26|656|
9181182|Puyang|Henan|CN|35.76|115.04|656|
3667905|Soacha|Cundinamarca|CO|4.58|-74.22|655|
4930956|Boston|Massachusetts|US|42.36|-71.06|654|
3515431|Tlalnepantla|México|MX|19.54|-99.20|653|
5746545|Portland|Oregon|US|45.52|-122.68|653|
2242906|Calumbo|Bengo|AO|-9.15|13.42|652|
3981461|Tlaquepaque|Jalisco|MX|20.64|-103.29|650|
2925533|Frankfurt am Main|Hesse|DE|50.12|8.68|650|
1821274|Macau||MO|22.20|113.55|649|1
2523920|Palermo|Sicily|IT|38.12|13.36|648|
554840|Izhevsk|Udmurtiya Republic|RU|56.85|53.20|648|
1248991|Colombo|Western Province|LK|6.94|79.85|648|1
3778045|Maturín|Monagas|VE|9.75|-63.18|647|
1278718|Amravati|Maharashtra|IN|20.93|77.75|647|
2036075|Lingyuan|Liaoning|CN|41.24|119.40|646|
4990729|Detroit|Michigan|US|42.33|-83.05|646|
1800519|Mingguang|Anhui|CN|32.78|117.96|645|
2325590|Osogbo|Osun State|NG|7.77|4.56|645|
1275665|Bikaner|Rajasthan|IN|28.02|73.31|644|
6317344|Jaboatão dos Guararapes|Pernambuco|BR|-8.11|-35.01|644|
13631351|Hoji ya Henda|Luanda|AO|-8.81|13.29|642|
5506956|Las Vegas|Nevada|US|36.17|-115.14|642|
1843847|Hwaseong-si|Gyeonggi-do|KR|37.21|126.82|641|
2165087|Gold Coast|Queensland|AU|-28.00|153.43|641|
3093133|Łódź|Łódź Voivodeship|PL|51.77|19.47|640|
1845457|Jeonju|Jeollabuk-do|KR|35.82|127.15|638|
13608003|Chongming|Shanghai|CN|31.62|121.70|638|
285839|Al Aḩmadī|Al Aḩmadī|KW|29.08|48.08|637|
3658666|Cuenca|Azuay|EC|-2.90|-79.00|637|
618426|Chisinau|Chișinău Municipality|MD|47.01|28.86|636|1
922741|Likasi|Haut-Katanga|CD|-10.98|26.74|636|
1642858|Jambi City|Jambi|ID|-1.60|103.62|635|
1808770|Hebi|Henan|CN|35.73|114.29|635|
1185186|Comilla|Chittagong|BD|23.46|91.19|635|
204953|Tshikapa|Kasai|CD|-6.42|20.80|635|
1180942|Chunian|Punjab|PK|30.97|73.98|634|
1273874|Kochi|Kerala|IN|9.94|76.26|634|
4641239|Memphis|Tennessee|US|35.15|-90.05|633|
1805611|Jingmen|Hubei|CN|31.03|112.20|633|
1510853|Barnaul|Altai Krai|RU|53.36|83.73|632|
3693528|Piura|Piura|PE|-5.18|-80.66|630|
2034714|Siping|Jilin|CN|43.16|124.38|628|
1275971|Bhilai|Chhattisgarh|IN|21.21|81.43|628|
901344|Ndola|Copperbelt|ZM|-12.96|28.64|628|
3465624|Contagem|Minas Gerais|BR|-19.93|-44.05|627|
479123|Ulyanovsk|Ulyanovsk|RU|54.33|48.39|627|
223817|Djibouti|Djibouti|DJ|11.59|43.15|627|1
2648579|Glasgow|Scotland|GB|55.87|-4.26|626|
2035513|Panshan|Liaoning|CN|41.19|122.05|625|
4299276|Louisville|Kentucky|US|38.25|-85.76|624|
2023469|Irkutsk|Irkutsk Oblast|RU|52.30|104.29|624|
1846918|Ansan-si|Gyeonggi-do|KR|37.32|126.82|623|
360761|Al Mansurah|Dakahlia|EG|31.04|31.38|622|
128226|Kermanshah|Kermanshah Province|IR|34.31|47.06|621|
1806096|Jiaozhou|Shandong|CN|36.28|120.00|619|
2934246|Düsseldorf|North Rhine-Westphalia|DE|51.22|6.78|619|
1793879|Suizhou|Hubei|CN|31.71|113.36|619|
3587902|Villa Nueva|Guatemala|GT|14.53|-90.59|618|
2022890|Khabarovsk|Khabarovsk|RU|48.46|135.10|618|
3465038|Cuiabá|Mato Grosso|BR|-15.60|-56.10|618|
161325|Arusha|Arusha|TZ|-3.37|36.68|618|
3463478|Feira de Santana|Bahia|BR|-12.27|-38.97|616|
1707174|Las Piñas|National Capital Region|PH|14.45|120.98|616|
1814934|Chizhou|Anhui|CN|30.66|117.48|615|
3530139|Coyoacán|Mexico City|MX|19.35|-99.16|614|
2825297|Stuttgart|Baden-Wurttemberg|DE|48.78|9.18|613|
1787816|Ya'an|Sichuan|CN|29.99|103.00|612|
1273780|Cuttack|Odisha|IN|20.46|85.88|610|
1275248|Borivli|Maharashtra|IN|19.23|72.86|610|
3698350|Chiclayo|Lambayeque|PE|-6.77|-79.85|609|
468902|Yaroslavl|Yaroslavl Oblast|RU|57.63|39.87|609|
2711537|Gothenburg|Västra Götaland|SE|57.71|11.97|608|
1859730|Kawaguchi|Saitama|JP|35.81|139.71|607|
13118225|Bukit Rahman Putra|Selangor|MY|3.22|101.56|607|
1175892|Jhang Sadr|Punjab|PK|31.27|72.32|607|
106281|Ha'il|Ha'il Region|SA|27.52|41.69|606|
1276032|Bhavnagar|Gujarat|IN|21.76|72.15|606|
1020098|Benoni|Gauteng|ZA|-26.19|28.32|605|
2013348|Vladivostok|Primorye|RU|43.11|131.87|605|
3515001|Tuxtla|Chiapas|MX|16.75|-93.12|604|
703845|Kryvyy Rih|Dnipropetrovsk|UA|47.91|33.39|604|
1796663|Sanming|Fujian|CN|26.25|117.62|602|
1176615|Islamabad|Islamabad|PK|33.72|73.04|602|1
1257416|Sāngli|Maharashtra|IN|16.85|74.56|601|
1269317|Jamnagar|Gujarat|IN|22.47|70.07|601|
3347762|Lubango|Huíla|AO|-14.92|13.49|601|
1282898|Pokhara|Gandaki Pradesh|NP|28.27|83.97|600|
2034786|Shuangyashan|Heilongjiang|CN|46.68|131.13|600|
64021|Borama|Awdal|SO|9.94|43.18|598|
1802204|Luancheng|Hebei|CN|37.88|114.65|597|
532096|Makhachkala|Dagestan|RU|42.98|47.50|596|
1846898|Anyang-si|Gyeonggi-do|KR|37.39|126.93|596|
3348313|Huambo|Huambo|AO|-12.78|15.74|595|
1216265|Samarkand|Samarqand Region|UZ|39.65|66.96|595|
13512502|Mengzi|Yunnan|CN|23.37|103.38|595|
1860827|Kagoshima|Kagoshima|JP|31.57|130.55|595|
78754|Mukalla|Muhafazat Hadramaout|YE|14.54|49.12|595|
118743|Rasht|Gilan Province|IR|37.28|49.59|595|
3430863|Mar del Plata|Buenos Aires|AR|-38.00|-57.56|593|
2928810|Essen|North Rhine-Westphalia|DE|51.46|7.01|593|
360829|Al Maḩallah al Kubrá|Gharbia|EG|30.97|31.17|593|
2514256|Málaga|Andalusia|ES|36.72|-4.42|592|
1165221|Shekhupura|Punjab|PK|31.71|73.99|591|
2033370|Yingkou|Liaoning|CN|40.66|122.23|591|
1785018|Zhangzhou|Fujian|CN|24.51|117.66|590|
3520339|Reynosa|Tamaulipas|MX|26.08|-98.28|589|
12382296|Thuận An|Ho Chi Minh City (HCMC)|VN|10.92|106.71|589|
2935517|Dortmund|North Rhine-Westphalia|DE|51.51|7.47|588|
4347778|Baltimore|Maryland|US|39.29|-76.61|586|
1732747|Pelentong|Johor|MY|1.52|103.82|584|
1646448|Cimahi|West Java|ID|-6.87|107.54|582|
3458449|Londrina|Paraná|BR|-23.31|-51.16|581|
3688465|Bucaramanga|Santander Department|CO|7.13|-73.12|581|
3176219|Genoa|Liguria|IT|44.40|8.94|580|
1863440|Hachiōji|Tokyo|JP|35.66|139.32|579|
1734759|Malacca|Melaka|MY|2.20|102.24|579|
1572151|Nha Trang|Khanh Hoa|VN|12.25|109.19|579|
128234|Kerman|Kerman|IR|30.28|57.08|578|
121801|Orūmīyeh|West Azerbaijan|IR|37.55|45.08|577|
7627067|Bahçelievler|Istanbul|TR|41.00|28.86|577|
347497|Tanta|Gharbia|EG|30.79|31.00|577|
1269321|Jammu|Jammu and Kashmir|IN|32.74|74.86|576|
10063567|Iskandar Puteri|Johor|MY|1.39|103.62|576|
1720681|Calamba|Calabarzon|PH|14.21|121.17|575|
3515428|Tlalpan|Mexico City|MX|19.30|-99.16|575|
1140026|Herāt|Herat|AF|34.35|62.20|574|
1812256|Dongsheng|Inner Mongolia|CN|39.82|109.98|574|
1177654|Gujrat|Punjab|PK|32.57|74.08|574|
1489425|Tomsk|Tomsk Oblast|RU|56.50|84.98|574|
738377|Ümraniye|Istanbul|TR|41.02|29.12|573|
1529195|Shihezi|Xinjiang|CN|44.30|86.04|573|
184622|Nakuru|Nakuru County|KE|-0.31|36.07|571|
5969782|Hamilton|Ontario|CA|43.25|-79.85|569|
248946|Irbid|Irbid|JO|32.56|35.85|569|
2643123|Manchester|England|GB|53.48|-2.24|569|
1736376|Kota Bharu|Kelantan|MY|6.12|102.24|569|
6159905|Surrey|British Columbia|CA|49.11|-122.83|568|
2542715|Meknes|Fes-Meknes|MA|33.89|-5.55|568|
3875024|Puente Alto|Santiago Metropolitan|CL|-33.61|-70.58|568|
369004|Nyala|Southern Darfur|SD|12.05|24.88|566|
2033675|Xinmin|Liaoning|CN|41.99|122.83|566|
2935022|Dresden|Saxony|DE|51.05|13.74|565|
515003|Orenburg|Orenburg Oblast|RU|51.77|55.10|565|
5454711|Albuquerque|New Mexico|US|35.08|-106.65|565|
1275362|Bokāro|Jharkhand|IN|23.67|86.15|564|
343300|Asmara|Maekel|ER|15.34|38.93|564|1
1164408|Sukkur|Sindh|PK|27.70|68.86|564|
5263045|Milwaukee|Wisconsin|US|43.04|-87.91|564|
1791544|Wenchang|Hainan|CN|19.55|110.80|561|
2338900|Ile-Ife|Osun State|NG|7.48|4.56|560|
2340451|Gombe|Gombe State|NG|10.29|11.17|560|
1877449|Hamhŭng|South Hamgyong|KP|39.92|127.54|559|
1503901|Kemerovo|Kuzbass|RU|55.35|86.10|559|
98854|Nasiriyah|Dhi Qar|IQ|31.06|46.26|558|
1018725|Bloemfontein|Free State|ZA|-29.12|26.21|557|
2638077|Sheffield|England|GB|53.38|-1.47|557|
3536729|Santiago de Cuba|Santiago de Cuba Province|CU|20.02|-75.82|556|
3515807|Cuautitlán Izcalli|México|MX|19.64|-99.22|555|
3351663|Benguela|Benguela|AO|-12.58|13.40|555|
1814760|Chuxiong|Yunnan|CN|25.04|101.55|555|
7648070|Balbala|Djibouti|DJ|11.56|43.11|554|
1807689|Huaihua|Hunan|CN|27.56|110.00|553|
1794140|Sishui|Shandong|CN|35.65|117.28|552|
1699076|Muntinlupa|Calabarzon|PH|14.39|121.05|552|
1159301|Zahedan|Sistan and Baluchestan|IR|29.50|60.86|552|
1670029|Banqiao|Taipei|TW|25.01|121.47|551|
1261977|Nanded|Maharashtra|IN|19.16|77.31|551|
1265873|Kozhikode|Kerala|IN|11.25|75.78|550|
8335361|Ulanqab|Inner Mongolia|CN|40.99|113.13|550|
2243271|Cabinda|Cabinda|AO|-5.56|12.19|550|
2566636|Ajegunle|Lagos|NG|6.45|3.33|550|
786714|Pristina|Pristina|XK|42.67|21.17|550|1
10276592|Ogbia|Bayelsa State|NG|4.69|6.32|550|
2036581|Jiamusi|Heilongjiang|CN|46.80|130.31|550|
1529376|Korla|Xinjiang|CN|41.76|86.15|549|
1266285|Kolhāpur|Maharashtra|IN|16.70|74.23|549|
3662762|Porto Velho|Rondônia|BR|-8.76|-63.90|549|
3836873|San Miguel de Tucumán|Tucuman|AR|-26.82|-65.21|549|
1735227|Kuantan|Pahang|MY|3.81|103.33|548|
694423|Sevastopol|Sevastopol City|UA|44.61|33.52|548|
1261529|Nellore|Andhra Pradesh|IN|14.45|79.99|548|
2944388|Bremen|Bremen|DE|53.08|8.81|547|
1791779|Wanning|Hainan|CN|18.80|110.38|546|
2325330|Owerri|Imo State|NG|5.48|7.03|545|
6847550|Kota Kuala Muda|Kedah|MY|5.59|100.37|545|
1735498|Sungai Petani|Kedah|MY|5.65|100.49|545|
1788450|Xinzhou|Shanxi|CN|38.41|112.73|545|
11209896|Kotō|Kumamoto|JP|32.78|130.75|544|
1270752|Kalaburagi|Karnataka|IN|17.34|76.84|543|
5318313|Tucson|Arizona|US|32.22|-110.93|543|
7795834|Selayang Baru Utara|Selangor|MY|3.25|101.67|542|
593116|Vilnius|Vilnius|LT|54.69|25.28|542|1
1279159|Ajmer|Rajasthan|IN|26.45|74.64|542|
1798821|Pingdu|Shandong|CN|36.78|119.95|542|
5350937|Fresno|California|US|36.75|-119.77|542|
154380|Mbeya|Mbeya|TZ|-8.90|33.45|542|
3459505|Juiz de Fora|Minas Gerais|BR|-21.76|-43.35|541|
11524601|Jebel Ali|Dubai|AE|25.00|55.11|541|
2346229|Calabar|Cross River State|NG|4.96|8.33|540|
2540483|Oujda|Oriental|MA|34.68|-1.91|540|
1496990|Novokuznetsk|Kuzbass|RU|53.76|87.14|540|
500096|Ryazan’|Ryazan Oblast|RU|54.63|39.70|539|
1806445|Ji’an|Jiangxi|CN|27.12|114.98|539|
1166548|Sahiwal|Punjab|PK|30.67|73.10|538|
304531|Mersin|Mersin|TR|36.81|34.64|538|
10346824|Nilüfer|Bursa Province|TR|40.21|28.92|536|
2644688|Leeds|England|GB|53.80|-1.55|536|
3088171|Poznań|Greater Poland|PL|52.41|16.93|536|
1529660|Aqsu|Xinjiang|CN|41.18|80.28|536|
2344082|Ebute Ikorodu|Lagos|NG|6.60|3.49|536|
3407669|Ananindeua|Pará|BR|-1.37|-48.37|536|
1793424|Tanggu|Tianjin|CN|39.02|117.65|535|
1732722|Pasir Gudang|Johor|MY|1.46|103.91|535|
580497|Astrakhan|Astrakhan Oblast|RU|46.35|48.04|534|
1168718|Okara|Punjab|PK|30.81|73.45|534|
10943053|Nansana|Central Region|UG|0.36|32.53|533|
1842943|Kimhae|Gyeongsangnam-do|KR|35.23|128.88|532|
172955|Ar Raqqah|Raqqa|SY|35.95|39.01|532|
6325494|Québec|Quebec|CA|46.81|-71.21|532|
3827409|Cuauhtémoc|Mexico City|MX|19.45|-99.15|532|
1796068|Shangluo|Shaanxi|CN|33.87|109.93|532|
1862627|Himeji|Hyōgo|JP|34.82|134.70|530|
3680656|Ibagué|Tolima Department|CO|4.44|-75.20|530|
2803138|Antwerp|Flanders|BE|51.22|4.40|529|
359783|Assiut|Asyut|EG|27.18|31.18|529|
132144|Hamadān|Hamadan Province|IR|34.80|48.51|528|
1806488|Qionghai|Hainan|CN|19.24|110.46|528|
6316406|Aparecida de Goiânia|Goiás|BR|-16.82|-49.24|528|
1816080|Cangzhou|Hebei|CN|38.31|116.85|528|
1194041|Mohammadpur|Rajshahi Division|BD|24.90|88.53|528|
1625812|Surakarta|Central Java|ID|-7.56|110.83|527|
1786060|Yuanping|Shanxi|CN|38.72|112.76|526|
3583361|San Salvador|San Salvador Department|SV|13.69|-89.19|526|1
1816705|Beihai|Guangxi|CN|21.48|109.12|525|
298117|Van|Van|TR|38.49|43.38|525|
5389489|Sacramento|California|US|38.58|-121.49|525|
1565019|Thủ Đức|Ho Chi Minh City (HCMC)|VN|10.85|106.77|525|
738329|Üsküdar|Istanbul|TR|41.02|29.01|524|
511565|Penza|Penza Oblast|RU|53.20|45.01|524|
1133616|Mazār-e Sharīf|Balkh|AF|36.71|67.11|523|
1138336|Kandahār|Kandahar|AF|31.61|65.71|523|
1808392|Hengshui|Hebei|CN|37.74|115.68|522|
1273313|Dehradun|Uttarakhand|IN|30.32|78.03|522|
1272013|Erode|Tamil Nadu|IN|11.34|77.73|522|
2996944|Lyon|Auvergne-Rhône-Alpes|FR|45.75|4.85|521|
3838233|Salta|Salta|AR|-24.81|-65.42|521|
3447779|Serra|Espírito Santo|BR|-20.13|-40.31|521|
747340|Esenler|Istanbul|TR|41.04|28.88|520|
12446699|Daxing’anling|Heilongjiang|CN|52.33|124.71|520|
1568574|Qui Nhon|Gia Lai|VN|13.78|109.22|519|
361320|Al Fayyum|Faiyum|EG|29.31|30.84|519|
1272175|Durgapur|West Bengal|IN|23.52|87.31|519|
1849053|Utsunomiya|Tochigi|JP|36.57|139.88|519|
4011743|Victoria de Durango|Durango|MX|24.02|-104.66|519|
3470142|Belford Roxo|Rio de Janeiro|BR|-22.76|-43.40|518|
2267057|Lisbon|Lisbon|PT|38.73|-9.15|518|1
1167460|Rahim Yar Khan|Punjab|PK|28.42|70.30|517|
1253894|Ulhasnagar|Maharashtra|IN|19.22|73.15|517|
1806466|Guangyuan|Sichuan|CN|32.44|105.82|516|
1264773|Loni|Uttar Pradesh|IN|28.75|77.29|516|
1256525|Siliguri|West Bengal|IN|26.71|88.43|516|
2861650|Nuremberg|Bavaria|DE|49.45|11.08|516|
3456283|Niterói|Rio de Janeiro|BR|-22.88|-43.10|515|
1253914|Ujjain|Madhya Pradesh|IN|23.18|75.78|515|
2910831|Hannover|Lower Saxony|DE|52.37|9.73|515|
2650225|Edinburgh|Scotland|GB|55.95|-3.20|515|
3396016|Macapá|Amapá|BR|0.04|-51.07|513|
1790396|Xianning|Hubei|CN|29.84|114.32|513|
2972315|Toulouse|Occitanie|FR|43.60|1.44|512|
949880|Thembisa|Gauteng|ZA|-26.00|28.23|512|
6201369|Carrefour|Ouest|HT|18.53|-72.40|511|
1926099|Matsuyama|Ehime|JP|33.84|132.77|511|
1275610|Bilimora|Gujarat|IN|20.77|72.96|511|
1174625|Kasur|Punjab|PK|31.12|74.45|511|
4180439|Atlanta|Georgia|US|33.75|-84.39|511|
3523466|Heroica Matamoros|Tamaulipas|MX|25.88|-97.50|511|
1703417|Makati City|National Capital Region|PH|14.55|121.03|510|
2034414|Tonghua|Jilin|CN|41.72|125.93|510|
12492662|Mianzhu, Deyang, Sichuan|Sichuan|CN|31.34|104.22|510|
523750|Naberezhnyye Chelny|Tatarstan Republic|RU|55.74|52.42|510|
535121|Lipetsk|Lipetsk Oblast|RU|52.59|39.55|510|
2314705|Kikwit|Kwilu|CD|-5.04|18.82|509|
3463237|Florianópolis|Santa Catarina|BR|-27.60|-48.55|509|
1909733|Banan|Chongqing|CN|29.38|106.54|509|
2155472|Newcastle|New South Wales|AU|-32.93|151.78|508|
1818446|Tuen Mun|Tuen Mun|HK|22.39|113.97|508|
1785036|Zhangye|Gansu|CN|38.93|100.45|507|
548408|Kirov|Kirov Oblast|RU|58.60|49.66|507|
1280849|Kashgar|Xinjiang|CN|39.47|75.99|507|
12750654|Mukim Pulai|Johor|MY|1.53|103.67|506|
103630|Najrān|Najran Region|SA|17.49|44.13|506|
1784130|Zhoukou|Henan|CN|33.61|114.65|505|
2879139|Leipzig|Saxony|DE|51.34|12.37|505|
1798760|Pingliang|Gansu|CN|35.54|106.69|505|
2934691|Duisburg|North Rhine-Westphalia|DE|51.43|6.77|504|
1278314|Āsansol|West Bengal|IN|23.68|86.98|504|
143127|Arāk|Markazi|IR|34.09|49.70|504|
3880980|Maipú|Santiago Metropolitan|CL|-33.51|-70.77|504|
627907|Homyel'|Homyel’ Voblasc’|BY|52.43|30.98|501|
610611|Aktobe|Aktobe|KZ|50.28|57.21|501|
1733432|Kota Kinabalu|Sabah|MY|5.97|116.07|500|
2591976|Talatona|Luanda|AO|-8.92|13.19|500|
1732724|Kampung Larkin Lama|Johor|MY|1.50|103.74|500|
12514556|Kota Damansara|Selangor|MY|3.15|101.58|500|
1176358|Jalalpur Pirwala|Punjab|PK|29.51|71.22|500|
1263780|Mangaluru|Karnataka|IN|12.92|74.86|499|
1783988|Zhucheng|Shandong|CN|35.99|119.40|499|
3668605|Santa Marta|Magdalena Department|CO|11.24|-74.19|499|
1857553|Matsudo|Chiba|JP|35.78|139.90|499|
1462674|Hāthazāri|Chittagong|BD|22.51|91.81|498|
1707267|Lapu-Lapu City|Central Visayas|PH|10.31|123.95|498|
609655|Karagandy|Karaganda|KZ|49.80|73.10|498|
1802238|Loudi|Hunan|CN|27.73|111.99|497|
2644210|Liverpool|England|GB|53.41|-2.98|497|
1818920|Sha Tin|Sha Tin|HK|22.38|114.18|495|
1180289|Dera Ghazi Khan|Punjab|PK|30.05|70.64|494|
1808747|Hecun|Hebei|CN|36.53|114.11|494|
1862752|Higashiosaka|Osaka|JP|34.67|135.58|494|
1168021|Pindi Bhattian|Punjab|PK|31.90|73.27|493|
569696|Cheboksary|Chuvash Republic|RU|56.13|47.25|492|
1839071|Pohang|Gyeongsangbuk-do|KR|36.03|129.36|492|
1795928|Shanwei|Guangdong|CN|22.78|115.35|492|
3674453|Montería|Córdoba|CO|8.75|-75.88|491|
181032|Ruiru|Kiambu County|KE|-1.15|36.96|490|
3666304|Valledupar|Cesar Department|CO|10.47|-73.25|490|
1276533|Belagavi|Karnataka|IN|15.85|74.50|490|
292932|Ajman|Ajman|AE|25.40|55.48|490|
9931406|Jianshui|Yunnan|CN|24.28|101.22|490|
7628420|Sancaktepe|Istanbul|TR|41.00|29.23|490|
377039|Port Sudan|Red Sea|SD|19.62|37.22|490|
3515302|Toluca|México|MX|19.29|-99.65|489|
3532624|Ciudad López Mateos|México|MX|19.54|-99.23|489|
360890|Al Khuşūş|Qalyubia|EG|30.15|31.32|489|
1846266|Jeju City|Jeju-do|KR|33.51|126.52|489|
3099434|Gdańsk|Pomerania|PL|54.35|18.65|487|
4164138|Miami|Florida|US|25.77|-80.19|487|
5074472|Omaha|Nebraska|US|41.26|-95.94|486|
1855207|Nishinomiya|Hyōgo|JP|34.72|135.33|486|
2593460|Masina|Kinshasa|CD|-4.38|15.39|485|
1257806|Sahāranpur|Uttar Pradesh|IN|29.97|77.55|485|
1253286|Vellore|Tamil Nadu|IN|12.92|79.13|485|
1858311|Kurashiki|Okayama|JP|34.58|133.77|484|
3467693|Campos dos Goytacazes|Rio de Janeiro|BR|-21.75|-41.33|484|
1730737|Angeles City|Central Luzon|PH|15.15|120.58|483|
1276058|Bhātpāra|West Bengal|IN|22.87|88.40|483|
333795|Jijiga|Somali|ET|9.35|42.80|483|
480562|Tula|Tula Oblast|RU|54.20|37.62|483|
98860|Najaf|Najaf|IQ|32.03|44.35|483|
4487042|Raleigh|North Carolina|US|35.77|-78.64|482|
1710914|Imus|Calabarzon|PH|14.43|120.94|482|
1789647|Xichang|Sichuan|CN|27.90|102.26|482|
1264115|Malegaon|Maharashtra|IN|20.55|74.53|481|
1785462|Zaoyang|Hubei|CN|32.13|112.75|481|
3448639|São José do Rio Preto|São Paulo|BR|-20.82|-49.38|480|
3466537|Caxias do Sul|Rio Grande do Sul|BR|-29.17|-51.18|480|
7701384|Karabağlar|İzmir Province|TR|38.38|27.13|479|
2327220|Okene|Kogi State|NG|7.55|6.24|479|
1833788|Uijeongbu-si|Gyeonggi-do|KR|37.74|127.05|479|
2654675|Bristol|England|GB|51.46|-2.60|479|
1006984|East London|Eastern Cape|ZA|-33.02|27.91|479|
13527052|Chéngguān Qū|Tibet|CN|29.64|91.04|478|
111822|Yazd|Yazd Province|IR|31.90|54.37|478|
57289|Hargeysa|Woqooyi Galbeed|SO|9.56|44.06|478|
1854487|Ōita|Oita|JP|33.23|131.60|478|
1805741|Jincheng|Shanxi|CN|35.50|112.83|477|
1808106|Hongjiang|Hunan|CN|27.11|110.00|476|
8440756|Modīnagar|Uttar Pradesh|IN|28.83|77.57|476|
6696918|Taoyuan|Taiwan|TW|24.99|121.30|476|
198629|Eldoret|Uasin Gishu County|KE|0.52|35.27|476|
4393217|Kansas City|Missouri|US|39.10|-94.58|475|
1787765|Yan’an|Shaanxi|CN|36.60|109.49|475|
554234|Kaliningrad|Kaliningrad Oblast|RU|54.71|20.51|475|
785842|Skopje|Grad Skopje|MK|42.00|21.43|475|1
2057087|Kupang|East Nusa Tenggara|ID|-10.17|123.61|475|
944385|Vereeniging|Gauteng|ZA|-26.67|27.93|475|
2747373|The Hague|South Holland|NL|52.08|4.30|474|
5367929|Long Beach|California|US|33.77|-118.19|474|
1271439|Gaya|Bihar|IN|24.80|85.00|474|
1711005|Iloilo|Western Visayas|PH|10.70|122.56|474|
1794794|Shouguang|Shandong|CN|36.88|118.74|474|
1805680|Jingdezhen|Jiangxi|CN|29.29|117.21|474|
2513416|Murcia|Murcia|ES|37.99|-1.13|472|
5304391|Mesa|Arizona|US|33.42|-111.82|472|
6324729|Halifax|Nova Scotia|CA|44.64|-63.58|472|
153220|Morogoro|Morogoro|TZ|-6.82|37.66|471|
1700925|Marikina City|National Capital Region|PH|14.65|121.11|471|
2544571|Kenitra|Rabat-Salé-Kénitra|MA|34.26|-6.58|471|
288967|Seeb|Muscat|OM|23.67|58.19|471|
1646511|Cilegon|Banten|ID|-6.01|106.05|470|
700569|Mykolayiv|Mykolaiv|UA|46.98|31.99|470|
1863917|Fukuyama|Hiroshima|JP|34.48|133.37|469|
5139568|Staten Island|New York|US|40.56|-74.14|469|
1799846|Nanping|Fujian|CN|26.64|118.17|468|
3672486|Pereira|Risaralda Department|CO|4.81|-75.69|467|
4018390|Ciudad Apodaca|Nuevo León|MX|25.78|-100.19|467|
3448877|São João de Meriti|Rio de Janeiro|BR|-22.80|-43.37|467|
1278840|Ambattur|Tamil Nadu|IN|13.10|80.16|466|
1860243|Kanazawa|Ishikawa|JP|36.60|136.62|466|
336014|Gonder|Amhara|ET|12.60|37.47|466|
1701966|Mandaluyong City|National Capital Region|PH|14.58|121.04|466|
3592519|Mixco|Guatemala|GT|14.63|-90.61|466|
1840898|Paju|Gyeonggi-do|KR|37.76|126.77|466|
6317370|Jardim Presidente Dutra|São Paulo|BR|-23.43|-46.43|465|
2036109|Longshan|Jilin|CN|42.89|125.14|465|
2338325|Ikare|Ondo State|NG|7.53|5.75|465|
11592397|Nova Vida|Luanda|AO|-8.91|13.22|465|
1562414|Vũng Tàu|Ho Chi Minh City (HCMC)|VN|10.35|107.08|465|
3632998|Maracay|Aragua|VE|10.25|-67.59|465|
2294877|Tamale|Northern|GH|9.40|-0.84|464|
1786112|Heyuan|Guangdong|CN|23.73|114.68|464|
1583518|Dĩ An|Ho Chi Minh City (HCMC)|VN|10.91|106.77|463|
231165|Kira|Central Region|UG|0.40|32.63|463|
355449|Esna|Qena|EG|25.29|32.55|463|
1792359|Huangshan|Anhui|CN|29.71|118.31|461|
170017|Ḩamāh|Hama|SY|35.13|36.76|461|
1269407|Jalgaon|Maharashtra|IN|21.00|75.57|460|
1265491|Kurnool|Andhra Pradesh|IN|15.83|78.04|460|
2318044|Yola|Adamawa|NG|9.21|12.48|460|
2034439|Tieling|Liaoning|CN|42.29|123.84|460|
1568510|Rạch Giá|An Giang|VN|10.01|105.08|460|
1865387|Amagasaki|Hyōgo|JP|34.72|135.42|460|
1636544|Manado|North Sulawesi|ID|1.48|124.85|459|
3651297|Santo Domingo de los Colorados|Santo Domingo de los Tsáchilas|EC|-0.25|-79.18|459|
163345|Ţarţūs|Tartus|SY|34.89|35.89|458|
331180|Mek'ele|Tigray|ET|13.50|39.48|458|
330186|Nazrēt|Oromiya|ET|8.55|39.27|457|
5417598|Colorado Springs|Colorado|US|38.83|-104.82|457|
3939459|Huancayo|Junin|PE|-12.07|-75.21|456|
99347|Al Hillah|Babil|IQ|32.46|44.42|456|
2312895|Mbandaka|Équateur|CD|0.05|18.26|455|
2239862|Malanje|Malanje|AO|-9.54|16.34|455|
1873757|Namp’o|Nampo|KP|38.74|125.41|455|
4005867|Ciudad General Escobedo|Nuevo León|MX|25.80|-100.32|455|
1729564|Bacolod City|Western Visayas|PH|10.67|122.95|455|
4791259|Virginia Beach|Virginia|US|36.85|-75.98|455|
1792260|Wafangdian|Liaoning|CN|39.62|122.01|454|
1701500|Mansilingan|Western Visayas|PH|10.63|122.98|454|
158597|Kahama|Shinyanga|TZ|-3.83|32.60|454|
1675151|Hsinchu|Taiwan|TW|24.80|120.97|454|
8469284|Katsushika|Tokyo|JP|35.73|139.85|453|
320857|Bornova|İzmir Province|TR|38.48|27.24|452|
1258662|Rāmgundam|Telangana|IN|18.80|79.45|452|
321836|Batman|Batman|TR|37.89|41.13|452|
1784818|Yongji|Shanxi|CN|34.87|110.44|452|
1803245|Lishui|Zhejiang|CN|28.46|119.91|451|
1253986|Udaipur|Rajasthan|IN|24.59|73.71|451|
326282|Warder|Somali|ET|6.97|45.34|450|
8505006|Wenshan City|Yunnan|CN|23.36|104.25|450|
449504|Eslamshahr|Tehran|IR|35.55|51.24|450|
373303|Juba|Central Equatoria|SS|4.85|31.58|450|1
8074174|Muratpaşa|Antalya|TR|36.89|30.76|450|
1591527|Bắc Giang|Bac Ninh|VN|21.27|106.19|450|
298333|Şanlıurfa|Şanlıurfa|TR|37.17|38.79|450|
538560|Kursk|Kursk Oblast|RU|51.73|36.18|449|
1348843|Maheshtala|West Bengal|IN|22.51|88.25|448|
1573517|Nam Định|Ninh Binh|VN|20.43|106.18|448|
2501152|Constantine|Constantine|DZ|36.37|6.61|448|
1260107|Patiāla|Punjab|IN|30.34|76.39|446|
1017780|Boksburg|Gauteng|ZA|-26.21|28.26|445|
1816858|Basuo|Hainan|CN|19.10|108.67|444|
3403642|Campina Grande|Paraíba|BR|-7.23|-35.88|444|
4006702|Ensenada|Baja California|MX|31.87|-116.60|444|
315808|Elazığ|Elazığ|TR|38.67|39.22|443|
3459462|Jundiaí|São Paulo|BR|-23.19|-46.88|443|
3514450|Xochimilco|Mexico City|MX|19.25|-99.10|442|
1256409|Shyamnagar|West Bengal|IN|22.83|88.37|442|
1715430|Dasmariñas|Calabarzon|PH|14.33|120.94|442|
1813171|Zhangjiajie|Hunan|CN|29.13|110.48|442|
1635882|Mataram|West Nusa Tenggara|ID|-8.58|116.12|441|
2286304|Korhogo|Savanes District|CI|9.46|-5.63|441|
3453643|Piracicaba|São Paulo|BR|-22.73|-47.65|441|
1864092|Fujisawa|Kanagawa|JP|35.35|139.48|440|
2374775|Bissau|Bissau|GW|11.86|-15.60|440|1
1786546|Zhongxiang|Hubei|CN|31.17|112.58|439|
1734052|Sandakan|Sabah|MY|5.84|118.12|439|
1308465|Mawlamyine|Mon|MM|16.49|97.63|439|
6050610|Laval|Quebec|CA|45.57|-73.69|438|
2512989|Palma|Balearic Islands|ES|39.57|2.65|438|
3456814|Montes Claros|Minas Gerais|BR|-16.73|-43.86|438|
1869012|Sunch’ŏn|South Pyongan|KP|39.43|125.93|437|
7628416|Sultangazi|Istanbul|TR|41.11|28.87|437|
2319480|Uyo|Akwa Ibom State|NG|5.05|7.93|437|
2038365|Bei’an|Heilongjiang|CN|48.27|126.60|436|
1273368|Davangere|Karnataka|IN|14.47|75.93|435|
1801582|Macheng|Hubei|CN|31.18|115.02|435|
2352379|Ado-Ekiti|Ekiti State|NG|7.62|5.22|435|
3675443|Manizales|Caldas Department|CO|5.07|-75.51|434|
1841246|Masan|Gwangju|KR|35.13|126.83|434|
1586896|Buôn Ma Thuột|Dak Lak|VN|12.67|108.04|434|
487846|Stavropol|Stavropol Kray|RU|45.03|41.96|434|
1794328|Shuozhou|Shanxi|CN|39.32|112.42|434|
1859924|Kashiwa|Chiba|JP|35.86|139.98|433|
2327735|Ogbomoso|Oyo State|NG|8.13|4.24|433|
293397|Tel Aviv|Tel Aviv|IL|32.08|34.78|433|
3688452|Buenaventura|Valle del Cauca Department|CO|3.58|-77.00|432|
940909|Welkom|Free State|ZA|-27.98|26.74|432|
1818953|Sham Shui Po|Sham Shui Po District|HK|22.33|114.16|431|
1857871|Machida|Tokyo|JP|35.54|139.45|431|
359493|Zagazig|Sharqia|EG|30.59|31.50|430|
361055|Ismailia|Ismailia|EG|30.60|32.27|429|
1806097|Ningde|Fujian|CN|26.66|119.52|429|
1279105|Akola|Maharashtra|IN|20.71|77.00|429|
13608165|Kima Kieza|Luanda|AO|-8.83|13.30|429|
3941584|Cusco|Cuzco Department|PE|-13.53|-71.97|428|
1279945|Jiuquan|Gansu|CN|39.74|98.52|428|
3514783|Veracruz|Veracruz|MX|19.18|-96.14|428|
571476|Bryansk|Bryansk Oblast|RU|53.27|34.32|427|
741763|Maltepe|Istanbul|TR|40.94|29.16|427|
584923|Sumgayit|Sumqayit|AZ|40.59|49.67|427|
1163964|Tando Bago|Sindh|PK|24.79|68.97|427|
1734705|Kuala Terengganu|Terengganu|MY|5.33|103.14|427|
1849814|Toyota|Aichi|JP|35.08|137.15|426|
2313002|Matadi|Bas-Congo|CD|-5.84|13.46|426|
109353|Al Kharj|Riyadh Region|SA|24.16|47.33|425|
1818304|Wong Tai Sin|Wong Tai Sin District|HK|22.35|114.18|425|
2330100|Minna|Niger State|NG|9.62|6.55|425|
13118244|Mandaluyong|National Capital Region|PH|14.58|121.04|425|
3526617|Xalapa de Enríquez|Veracruz|MX|19.53|-96.92|425|
1255783|Rajpur Sonarpur|West Bengal|IN|22.44|88.43|424|
3060972|Bratislava|Bratislava Region|SK|48.15|17.11|424|1
12557764|Taman Petaling|Kuala Lumpur|MY|3.20|101.65|423|
1852139|Shinagawa|Ehime|JP|33.64|133.01|422|
173811|Al Ḩasakah|Al-Hasakah|SY|36.50|40.75|422|
360502|Luxor|Luxor|EG|25.70|32.64|422|
6058560|London|Ontario|CA|42.98|-81.23|422|
343137|Awasa|Sidama Region|ET|7.06|38.48|422|
1049261|Chimoio|Manica|MZ|-19.12|33.48|422|
1163965|Tando Allahyar|Sindh|PK|25.46|68.72|422|
2290486|Daloa|Sassandra-Marahoue|CI|6.88|-6.45|422|
1337233|Bogura|Rajshahi Division|BD|24.85|89.37|422|
7290718|Barra da Tijuca|Rio de Janeiro|BR|-23.00|-43.37|421|
1812749|Dingxi|Gansu|CN|35.57|104.62|421|
2234974|Bamenda|North-West|CM|5.96|10.15|420|
480060|Tver|Tver Oblast|RU|56.86|35.90|420|
1566319|Thái Nguyên|Thai Nguyen|VN|21.59|105.85|420|
3664980|Boa Vista|Roraima|BR|2.82|-60.67|420|
3662574|Rio Branco|Acre|BR|-9.97|-67.81|419|
5378538|Oakland|California|US|37.80|-122.27|419|
2192362|Christchurch|Canterbury|NZ|-43.53|172.63|419|
1266122|Korba|Chhattisgarh|IN|22.35|82.70|419|
1851100|Takamatsu|Kagawa|JP|34.33|134.05|419|
1819607|Kowloon City|Kowloon City|HK|22.33|114.19|419|
3449433|Santos|São Paulo|BR|-23.96|-46.33|419|
3183875|Tirana|Tirana|AL|41.33|19.82|418|1
3392242|Petrolina|Pernambuco|BR|-9.40|-40.50|418|
3457381|Mauá|São Paulo|BR|-23.67|-46.46|418|
4568127|San Juan|San Juan|PR|18.47|-66.11|418|1
1736309|Alor Setar|Kedah|MY|6.12|100.36|418|
7064006|Tongchuan|Shaanxi|CN|34.90|108.95|418|
1694611|Pasay|National Capital Region|PH|14.54|121.00|417|
3522551|Nuevo Laredo|Tamaulipas|MX|27.48|-99.52|416|
1849876|Toyama|Toyama|JP|36.70|137.22|416|
2528910|Tétouan|Tanger-Tetouan-Al Hoceima|MA|35.58|-5.37|416|
2657896|Zürich|Zurich|CH|47.37|8.55|415|
6947640|Beylikdüzü|Istanbul|TR|40.98|28.64|415|
1562820|Việt Trì|Phu Tho|VN|21.32|105.40|415|
3532497|Azcapotzalco|Mexico City|MX|19.49|-99.19|415|
4174757|Tampa|Florida|US|27.95|-82.46|415|
234179|Bunamwaya|Central Region|UG|0.25|32.56|413|
532288|Magnitogorsk|Chelyabinsk|RU|53.40|59.01|413|
4553433|Tulsa|Oklahoma|US|36.15|-95.99|413|
1269006|Jhānsi|Uttar Pradesh|IN|25.46|78.58|413|
1818506|Tseung Kwan O|Sai Kung District|HK|22.33|114.25|413|
3645532|Ciudad Bolívar|Bolívar|VE|8.12|-63.55|413|
1762110|Kampung Kangkar Teberau|Johor|MY|1.53|103.75|412|
2285853|Koumassi|Abidjan Autonomous District|CI|5.30|-3.97|412|
3985241|San Nicolás de los Garza|Nuevo León|MX|25.74|-100.30|412|
1809152|Guyuan|Ningxia|CN|36.01|106.28|412|
5037649|Minneapolis|Minnesota|US|44.98|-93.26|411|
2082600|Jayapura|Papua|ID|-2.53|140.72|411|
8629640|Thoothukudi|Tamil Nadu|IN|8.77|78.13|411|
143083|Ardabīl|Ardabil Province|IR|38.25|48.29|411|
1276509|Ballari|Karnataka|IN|15.14|76.92|410|
2038120|Chaoyang|Liaoning|CN|41.57|120.46|410|
281133|Gaza|Gaza Strip|PS|31.50|34.47|410|
3457671|Maringá|Paraná|BR|-23.43|-51.94|410|
1848313|Yokosuka|Kanagawa|JP|35.28|139.67|409|
353802|Kom Ombo|Aswan|EG|24.48|32.95|409|
1856177|Nagasaki|Nagasaki|JP|32.75|129.88|409|
1281019|Gujangbagh|Xinjiang|CN|37.11|79.93|409|
3981369|Tonalá|Jalisco|MX|20.62|-103.24|409|
1801455|Zhijiang|Hubei|CN|30.42|111.75|408|
3703443|Panama City|Panamá|PA|8.99|-79.52|408|1
204405|Uvira|South Kivu|CD|-3.40|29.14|407|
1862540|Hirakata|Osaka|JP|34.81|135.65|406|
555312|Ivanovo|Ivanovo Oblast|RU|57.00|40.97|406|
3644768|Cumaná|Sucre|VE|10.46|-64.18|406|
971421|Newcastle|KwaZulu-Natal|ZA|-27.76|29.93|405|
1842225|Gumi|Gyeongsangbuk-do|KR|36.11|128.34|405|
3078610|Brno|South Moravian|CZ|49.20|16.61|404|
2036389|Jixi|Heilongjiang|CN|45.29|130.96|404|
3464739|Diadema|São Paulo|BR|-23.69|-46.62|404|
1735634|Kuching|Sarawak|MY|1.55|110.33|403|
1863641|Gifu|Gifu|JP|35.42|136.76|403|
3402655|Caruaru|Pernambuco|BR|-8.28|-35.98|402|
1792621|Tongling|Anhui|CN|30.95|117.78|402|
1682812|Tarlac City|Central Luzon|PH|15.48|120.60|402|
1849837|Toyonaka|Osaka|JP|34.78|135.47|402|
372753|Kassala|Kassala|SD|15.45|36.40|401|
1856717|Miyazaki|Miyazaki|JP|31.92|131.42|401|
7732748|Lekki|Lagos|NG|6.45|3.48|401|
3899539|Antofagasta|Antofagasta|CL|-23.65|-70.40|401|
1276300|Bhāgalpur|Bihar|IN|25.24|86.97|400|
1279290|Agartala|Tripura|IN|23.84|91.28|400|
2347209|Bida|Niger State|NG|9.08|6.01|400|
217695|Bunia|Ituri|CD|1.56|30.25|399|
323779|Antakya|Hatay|TR|36.21|36.16|399|
9645085|Quận Mười|Ho Chi Minh City (HCMC)|VN|10.77|106.67|399|
10630449|Sunshine Coast|Queensland|AU|-26.66|153.08|399|
191245|Kisumu|Kisumu County|KE|-0.10|34.76|398|
702658|Luhansk|Luhansk|UA|48.57|39.31|398|
1649150|Bengkulu|Bengkulu|ID|-3.80|102.27|397|
3648546|Barinas|Barinas|VE|8.62|-70.23|397|
1808981|Hancheng|Shaanxi|CN|35.46|110.43|397|
3444914|Vitória da Conquista|Bahia|BR|-14.87|-40.84|397|
4281730|Wichita|Kansas|US|37.69|-97.34|396|
2558545|Al Hoceïma|Tanger-Tetouan-Al Hoceima|MA|35.25|-3.94|396|
3083829|Szczecin|West Pomerania|PL|53.43|14.55|396|
3726786|Delmas|Ouest|HT|18.54|-72.30|395|
2036106|Liaozhong|Liaoning|CN|41.51|122.72|395|
3445026|Vila Velha|Espírito Santo|BR|-20.33|-40.29|395|
3181928|Bologna|Emilia-Romagna|IT|44.49|11.34|395|
11523293|Sejong|Sejong-si|KR|36.59|127.29|395|
2591949|Cazenga|Luanda|AO|-8.84|13.28|394|
740264|Samsun|Samsun|TR|41.28|36.34|394|
588409|Tallinn|Harjumaa|EE|59.44|24.75|394|1
149606|Tanga|Tanga|TZ|-5.07|39.10|393|
379003|El Obeid|North Kordofan|SD|13.18|30.22|393|
3347939|Lobito|Benguela|AO|-12.36|13.54|393|
145531|Saurimo|Lunda Sul|AO|-9.66|20.39|393|
3470279|Bauru|São Paulo|BR|-22.31|-49.06|393|
3688928|Bello|Antioquia|CO|6.34|-75.56|393|
3672778|Pasto|Nariño|CO|1.21|-77.28|393|
1810458|Gaomi|Shandong|CN|36.38|119.75|392|
3836277|Santa Fe|Santa Fe|AR|-31.65|-60.71|391|
2282006|San-Pédro|Bas-Sassandra District|CI|4.75|-6.64|391|
1271458|Gauriganj|Uttar Pradesh|IN|26.21|81.69|390|
2331140|Makurdi|Benue State|NG|7.73|8.52|390|
1633034|Palu|Central Sulawesi|ID|-0.91|119.87|390|
2294915|Takoradi|Western|GH|4.90|-1.76|389|
1606590|Samut Prakan|Samut Prakan|TH|13.60|100.60|389|
4671240|Arlington|Texas|US|32.74|-97.11|388|
105072|Khamis Mushait|'Asir Region|SA|18.30|42.73|388|
3660689|Ambato|Tungurahua Province|EC|-1.25|-78.62|387|
3466998|Carapicuíba|São Paulo|BR|-23.52|-46.84|387|
3827598|Ojo de Agua|México|MX|19.68|-99.01|386|
3352136|Windhoek|Khomas Region|NA|-22.56|17.08|386|1
2395914|Abomey-Calavi|Atlantique|BJ|6.45|2.36|386|
2947416|Bochum|North Rhine-Westphalia|DE|51.48|7.22|386|
1851483|Suita|Osaka|JP|34.76|135.52|386|
1175748|Chak Jhumra|Punjab|PK|31.57|73.18|385|
310859|Kahramanmaraş|Kahramanmaraş|TR|37.58|36.93|385|
12159964|Chongzuo|Guangxi|CN|22.38|107.37|385|
1854376|Okazaki|Aichi|JP|34.95|137.17|385|
3514519|Xico|México|MX|19.28|-98.94|384|
3526700|Iztacalco|Mexico City|MX|19.40|-99.10|384|
1268561|Kākināda|Andhra Pradesh|IN|16.96|82.24|384|
3470044|Betim|Minas Gerais|BR|-19.97|-44.20|384|
2515270|Las Palmas de Gran Canaria|Canary Islands|ES|28.10|-15.42|384|
1716771|Cotabato|Autonomous Region in Muslim Mindanao|PH|7.22|124.25|383|
288764|Bawshar|Muscat|OM|23.58|58.40|383|
1265014|Latur|Maharashtra|IN|18.40|76.57|383|
1913154|Tanzhou|Guangdong|CN|22.26|113.47|382|
2179537|Wellington|Wellington Region|NZ|-41.29|174.78|382|1
3996322|Mazatlán|Sinaloa|MX|23.22|-106.42|382|
520494|Nizhny Tagil|Sverdlovsk Oblast|RU|57.92|59.97|381|
4004330|Irapuato|Guanajuato|MX|20.67|-101.36|381|
1861949|Ichinomiya|Aichi|JP|35.30|136.80|380|
359792|Aswān|Aswan|EG|24.09|32.90|380|
1349452|Savar|Dhaka Division|BD|23.85|90.25|379|
675810|Iaşi|Iași County|RO|47.17|27.60|379|
986822|Krugersdorp|Gauteng|ZA|-26.09|27.78|379|
1260482|Pānihāti|West Bengal|IN|22.69|88.37|379|
1185107|Shibganj|Rajshahi Division|BD|25.00|89.32|379|
3402429|Caucaia|Ceará|BR|-3.74|-38.65|378|
3696183|Iquitos|Loreto|PE|-3.75|-73.25|378|
1849846|Toyohashi|Aichi|JP|34.77|137.38|377|
1808212|Hechuan|Chongqing|CN|29.99|106.26|377|
3719028|Pétionville|Ouest|HT|18.51|-72.29|377|
2745912|Utrecht|Utrecht|NL|52.09|5.12|376|
1258932|Rajamahendravaram|Andhra Pradesh|IN|17.01|81.78|376|
3466954|Cariacica|Espírito Santo|BR|-20.26|-40.42|376|
1621177|Yogyakarta|Yogyakarta|ID|-7.80|110.36|376|
1272691|Dhule|Maharashtra|IN|20.90|74.78|376|
1787031|Yanzhou|Shandong|CN|35.55|116.83|376|
1852383|Minato|Wakayama|JP|34.22|135.15|375|
1749822|Puchong|Selangor|MY|3.00|101.62|375|
2326171|Ondo|Ondo State|NG|7.09|4.84|375|
1798632|Pingyin|Shandong|CN|36.28|116.45|375|
1258076|Rohtak|Haryana|IN|28.89|76.59|374|
1182682|Bhawana|Punjab|PK|31.57|72.65|374|
958724|Rustenburg|North West|ZA|-25.67|27.24|374|
5325738|Bakersfield|California|US|35.37|-119.02|374|
2033574|Xuanhua|Hebei|CN|40.61|115.06|373|
939270|Emalahleni|Mpumalanga|ZA|-25.87|29.23|373|
2235189|Bafoussam|West|CM|5.48|10.42|373|
1565022|Thủ Dầu Một|Ho Chi Minh City (HCMC)|VN|10.98|106.65|373|
1851002|Takasaki|Gunma|JP|36.33|139.02|373|
1734810|Seremban|Negeri Sembilan|MY|2.73|101.94|373|
3827408|Miguel Hidalgo|Mexico City|MX|19.43|-99.20|373|
1856215|Nagano|Nagano|JP|36.65|138.18|373|
1734199|Tawau|Sabah|MY|4.24|117.89|373|
2653822|Cardiff|Wales|GB|51.48|-3.18|372|
1814544|Dachang|Shanghai|CN|31.31|121.42|372|
8616121|Đống Đa|Hanoi|VN|21.01|105.83|372|
1106542|Chitungwiza|Harare|ZW|-18.01|31.08|371|
7304020|Fenghuang|Hunan|CN|27.94|109.60|370|
2320576|Umuahia|Abia State|NG|5.52|7.49|370|
3629672|Puerto La Cruz|Anzoátegui|VE|10.21|-64.63|370|
298299|Uşak|Uşak|TR|38.67|29.41|369|
1283613|Bharatpur|Bagmati Province|NP|27.68|84.44|369|
3460644|Itaquaquecetuba|São Paulo|BR|-23.49|-46.35|369|
7483813|Natore|Rajshahi Division|BD|24.41|88.99|369|
353219|6th of October City|Giza|EG|29.82|31.05|369|
2644668|Leicester|England|GB|52.64|-1.13|369|
3466779|Cascavel|Paraná|BR|-24.96|-53.46|368|
2172517|Canberra|Australian Capital Territory|AU|-35.28|149.13|368|1
7535637|Avellaneda|Buenos Aires|AR|-34.66|-58.37|368|
3452465|Praia Grande|São Paulo|BR|-24.01|-46.40|367|
1855612|Nara-shi|Nara|JP|34.69|135.80|367|
3176959|Florence|Tuscany|IT|43.78|11.25|367|
1279228|Ahilyanagar|Maharashtra|IN|19.09|74.74|367|
1259091|Kollam|Kerala|IN|8.88|76.58|367|
8537264|Huanggang|Hubei|CN|30.45|114.87|367|
2654993|Bradford|England|GB|53.79|-1.75|366|
1626381|Sukabumi|West Java|ID|-6.92|106.93|366|
1275637|Bilāspur|Chhattisgarh|IN|22.08|82.16|366|
1703320|Malabon|National Capital Region|PH|14.67|120.94|366|
3463011|Franca|São Paulo|BR|-20.54|-47.40|365|
5150529|Cleveland|Ohio|US|41.50|-81.70|365|
2337181|Iseyin|Oyo State|NG|7.97|3.60|365|
5950268|Etobicoke|Ontario|CA|43.64|-79.57|365|
2318123|Yenagoa|Bayelsa State|NG|4.93|6.27|365|
2341374|Gboko|Benue State|NG|7.32|9.00|365|
13546342|Samba|Luanda|AO|-8.88|13.20|365|
3393536|Olinda|Pernambuco|BR|-8.01|-34.86|365|
1838343|Pyeongtaek|Gyeonggi-do|KR|36.99|127.09|365|
3630297|Petare|Miranda|VE|10.48|-66.81|365|
1588060|Bến Cát|Ho Chi Minh City (HCMC)|VN|11.15|106.60|365|
1817990|Anqiu|Shandong|CN|36.43|119.19|364|
324190|Alanya|Antalya|TR|36.54|32.00|364|
1172128|Larkana|Sindh|PK|27.56|68.21|364|
379062|Al Qadarif|Al Qaḑārif|SD|14.03|35.38|364|
627904|Hrodna|Grodnenskaya|BY|53.68|23.83|364|
1647003|Cibinong|West Java|ID|-6.48|106.85|363|
1169116|Nawabshah|Sindh|PK|26.24|68.40|363|
4335045|New Orleans|Louisiana|US|29.95|-90.08|363|
1678228|Keelung|Taiwan|TW|25.13|121.74|362|
2692969|Malmö|Skåne|SE|55.61|13.00|362|
1805029|Jizhou|Hebei|CN|37.55|115.57|362|
2187404|Manukau City|Auckland|NZ|-36.99|174.88|362|
2441291|Maradi|Maradi Region|NE|13.50|7.10|362|
1182092|Burewala|Punjab|PK|30.17|72.65|362|
6947637|Ataşehir|Istanbul|TR|40.98|29.12|362|
3469968|Blumenau|Santa Catarina|BR|-26.92|-49.07|361|
1799823|Nanqiao|Shanghai|CN|30.92|121.45|361|
1170395|Mingora|Khyber Pakhtunkhwa|PK|34.78|72.36|361|
3389353|Santarém|Pará|BR|-2.44|-54.71|361|
2805753|Wuppertal|North Rhine-Westphalia|DE|51.26|7.15|361|
2014407|Ulan-Ude|Buryatiya Republic|RU|51.83|107.60|360|
11694038|Huocheng|Xinjiang|CN|44.05|80.87|360|
2338400|Ijebu Ode|Ogun State|NG|6.82|3.92|360|
932505|Maseru|Maseru District|LS|-29.32|27.48|360|1
1275960|Bhilwara|Rajasthan|IN|25.35|74.64|359|
5412347|Aurora|Colorado|US|39.73|-104.83|359|
620127|Viciebsk|Vitebsk|BY|55.19|30.20|359|
7628419|Sultanbeyli|Istanbul|TR|40.96|29.27|358|
1516905|Taraz|Zhambyl|KZ|42.90|71.37|358|
1832828|Yangsan|Gyeongsangnam-do|KR|35.34|129.03|358|
1689395|San Jose del Monte|Central Luzon|PH|14.81|121.05|358|
13631407|Abū al-Kahṣīb|Basra|IQ|30.44|47.88|358|
1948005|Gwangmyeong|Gyeonggi-do|KR|37.48|126.87|358|
111453|Zanjan|Zanjan|IR|36.68|48.50|357|
3673899|Neiva|Huila Department|CO|2.93|-75.28|357|
2112539|Iwaki|Fukushima|JP|37.05|140.88|357|
473247|Vladimir|Vladimir Oblast|RU|56.14|40.40|357|
1026014|Tete|Tete|MZ|-16.16|33.59|357|
1729524|Bacoor|Calabarzon|PH|14.46|120.94|357|
3445839|Uberaba|Minas Gerais|BR|-19.75|-47.93|357|
1926004|Wakayama|Wakayama|JP|34.23|135.17|357|
1275198|Brahmapur|Odisha|IN|19.31|84.79|357|
1673816|Fengshan|Takao|TW|22.63|120.36|356|
747158|Fatih|Istanbul|TR|41.02|28.94|356|
2214846|Misratah|Misratah|LY|32.38|15.09|356|
3348078|Cuíto|Bíe|AO|-12.38|16.93|355|
3827406|Benito Juarez|Mexico City|MX|19.40|-99.16|355|
1519922|Qyzylorda|Kyzylorda|KZ|44.85|65.51|355|
1164776|Sinjhoro|Sindh|PK|26.03|68.81|355|
1859740|Kawagoe|Saitama|JP|35.91|139.49|355|
1850910|Takatsuki|Osaka|JP|34.85|135.62|354|
1262330|Muzaffarpur|Bihar|IN|26.12|85.39|354|
3516266|Tapachula de Córdova y Ordóñez|Chiapas|MX|14.91|-92.26|354|
8067345|Lhoka|Tibet|CN|29.24|91.77|354|
3514670|Villahermosa|Tabasco|MX|17.99|-92.94|354|
1735162|Setapak|Selangor|MY|3.21|101.73|353|
625665|Mahilioŭ|Mogilev|BY|53.91|30.34|353|
141681|Bandar Abbas|Hormozgan|IR|27.19|56.28|352|
291074|Ras Al Khaimah|Ras Al Khaimah|AE|25.79|55.94|352|
3647651|Cabimas|Zulia|VE|10.40|-71.45|352|
1640344|Kendari|Southeast Sulawesi|ID|-3.98|122.52|351|
5856195|Honolulu|Hawaii|US|21.31|-157.86|351|
5323810|Anaheim|California|US|33.84|-117.91|351|
299817|Tarsus|Mersin|TR|36.92|34.89|351|
1798900|Pengze|Jiangxi|CN|29.90|116.55|350|
342884|Bahir Dar|Amhara|ET|11.59|37.39|350|
1259239|Punāsa|Madhya Pradesh|IN|22.24|76.39|350|
8054802|Xilinhot|Inner Mongolia|CN|43.94|116.07|350|
3448632|São José dos Pinhais|Paraná|BR|-25.53|-49.21|350|
1028434|Quelimane|Zambezia Province|MZ|-17.88|36.89|350|
581049|Arkhangel’sk|Arkhangelskaya|RU|64.55|40.55|350|
1262332|Muzaffarnagar|Uttar Pradesh|IN|29.47|77.70|350|
12548253|Hulunbuir|Inner Mongolia|CN|49.21|119.76|349|
1645133|Dumai|Riau|ID|1.67|101.44|349|
2451185|Sikasso|Sikasso|ML|11.32|-5.67|349|
117574|Sanandaj|Kurdistan Province|IR|35.31|47.00|349|
2025339|Chita|Zabaykalskiy (Transbaikal) Kray|RU|52.04|113.49|349|
1688749|San Pedro|Calabarzon|PH|14.36|121.05|349|
2521978|Alicante|Valencia|ES|38.35|-0.48|349|
2388873|Bimbo|Ombella-M'Poko|CF|4.26|18.42|349|
1321218|Kalemyo|Sagaing Region|MM|23.19|94.06|349|
2655984|Belfast|Northern Ireland|GB|54.60|-5.93|348|
1564064|Long Bien|Hanoi|VN|21.03|105.90|348|
3566067|Camagüey|Camagüey|CU|21.38|-77.92|348|
3128026|Bilbao|Basque Country|ES|43.26|-2.93|347|
1651531|Ambon|Maluku|ID|-3.70|128.18|347|
629634|Brest|Brest|BY|52.11|23.72|347|
3451353|Ribeirão das Neves|Minas Gerais|BR|-19.77|-44.09|347|
2038067|Chifeng|Inner Mongolia|CN|42.27|118.96|347|
8310663|Central Coast|New South Wales|AU|-33.43|151.37|347|
3435217|Corrientes|Corrientes|AR|-27.47|-58.83|346|
1877030|Hŭngnam|South Hamgyong|KP|39.84|127.63|346|
2339863|Gwagwalada|FCT|NG|8.94|7.08|346|
1278130|Avadi|Tamil Nadu|IN|13.11|80.11|346|
12277239|Yunlong|Jiangsu|CN|34.25|117.25|345|
1858729|Koshigaya|Saitama|JP|35.89|139.79|345|
2652221|Coventry|England|GB|52.41|-1.51|345|
578072|Belgorod|Belgorod Oblast|RU|50.60|36.58|345|
1053384|Toamasina|Atsinanana|MG|-18.15|49.40|345|
7281838|Logan City|Queensland|AU|-27.64|153.11|345|
1853574|Ōtsu|Shiga|JP|35.00|135.87|345|
371760|Kosti|White Nile|SD|13.16|32.66|345|
2035261|Qitaihe|Heilongjiang|CN|45.77|131.00|345|
290030|Doha|Baladiyat ad Dawhah|QA|25.29|51.53|345|1
1273800|Kadapa|Andhra Pradesh|IN|14.48|78.82|345|
8715035|Nakano|Tokyo|JP|35.70|139.67|345|
1646170|Cirebon|West Java|ID|-6.71|108.56|345|
3625829|Turmero|Aragua|VE|10.23|-67.47|345|
1850181|Tokorozawa|Saitama|JP|35.80|139.47|344|
1721906|Cabanatuan City|Central Luzon|PH|15.49|120.97|344|
1785716|Pizhou|Jiangsu|CN|34.31|117.95|343|
338832|Dire Dawa|Dire Dawa|ET|9.59|41.87|343|
2506999|Annaba|Annaba|DZ|36.90|7.77|343|
2990440|Nice|Provence-Alpes-Côte d'Azur|FR|43.70|7.27|343|
1711084|Iligan|Northern Mindanao|PH|8.23|124.24|343|
3667849|Soledad|Atlántico|CO|10.92|-74.76|343|
2529013|Temara|Rabat-Salé-Kénitra|MA|33.93|-6.91|342|
3392740|Paulista|Pernambuco|BR|-7.94|-34.87|342|
2566633|Obalende|Lagos|NG|6.45|3.42|342|
1265767|Kukatpally|Telangana|IN|17.48|78.41|342|
1794479|Laixi|Shandong|CN|36.86|120.53|341|
96994|Dihok|Duhok|IQ|36.87|42.99|341|
553915|Kaluga|Kaluga Oblast|RU|54.53|36.27|341|
13405933|Bắc Từ Liêm|Hanoi|VN|21.07|105.75|341|
4014875|Celaya|Guanajuato|MX|20.52|-100.81|340|
2411989|Serekunda|Banjul|GM|13.44|-16.68|340|
1199503|Kafrul|Dhaka Division|BD|23.79|90.37|340|
308988|Karşıyaka|İzmir Province|TR|38.46|27.11|340|
702320|Makiyivka|Donetsk|UA|48.05|37.93|339|
3529947|Cuernavaca|Morelos|MX|18.93|-99.23|339|
6066513|Markham|Ontario|CA|43.87|-79.27|339|
3448136|São Vicente|São Paulo|BR|-23.96|-46.39|338|
1876373|Kaesŏng|Kaesong|KP|37.97|126.55|338|
1185098|Tungi|Dhaka Division|BD|23.89|90.40|338|
689558|Vinnytsya|Vinnytsia|UA|49.23|28.47|337|
963241|Randburg|Gauteng|ZA|-26.09|28.00|337|
2537881|Safi|Marrakesh-Safi|MA|32.30|-9.24|337|
693805|Simferopol|Crimea|UA|44.96|34.11|336|
765876|Lublin|Lublin|PL|51.25|22.57|336|
3454244|Pelotas|Rio Grande do Sul|BR|-31.77|-52.34|336|
3621849|San José|San José|CR|9.93|-84.08|335|1
4167147|Orlando|Florida|US|28.54|-81.38|335|
3868121|Viña del Mar|Valparaiso|CL|-33.02|-71.55|334|
119505|Qazvin|Qazvin Province|IR|36.27|50.00|334|
2130629|Asahikawa|Hokkaido|JP|43.77|142.36|334|
1268257|Kāmārhāti|West Bengal|IN|22.67|88.37|333|
3981941|Tepic|Nayarit|MX|21.51|-104.89|333|
1833105|Wŏnju|Gangwon-do|KR|37.35|127.95|333|
364103|Wad Medani|Al Jazirah|SD|14.40|33.52|333|
9645084|Quận Mười Một|Ho Chi Minh City (HCMC)|VN|10.76|106.64|333|
601294|Nukus|Karakalpakstan|UZ|42.46|59.61|333|
306641|Konak|İzmir Province|TR|38.40|27.10|332|
1857843|Maebashi|Gunma|JP|36.40|139.08|332|
8469285|Kita|Tokyo|JP|35.75|139.73|332|
3530580|Ciudad Victoria|Tamaulipas|MX|23.74|-99.14|332|
3982912|Soledad de Graciano Sánchez|San Luis Potosí|MX|22.19|-100.94|332|
1859146|Kochi|Kochi|JP|33.55|133.53|332|
2949186|Bielefeld|North Rhine-Westphalia|DE|52.03|8.53|332|
2503769|Blida|Blida|DZ|36.47|2.83|332|
1819595|Kwai Chung|Kwai Tsing District|HK|22.37|114.14|332|
1701947|Mandaue City|Central Visayas|PH|10.32|123.92|331|
586523|Ganja|Gǝncǝ|AZ|40.68|46.36|331|
127319|Khorramshahr|Khuzestan|IR|30.44|48.18|331|
2946447|Bonn|North Rhine-Westphalia|DE|50.73|7.10|331|
1263364|Mathura|Uttar Pradesh|IN|27.50|77.67|331|
12358476|Hechi|Guangxi|CN|24.69|108.08|330|
3102014|Bydgoszcz|Kujawsko-Pomorskie|PL|53.12|18.01|330|
491687|Smolensk|Smolensk Oblast|RU|54.78|32.05|330|
608668|Oral|West Kazakhstan|KZ|51.25|51.43|330|
127349|Khorramabad|Lorestan Province|IR|33.49|48.36|330|
3583096|Soyapango|San Salvador Department|SV|13.71|-89.14|330|
1787824|Tongshan|Jiangsu|CN|34.18|117.16|330|
2595778|Guédiawaye|Dakar|SN|14.77|-17.40|330|
728193|Plovdiv|Plovdiv|BG|42.15|24.75|329|
4013704|Ciudad Obregón|Sonora|MX|27.49|-109.94|329|
1866923|Wŏnsan|Kangwŏn-do|KP|39.15|127.44|329|
1520240|Pavlodar|Pavlodar Region|KZ|52.28|76.97|329|
1274693|Chānda|Maharashtra|IN|19.95|79.30|328|
3467467|Canoas|Rio Grande do Sul|BR|-29.92|-51.18|328|
2112141|Kōriyama|Fukushima|JP|37.40|140.38|328|
491422|Sochi|Krasnodar Krai|RU|43.60|39.72|328|
324496|Aksaray|Aksaray|TR|38.37|34.03|328|
1275701|Vijayapura|Karnataka|IN|16.82|75.72|327|
918702|Chipata|Eastern Province|ZM|-13.63|32.65|327|
2044757|Chongjin|North Hamgyong|KP|41.80|129.78|327|
2033467|Yanji|Jilin|CN|42.89|129.50|327|
936374|Roodepoort|Gauteng|ZA|-26.16|27.87|326|
3693345|Pucallpa|Ucayali|PE|-8.38|-74.55|326|
3457001|Mogi das Cruzes|São Paulo|BR|-23.52|-46.19|326|
2519240|Córdoba|Andalusia|ES|37.89|-4.77|326|
2655613|Birkenhead|England|GB|53.39|-3.01|325|
2990969|Nantes|Pays de la Loire|FR|47.22|-1.55|325|
2337704|Ilesa|Osun State|NG|7.63|4.74|325|
1631766|Pekalongan|Central Java|ID|-6.89|109.68|325|
1209106|Bhatara|Dhaka Division|BD|23.80|90.45|324|
660158|Espoo|Uusimaa|FI|60.21|24.65|324|
192126|Kikuyu|Kiambu County|KE|-1.25|36.66|324|
1732811|Kluang|Johor|MY|2.03|103.32|324|
1803590|Lincang|Yunnan|CN|23.88|100.09|324|
2641170|Nottingham|England|GB|52.95|-1.15|324|
13631350|Ramiros|Luanda|AO|-9.06|13.05|324|
99608|Al ‘Amārah|Maysan|IQ|31.84|47.14|323|
472231|Volzhsky|Volgograd Oblast|RU|48.79|44.78|323|
6173577|Vaughan|Ontario|CA|43.84|-79.50|323|
1807566|Xingyi|Guizhou|CN|25.10|104.91|323|
1256515|Shivamogga|Karnataka|IN|13.93|75.57|323|
1278946|Alwar|Rajasthan|IN|27.56|76.63|323|
2236568|Uíge|Uíge|AO|-7.61|15.06|323|
3446682|Taubaté|São Paulo|BR|-23.03|-45.56|322|
3526682|Ixtapaluca|México|MX|19.31|-98.88|322|
1527534|Osh|Osh Region|KG|40.53|72.80|322|
3652941|Portoviejo|Manabí|EC|-1.06|-80.45|322|
3665900|Villavicencio|Meta Department|CO|4.13|-73.63|322|
1874533|Man’gyŏngdae-ri|Pyongyang|KP|38.99|125.66|322|
3468031|Camaçari|Bahia|BR|-12.70|-38.32|322|
3701329|San Miguelito|Panamá|PA|9.05|-79.47|322|
1256728|Shāhjānpur|Uttar Pradesh|IN|27.88|79.91|320|
4297983|Lexington|Kentucky|US|37.99|-84.48|320|
6958518|Tantou|Guangdong|CN|22.75|113.83|320|
3447212|Suzano|São Paulo|BR|-23.54|-46.31|320|
3472287|Anápolis|Goiás|BR|-16.33|-48.95|320|
1876401|Kaech’ŏn|South Pyongan|KP|39.70|125.89|320|
1268773|Jūnāgadh|Gujarat|IN|21.52|70.46|319|
2646003|Islington|England|GB|51.54|-0.10|319|
1571968|Hoa Lư|Ninh Binh|VN|20.26|105.98|319|
3556969|Holguín|Holguín Province|CU|20.89|-76.26|319|
1520316|Öskemen|East Kazakhstan|KZ|49.97|82.61|319|
1818209|Tsuen Wan|Tsuen Wan|HK|22.37|114.11|319|
2437798|Zinder|Zinder Region|NE|13.81|8.99|319|
498698|Saransk|Mordoviya Republic|RU|54.18|45.17|319|
99762|Al Diwaniyah|Al-Qadisiyah|IQ|31.99|44.93|319|
726050|Varna|Varna|BG|43.22|27.91|319|
1177384|Hafizabad|Punjab|PK|32.07|73.69|319|
12278193|Marne La Vallée|Île-de-France|FR|48.84|2.64|318|
1633118|Palangkaraya|Central Kalimantan|ID|-2.21|113.92|318|
358448|Damanhur|Beheira|EG|31.03|30.47|318|
1181096|Chiniot|Punjab|PK|31.72|72.98|318|
3671916|Popayán|Cauca Department|CO|2.44|-76.61|318|
2639577|Reading|England|GB|51.46|-0.97|318|
159908|Geita|Geita|TZ|-2.87|32.23|318|
680963|Constanţa|Constanța County|RO|44.18|28.63|318|
1261481|New Delhi|Delhi|IN|28.62|77.21|318|1
734077|Thessaloníki|Central Macedonia|GR|40.64|22.93|318|
2244802|Thiès|Thies|SN|14.79|-16.93|318|
1856035|Naha|Okinawa|JP|26.21|127.68|318|
5387877|Riverside|California|US|33.95|-117.40|317|
2038569|Baicheng|Jilin|CN|45.62|122.83|317|
3698304|Chimbote|Ancash|PE|-9.08|-78.59|317|
3182351|Bari|Apulia|IT|41.12|16.87|316|
3470353|Barueri|São Paulo|BR|-23.51|-46.88|316|
4683416|Corpus Christi|Texas|US|27.80|-97.40|316|
1254187|Thrissur|Kerala|IN|10.52|76.22|316|
569223|Cherepovets|Vologda Oblast|RU|59.13|37.90|316|
3658192|Eloy Alfaro|Guayas|EC|-2.17|-79.84|316|
99131|Al-Kut|Wasit|IQ|32.51|45.82|315|
1732869|Muar|Johor|MY|2.04|102.57|315|
739549|Şişli|Istanbul|TR|41.06|28.99|315|
4297999|Lexington-Fayette|Kentucky|US|38.05|-84.46|314|
2228373|Maroua|Far North|CM|10.59|14.32|314|
2645425|Kingston upon Hull|England|GB|53.74|-0.34|314|
2639912|Preston|England|GB|53.76|-2.70|313|
2036434|Lianshan|Liaoning|CN|40.76|120.85|313|
317109|Denizli|Denizli|TR|37.77|29.09|313|
2338313|Ikeja|Lagos|NG|6.60|3.34|313|
7799991|New Cairo|Cairo|EG|30.03|31.47|313|
3444924|Vitória|Espírito Santo|BR|-20.32|-40.34|313|
3673164|Palmira|Valle del Cauca Department|CO|3.53|-76.30|313|
472459|Vologda|Vologda Oblast|RU|59.22|39.88|312|
1711082|Iligan City|Soccsksargen|PH|8.25|124.40|312|
2525068|Catania|Sicily|IT|37.49|15.07|312|
1261258|Nizāmābād|Telangana|IN|18.67|78.10|311|
4508722|Cincinnati|Ohio|US|39.13|-84.51|311|
1214189|Percut|North Sumatra|ID|3.63|98.86|311|
3530517|Coatzacoalcos|Veracruz|MX|18.15|-94.44|311|
5392900|Santa Ana|California|US|33.75|-117.87|310|
1870883|Sariwŏn-si|North Hwanghae|KP|38.51|125.76|310|
1016670|Botshabelo|Free State|ZA|-29.27|26.73|310|
1722186|Butuan|Caraga|PH|8.95|125.54|310|
143860|Shahrīār|Tehran|IR|35.66|51.06|310|
120292|Qods|Tehran|IR|35.72|51.11|310|
9871722|Gia Lâm|Hanoi|VN|21.02|105.94|309|
1501321|Kurgan|Kurgan Oblast|RU|55.45|65.34|309|
3516355|Tampico|Tamaulipas|MX|22.29|-97.88|309|
2566696|Akowonjo|Lagos|NG|6.61|3.31|309|
1721281|Cabuyao|Calabarzon|PH|14.27|121.13|309|
149658|Tabora|Tabora|TZ|-5.02|32.83|309|
1859891|Kasugai|Aichi|JP|35.25|136.97|309|
1594308|An Nhơn|Gia Lai|VN|13.89|109.11|308|
2566676|Alimosho|Lagos|NG|6.61|3.30|308|
4003757|Ciudad Benito Juárez|Nuevo León|MX|25.65|-100.09|308|
2867543|Münster|North Rhine-Westphalia|DE|51.96|7.63|308|
2873891|Mannheim|Baden-Wurttemberg|DE|49.49|8.47|308|
1641134|Karawang|West Java|ID|-6.31|107.32|308|
2113126|Akita|Akita|JP|39.72|140.12|308|
1254089|Tumkūr|Karnataka|IN|13.34|77.10|307|
1846052|Chinju|Gyeongsangnam-do|KR|35.19|128.08|307|
1260341|Parbhani|Maharashtra|IN|19.27|76.77|307|
1270022|Hisar|Haryana|IN|29.15|75.72|307|
1843491|Iksan|Jeollabuk-do|KR|35.94|126.95|307|
1271885|Fīrozābād|Uttar Pradesh|IN|27.15|78.40|306|
3474574|Palmas|Tocantins|BR|-10.17|-48.33|306|
473249|Vladikavkaz|North Ossetia–Alania|RU|43.04|44.67|306|
3718420|Port-de-Paix|Nord-Ouest|HT|19.94|-72.83|306|
358048|Damietta|Damietta|EG|31.42|31.81|306|
3429886|Posadas|Misiones|AR|-27.39|-55.92|306|
6317872|Parauapebas|Pará|BR|-6.07|-49.90|306|
1016181|Brakpan|Gauteng|ZA|-26.24|28.37|306|
5399020|Stockton|California|US|37.96|-121.29|306|
3397147|Juazeiro do Norte|Ceará|BR|-7.21|-39.32|306|
1848373|Yokkaichi|Mie|JP|34.97|136.62|305|
1265711|Kulti|West Bengal|IN|23.73|86.84|305|
3515463|Tláhuac|Mexico City|MX|19.29|-99.01|305|
2323675|Sapele|Delta|NG|5.89|5.68|305|
128476|Kashan|Isfahan|IR|33.98|51.43|304|
6861211|Kāshān|Isfahan|IR|34.00|51.44|304|
5206379|Pittsburgh|Pennsylvania|US|40.44|-80.00|304|
3689560|Armenia|Quindío Department|CO|4.54|-75.67|304|
3984583|Santa Catarina|Nuevo León|MX|25.67|-100.46|304|
149703|Sumbawanga|Rukwa|TZ|-7.97|31.62|304|
515012|Orël|Oryol oblast|RU|52.97|36.08|304|
1847966|Akashi|Hyōgo|JP|34.66|135.01|304|
8616127|Hai Bà Trưng|Hanoi|VN|21.01|105.85|304|
1858088|Kurume|Fukuoka|JP|33.32|130.52|304|
2778067|Graz|Styria|AT|47.07|15.44|303|
5045360|Saint Paul|Minnesota|US|44.94|-93.09|303|
1572532|Nghi Sơn|Thanh Hóa Province|VN|19.33|105.82|302|
1267708|Karnāl|Haryana|IN|29.69|76.98|302|
1815482|Changyi|Shandong|CN|36.85|119.39|302|
3439101|Ciudad del Este|Alto Paraná Department|PY|-25.50|-54.65|302|
350203|Rosetta|Beheira|EG|31.40|30.42|302|
1277029|Barddhamān|West Bengal|IN|23.26|87.86|302|
1640660|Kediri|East Java|ID|-7.82|112.02|301|
897045|Solwezi|North-Western|ZM|-12.17|26.39|301|
2954172|Augsburg|Bavaria|DE|48.37|10.90|301|
3106672|Valladolid|Castille and León|ES|41.66|-4.72|301|
1738050|Miri|Sarawak|MY|4.40|113.99|301|
1789262|Xinyi|Jiangsu|CN|34.38|118.35|301|
1170880|Mardan|Khyber Pakhtunkhwa|PK|34.20|72.05|300|
1490624|Surgut|Khanty-Mansia|RU|61.26|73.42|300|
2636432|Swansea|Wales|GB|51.62|-3.94|300|
1688830|San Pablo|Calabarzon|PH|14.07|121.33|300|
2641673|Newcastle upon Tyne|England|GB|54.97|-1.61|300|
11679708|Gundupālaiyam|Puducherry|IN|11.94|79.80|300|
3445451|Várzea Grande|Mato Grosso|BR|-15.65|-56.13|300|
5959974|Gatineau|Quebec|CA|45.48|-75.70|300|
1787323|Yangshuo|Guangxi|CN|24.78|110.49|300|
1725115|Biñan|Calabarzon|PH|14.34|121.08|300|
363807|Winejok|Northern Bahr al Ghazal|SS|9.01|27.57|300|
3632308|Mérida|Mérida|VE|8.58|-71.17|300|
1803364|Linqu|Shandong|CN|36.52|118.54|300|
3980760|Uruapan|Michoacán|MX|19.42|-102.06|300|
1282931|Pātan|Bagmati Province|NP|27.68|85.31|299|
1514019|Fergana|Fergana|UZ|40.38|71.78|299|
3865086|Bahía Blanca|Buenos Aires|AR|-38.72|-62.27|299|
1687687|Santol|Central Luzon|PH|15.16|120.57|299|
2250805|Kaolack|Kaolack|SN|14.15|-16.07|299|
1642588|Jember|East Java|ID|-8.17|113.70|299|
2130658|Aomori|Aomori|JP|40.82|140.73|298|
1277065|Bārāsat|West Bengal|IN|22.72|88.48|298|
12165955|Mulugu|Telangana|IN|18.19|79.94|298|
3463030|Foz do Iguaçu|Paraná|BR|-25.55|-54.59|297|
1275716|Bihār Sharīf|Bihar|IN|25.20|85.52|297|
89570|Zaxo|Duhok|IQ|37.15|42.69|297|
1624494|Tegal|Central Java|ID|-6.87|109.14|297|
558418|Grozny|Chechnya|RU|43.31|45.69|297|
2316702|Boma|Bas-Congo|CD|-5.85|13.05|297|
1277539|Bāli|West Bengal|IN|22.65|88.34|297|
1794209|Pu'er|Yunnan|CN|22.79|100.97|297|
1258599|Rāmpur|Uttar Pradesh|IN|28.81|79.03|296|
1273491|Darbhanga|Bihar|IN|26.15|85.90|296|
1260476|Panipat|Haryana|IN|29.39|76.97|296|
8461573|Mwene|Lualaba|CD|-9.82|22.87|296|
776069|Białystok|Podlasie|PL|53.13|23.16|296|
3448744|São José|Santa Catarina|BR|-27.62|-48.63|296|
2246512|Rufisque|Dakar|SN|14.72|-17.27|295|
524305|Murmansk|Murmansk|RU|68.97|33.10|295|
1254360|Tirupati|Andhra Pradesh|IN|13.64|79.42|295|
2637433|Southend-on-Sea|England|GB|51.54|0.71|295|
3454031|Petrópolis|Rio de Janeiro|BR|-22.50|-43.18|295|
3461789|Guarujá|São Paulo|BR|-23.99|-46.26|295|
3460845|Itajaí|Santa Catarina|BR|-26.91|-48.66|295|
5072006|Lincoln|Nebraska|US|40.80|-96.67|295|
8531735|Phu Quoc|An Giang|VN|10.22|103.97|294|
1817240|Baiyin|Gansu|CN|36.55|104.17|294|
2112923|Fukushima|Fukushima|JP|37.75|140.47|294|
3161732|Bergen|Vestland|NO|60.39|5.32|294|
6954929|Greater Noida|Uttar Pradesh|IN|28.50|77.54|294|
7279746|Noida|Uttar Pradesh|IN|28.58|77.33|294|
484646|Tambov|Tambov Oblast|RU|52.74|41.44|294|
3105976|Vigo|Galicia|ES|42.23|-8.72|294|
1279186|Aizawl|Mizoram|IN|23.73|92.72|293|
1650217|Banjarbaru|South Kalimantan|ID|-3.44|114.84|293|
8616118|Thanh Xuân|Hanoi|VN|20.99|105.80|293|
109571|Al Hufūf|Eastern Province|SA|25.36|49.59|293|
3530757|Cholula|Puebla|MX|19.06|-98.30|293|
1271715|Gandhinagar|Gujarat|IN|23.22|72.68|293|
1519422|Semey|Abai Region|KZ|50.42|80.25|293|
8616113|Cầu Giấy|Hanoi|VN|21.03|105.80|293|
1272543|Dindigul|Tamil Nadu|IN|10.37|77.98|293|
3453186|Ponta Grossa|Paraná|BR|-25.09|-50.16|292|
1810295|Gaozhou|Guangdong|CN|21.92|110.86|292|
1175088|Kamoke|Punjab|PK|31.98|74.22|292|
3458575|Limeira|São Paulo|BR|-22.56|-47.40|292|
1254649|Thanjavur|Tamil Nadu|IN|10.79|79.14|291|
946877|Kariega|Eastern Cape|ZA|-33.76|25.40|291|
325330|Adıyaman|Adıyaman Province|TR|37.76|38.28|291|
109101|Al Mubarraz|Eastern Province|SA|25.41|49.59|291|
3429577|Resistencia|Chaco|AR|-27.46|-58.99|291|
2111834|Morioka|Iwate|JP|39.70|141.15|291|
610529|Atyrau|Atyrau Oblisi|KZ|47.10|51.88|291|
1788245|Xiuying|Hainan|CN|20.00|110.29|290|
3628473|San Cristóbal|Táchira|VE|7.77|-72.24|290|
1646494|Cileungsi|West Java|ID|-6.39|106.96|290|
1267755|Karīmnagar|Telangana|IN|18.44|79.13|290|
6174041|Victoria|British Columbia|CA|48.44|-123.35|290|
5879400|Anchorage|Alaska|US|61.22|-149.90|290|
1273066|Dewas|Madhya Pradesh|IN|22.97|76.06|290|
2505572|Batna|Batna|DZ|35.56|6.17|290|
598316|Kaunas|Kaunas|LT|54.90|23.91|289|
1255744|Sonīpat|Haryana|IN|28.99|77.02|289|
3654533|Machala|El Oro|EC|-3.26|-79.96|289|
2809346|Wiesbaden|Hesse|DE|50.09|8.24|289|
4300488|Meads|Kentucky|US|38.41|-82.71|289|
916095|Kabwe|Central Province|ZM|-14.45|28.45|289|
2040893|Sinŭiju|P'yŏngan-bukto|KP|40.10|124.40|288|
1862033|Ibaraki|Osaka|JP|34.82|135.57|288|
1591449|Bắc Ninh|Bac Ninh|VN|21.19|106.08|288|
1269834|Ichalkaranji|Maharashtra|IN|16.69|74.46|287|
1570357|Phú Mỹ|Ho Chi Minh City (HCMC)|VN|10.63|107.07|287|
3466489|Ceilândia|Federal District|BR|-15.81|-48.13|287|
3096472|Katowice|Silesia|PL|50.26|19.02|287|
752850|Adapazarı|Sakarya|TR|40.78|30.40|287|
681290|Cluj-Napoca|Cluj County|RO|46.77|23.60|287|
1842030|Gunpo|Gyeonggi-do|KR|37.37|126.95|286|
877401|Songea|Ruvuma|TZ|-10.68|35.65|286|
217562|Butembo|North Kivu|CD|0.14|29.29|286|
3928128|Tacna|Tacna|PE|-18.01|-70.25|286|
1818558|Tin Shui Wai|Yuen Long|HK|22.46|114.00|286|
1575627|Long Xuyên|An Giang|VN|10.39|105.44|286|
1276070|Bathinda|Punjab|IN|30.21|74.94|286|
5505411|Henderson|Nevada|US|36.04|-114.98|286|
1269395|Jālna|Maharashtra|IN|19.84|75.89|286|
11808941|Sekondi|Western|GH|4.93|-1.71|286|
3449072|São Gonçalo|Rio de Janeiro|BR|-22.83|-43.05|285|
10858926|Kyengera|Central Region|UG|0.30|32.50|285|
4469146|Greensboro|North Carolina|US|36.07|-79.79|285|
294801|Haifa|Haifa|IL|32.81|35.00|285|
2624652|Århus|Central Jutland|DK|56.16|10.21|285|
1812990|Dengzhou|Henan|CN|32.68|112.09|285|
1281743|Artux|Xinjiang|CN|39.71|76.18|285|
1845136|Chuncheon|Gangwon-do|KR|37.88|127.73|285|
3487903|Alto Barinas|Barinas|VE|8.59|-70.23|284|
2248477|Mbour|Thies|SN|14.42|-16.96|284|
2654710|Brighton|England|GB|50.83|-0.14|284|
2892794|Karlsruhe|Baden-Wurttemberg|DE|49.01|8.40|284|
2088122|Port Moresby|National Capital|PG|-9.48|147.15|284|1
360686|Minya|Minya|EG|28.09|30.76|284|
4719457|Plano|Texas|US|33.02|-96.70|284|
3395503|Marabá|Pará|BR|-5.38|-49.13|284|
2112664|Ichihara|Chiba|JP|35.52|140.08|284|
1798097|Qibao|Shanghai|CN|31.15|121.36|283|
10263153|Kirāri Sulemānnagar|Delhi|IN|28.70|77.06|283|
1720840|Cainta|Calabarzon|PH|14.58|121.12|283|
1257022|Satna|Madhya Pradesh|IN|24.58|80.83|283|
2165798|Geelong|Victoria|AU|-38.15|144.36|283|
710735|Chernihiv|Chernihiv Oblast|UA|51.51|31.29|283|
1529046|Xinyuan|Xinjiang|CN|43.43|83.25|283|
3466296|Chapecó|Santa Catarina|BR|-27.10|-52.62|283|
1588129|Ba Vì|Hanoi|VN|21.08|105.38|283|
3868626|Valparaíso|Valparaiso|CL|-33.04|-71.63|282|
3938527|Ica|Ica|PE|-14.08|-75.73|282|
1259166|Purnia|Bihar|IN|25.78|87.47|282|
5101798|Newark|New Jersey|US|40.74|-74.17|282|
3680450|Itagüí|Antioquia|CO|6.18|-75.60|282|
3522732|Villa Nicolás Romero|México|MX|19.63|-99.32|282|
747014|Gebze|Kocaeli|TR|40.80|29.43|281|
1043893|Lichinga|Niassa Province|MZ|-13.31|35.24|281|
1185117|Narsingdi|Dhaka Division|BD|23.92|90.72|281|
737071|Zeytinburnu|Istanbul|TR|40.99|28.90|281|
3068799|Ostrava|Moravian-Silesian Region|CZ|49.83|18.28|281|
2467454|Sfax|Sfax Governorate|TN|34.74|10.76|281|
3513966|Zumpango|México|MX|19.80|-99.10|280|
11238838|Merkezefendi|Denizli|TR|37.81|29.04|280|
5261457|Madison|Wisconsin|US|43.07|-89.40|280|
1217662|Bukhara|Bukhara|UZ|39.77|64.43|280|
2171507|Wollongong|New South Wales|AU|-34.42|150.89|280|
3444876|Volta Redonda|Rio de Janeiro|BR|-22.52|-44.10|280|
4407066|St. Louis|Missouri|US|38.63|-90.20|280|
696643|Poltava|Poltava|UA|49.59|34.55|280|
3447259|Sumaré|São Paulo|BR|-22.82|-47.27|280|
1336142|Brāhmanbāria|Chittagong|BD|23.97|91.11|279|
2343983|Efon-Alaaye|Ekiti State|NG|7.66|4.92|279|
1215355|Binjai|North Sumatra|ID|3.60|98.49|279|
1214204|Pematangsiantar|North Sumatra|ID|2.96|99.07|279|
509820|Petrozavodsk|Karelia|RU|61.78|34.35|279|
1811720|Enshi|Hubei|CN|30.30|109.48|279|
484907|Taganrog|Rostov|RU|47.24|38.91|279|
3627047|Santa Teresa del Tuy|Miranda|VE|10.23|-66.66|279|
1568770|Quảng Ngãi|Quang Ngai|VN|15.12|108.79|278|
1216311|Qarshi|Qashqadaryo|UZ|38.86|65.79|278|
1793419|Tanghe|Henan|CN|32.69|112.83|278|
3530569|San Francisco Coacalco|México|MX|19.63|-99.10|278|
3667983|Sincelejo|Sucre Department|CO|9.30|-75.39|278|
232110|Kasangati|Central Region|UG|0.44|32.60|278|
418710|Khomeynī Shahr|Isfahan|IR|32.69|51.54|277|
543878|Kostroma|Kostroma Oblast|RU|57.77|40.93|277|
1269771|Imphal|Manipur|IN|24.81|93.94|277|
2288829|Gagnoa|Goh-Djiboua|CI|6.13|-5.95|277|
1880159|Ulu Bedok||SG|1.33|103.93|277|
1884382|Bedok New Town||SG|1.33|103.94|277|
2325314|Owo|Ondo State|NG|7.20|5.59|277|
1835648|Suncheon|Jeollanam-do|KR|34.95|127.49|276|
12269572|Fangchenggang|Guangxi|CN|21.77|108.36|276|
2021851|Komsomolsk-on-Amur|Khabarovsk|RU|50.55|137.01|276|
1185056|Abbottabad|Khyber Pakhtunkhwa|PK|34.15|73.21|276|
1804866|Kaili|Guizhou|CN|26.59|107.98|276|
2130188|Hakodate|Hokkaido|JP|41.78|140.74|276|
2279755|Yamoussoukro|Lacs District|CI|6.82|-5.28|276|1
2505854|Bab Ezzouar|Algiers|DZ|36.73|3.18|276|
2973783|Strasbourg|Grand Est|FR|48.58|7.75|275|
4703496|Klein|Texas|US|30.05|-95.53|275|
1257845|Saugor|Madhya Pradesh|IN|23.84|78.74|275|
1671467|Neihu|Taiwan|TW|25.08|121.59|275|
1849796|Tsu|Mie|JP|34.73|136.52|275|
8594670|Xingning|Guangdong|CN|24.15|115.72|274|
1803331|Linxia Chengguanzhen|Gansu|CN|35.60|103.21|274|
706369|Khmelnytskyi|Khmelnytskyi|UA|49.42|26.98|274|
12032137|Kushinagar|Uttar Pradesh|IN|26.74|83.89|274|
1166652|Saddiqabad|Punjab|PK|28.31|70.13|274|
3654667|Loja|Loja|EC|-3.99|-79.20|274|
1818673|Tai Po|Tai Po|HK|22.45|114.17|274|
1514896|Isfara|Sughd|TJ|40.13|70.63|274|
3347719|Luena|Moxico|AO|-11.78|19.92|274|
3447186|Taboão da Serra|São Paulo|BR|-23.63|-46.79|274|
1220253|Istaravshan|Sughd|TJ|39.91|69.00|274|
1529114|Turpan|Xinjiang|CN|42.95|89.18|273|
1258315|Rourkela|Odisha|IN|22.22|84.86|273|
1848522|Yao|Osaka|JP|34.62|135.60|273|
359173|Banī Suwayf|Beni Suweif|EG|29.07|31.10|273|
3398269|Imperatriz|Maranhão|BR|-5.53|-47.49|273|
1193745|Nagar Naluākot|Dhaka Division|BD|24.16|90.77|273|
3557689|Guantánamo|Guantánamo Province|CU|20.14|-75.21|273|
1728930|Baguio|Cordillera|PH|16.42|120.59|273|
289888|Ar Rayyān|Baladiyat ar Rayyan|QA|25.29|51.42|272|
965289|Polokwane|Limpopo|ZA|-23.90|29.47|272|
3196359|Ljubljana|Ljubljana|SI|46.05|14.51|272|1
1139715|Jalālābād|Nangarhar|AF|34.43|70.45|272|
170794|Deir ez-Zor|Deir ez-Zor|SY|35.34|40.14|272|
3121424|Gijón|Asturias|ES|43.54|-5.66|272|
3450083|Santa Maria|Rio Grande do Sul|BR|-29.68|-53.81|272|
3392998|Parnamirim|Rio Grande do Norte|BR|-5.92|-35.26|272|
106297|Hafar Al-Batin|Eastern Province|SA|28.43|45.97|272|
1860704|Kakogawachō-honmachi|Hyōgo|JP|34.77|134.83|272|
9645072|Quận Sáu|Ho Chi Minh City (HCMC)|VN|10.75|106.65|271|
1574023|Mỹ Tho|Dong Thap|VN|10.36|106.36|271|
2111901|Mito|Ibaraki|JP|36.35|140.45|271|
2651347|Derby|England|GB|52.92|-1.48|270|
293918|Petaẖ Tiqva|Central District|IL|32.09|34.89|270|
339219|Dessie|Amhara|ET|11.13|39.63|270|
1580410|Hạ Long|Quảng Ninh|VN|20.95|107.07|270|
2921466|Gelsenkirchen|North Rhine-Westphalia|DE|51.51|7.10|270|
12492660|Longling County|Yunnan|CN|24.59|98.69|270|
710791|Cherkasy|Cherkasy|UA|49.44|32.06|270|
1702540|Malolos|Central Luzon|PH|14.84|120.81|270|
2637487|Southampton|England|GB|50.90|-1.40|270|
1732901|Kapar|Selangor|MY|3.13|101.38|270|
748879|Çorum|Çorum|TR|40.55|34.95|270|
1529435|Ghulja|Xinjiang|CN|43.92|81.32|269|
3430697|Merlo|Buenos Aires|AR|-34.67|-58.73|269|
1884138|Yeosu|Jeollanam-do|KR|34.76|127.66|269|
1272181|Durg|Chhattisgarh|IN|21.19|81.28|269|
1810979|Fuling|Chongqing|CN|29.71|107.39|269|
1841066|Mokpo|Jeollanam-do|KR|34.81|126.39|268|
1283581|Birgañj|Madhesh|NP|27.02|84.88|268|
466806|Yoshkar-Ola|Mariy-El Republic|RU|56.64|47.89|268|
7838895|Russeifa|Zarqa|JO|32.02|36.05|268|
1215502|Banda Aceh|Aceh|ID|5.54|95.33|268|
349158|Shibīn al Kawm|Monufia|EG|30.55|31.01|268|
1170295|Mirpur Khas|Sindh|PK|25.53|69.01|268|
7289760|Sengkang New Town||SG|1.39|103.89|268|
3682385|Floridablanca|Santander Department|CO|7.06|-73.09|268|
1850158|Tokushima|Tokushima|JP|34.07|134.57|267|
487495|Sterlitamak|Bashkortostan Republic|RU|53.64|55.95|267|
1278672|Anantapur|Andhra Pradesh|IN|14.68|77.61|267|
1841598|Gyeongsan-si|Gyeongsangbuk-do|KR|35.82|128.74|267|
347796|Sohag|Sohag|EG|26.56|31.69|267|
1856199|Nagaoka|Niigata|JP|37.45|138.85|267|
3717588|Saint-Marc|Artibonite|HT|19.11|-72.70|267|
3462315|Governador Valadares|Minas Gerais|BR|-18.85|-41.95|267|
3449319|São Carlos|São Paulo|BR|-22.02|-47.89|266|
1185281|Bagerhat|Khulna Division|BD|22.66|89.79|266|
13680149|Az-Zuhūr|Port Said|EG|31.27|32.26|266|
1581047|Hà Tĩnh|Hà Tĩnh Province|VN|18.34|105.91|266|
6141256|Saskatoon|Saskatchewan|CA|52.13|-106.67|266|
1786640|Chengzhong|Hubei|CN|30.94|113.55|266|
2500017|Djelfa|Djelfa|DZ|34.67|3.26|266|
5336899|Chula Vista|California|US|32.64|-117.08|266|
1852225|Shimonoseki|Yamaguchi|JP|33.96|130.94|266|
5174035|Toledo|Ohio|US|41.66|-83.56|266|
2034312|Ulanhot|Inner Mongolia|CN|46.08|122.08|266|
158027|Kibaha|Pwani|TZ|-6.77|38.92|265|
2036670|Hulan Ergi|Heilongjiang|CN|47.20|123.63|265|
3031582|Bordeaux|New Aquitaine|FR|44.84|-0.58|265|
3247449|Aachen|North Rhine-Westphalia|DE|50.78|6.08|265|
2797656|Gent|Flanders|BE|51.05|3.72|265|
3462089|Gravataí|Rio Grande do Sul|BR|-29.94|-50.99|265|
3740007|Cité Soleil|Ouest|HT|18.58|-72.34|265|
1701472|Mantampay|Northern Mindanao|PH|8.17|124.22|265|
1258342|Ratlām|Madhya Pradesh|IN|23.33|75.04|265|
4004886|Nogales|Sonora|MX|31.31|-110.94|265|
380148|El Daein|Eastern Darfur|SD|11.46|26.13|265|
1812521|Donghai|Guangdong|CN|22.95|115.64|265|
136256|Dezful|Khuzestan|IR|32.38|48.41|265|
1842025|Gunsan|Jeollabuk-do|KR|35.98|126.71|265|
3394682|Mossoró|Rio Grande do Norte|BR|-5.19|-37.34|265|
3458266|Macaé|Rio de Janeiro|BR|-22.38|-41.78|264|
1258451|Rānipet|Tamil Nadu|IN|12.92|79.33|264|
2392087|Porto-Novo|Ouémé|BJ|6.50|2.60|264|1
710719|Chernivtsi|Chernivtsi|UA|48.29|25.93|264|
5099836|Jersey City|New Jersey|US|40.73|-74.08|264|
3654410|Manta|Manabí|EC|-0.95|-80.73|264|
5511077|Reno|Nevada|US|39.53|-119.81|264|
2389422|Bégoua|Ombella-M'Poko|CF|4.45|18.53|264|
3652350|Riobamba|Chimborazo Province|EC|-1.67|-78.66|264|
300619|Sivas|Sivas|TR|39.75|37.02|264|
3464460|Dourados|Mato Grosso do Sul|BR|-22.22|-54.81|264|
3450909|Rondonópolis|Mato Grosso|BR|-16.47|-54.64|264|
2633691|Wolverhampton|England|GB|52.59|-2.12|264|
1806988|Huayin|Shaanxi|CN|34.57|110.07|263|
1632228|Pasarkemis|West Java|ID|-6.17|106.53|263|
1819873|Fanling|North District|HK|22.49|114.14|263|
1678836|Chiayi City|Taiwan|TW|23.48|120.45|263|
1812228|Dongtai|Jiangsu|CN|32.85|120.31|263|
11611632|Fuchū|Tokyo|JP|35.67|139.48|263|
1881953|Jurong Town||SG|1.33|103.72|263|
124877|Marāgheh|East Azerbaijan|IR|37.39|46.24|263|
124878|Marāgheh|Razavi Khorasan|IR|35.83|59.63|263|
3429652|Quilmes|Buenos Aires|AR|-34.72|-58.25|262|
1863985|Fukui-shi|Fukui|JP|36.06|136.22|262|
7302826|Lal Bahadur Nagar|Telangana|IN|17.35|78.56|262|
2869894|Mönchengladbach|North Rhine-Westphalia|DE|51.19|6.44|262|
13060482|Bagong Silang|National Capital Region|PH|14.78|121.04|262|
686967|Zhytomyr|Zhytomyr Oblast|UA|50.26|28.68|262|
1529401|Karamay|Xinjiang|CN|45.58|84.89|261|
1278483|Arrah|Bihar|IN|25.56|84.66|261|
2034400|Tongliao|Inner Mongolia|CN|43.61|122.27|261|
161218|Bariadi|Simiyu|TZ|-2.80|33.98|261|
1069166|Antsirabe|Vakinankaratra|MG|-19.87|47.03|261|
5289282|Chandler|Arizona|US|33.31|-111.84|261|
363619|Yei|Central Equatoria|SS|4.09|30.68|261|
634963|Tampere|Pirkanmaa|FI|61.50|23.79|261|
1062663|Mahajanga|Boeny|MG|-15.72|46.32|261|
13353696|Minato City|Tokyo|JP|35.66|139.75|260|
4920423|Fort Wayne|Indiana|US|41.13|-85.13|260|
2640194|Plymouth|England|GB|50.37|-4.14|260|
1799471|Nianbo|Qinghai|CN|36.48|102.42|260|
1164709|Skardu|Gilgit-Baltistan|PK|35.30|75.63|260|
1701053|Marawi City|Autonomous Region in Muslim Mindanao|PH|8.00|124.28|260|
3464305|Embu das Artes|São Paulo|BR|-23.65|-46.85|260|
1512979|Qo‘qon|Fergana|UZ|40.53|70.94|260|
1684712|Tacloban|Eastern Visayas|PH|11.24|125.00|259|
293703|Rishon LeTsiyyon|Central District|IL|31.97|34.79|259|
3388441|São José de Ribamar|Maranhão|BR|-2.56|-44.06|259|
1815669|Changle|Shandong|CN|36.71|118.83|259|
7302833|Gajuwaka|Andhra Pradesh|IN|17.70|83.22|259|
8430420|Srīpur|Dhaka Division|BD|24.20|90.47|259|
2036458|Jining|Inner Mongolia|CN|41.03|113.11|259|
1862462|Hiratsuka|Kanagawa|JP|35.33|139.34|258|
2636841|Stoke-on-Trent|England|GB|53.00|-2.19|258|
5110629|Buffalo|New York|US|42.89|-78.88|258|
3164527|Verona|Veneto|IT|45.44|10.99|258|
1584071|Ðà Lạt|Lam Dong|VN|11.95|108.44|258|
3836564|San Salvador de Jujuy|Jujuy|AR|-24.19|-65.29|258|
4464368|Durham|North Carolina|US|35.99|-78.90|258|
1271987|Etāwah|Uttar Pradesh|IN|26.78|79.02|257|
3104499|Gasteiz / Vitoria|Basque Country|ES|42.85|-2.67|257|
10942183|Rugao|Jiangsu|CN|32.37|120.58|257|
4005775|Gómez Palacio|Durango|MX|25.57|-103.50|257|
4171563|St. Petersburg|Florida|US|27.77|-82.68|257|
3120619|L'Hospitalet de Llobregat|Catalonia|ES|41.36|2.10|257|
3099424|Gdynia|Pomerania|PL|54.52|18.53|257|
1646559|Cilacap|Central Java|ID|-7.73|109.01|257|
5359777|Irvine|California|US|33.67|-117.82|257|
5992996|Kitchener|Ontario|CA|43.43|-80.51|257|
1793899|Suicheng|Jiangsu|CN|33.90|117.93|257|
1800234|Nada|Hainan|CN|19.52|109.58|257|
3997479|Los Mochis|Sinaloa|MX|25.79|-109.00|257|
2051523|Bratsk|Irkutsk Oblast|RU|56.13|101.61|257|
3522210|Pachuca de Soto|Hidalgo|MX|20.12|-98.73|257|
919009|Chingola|Copperbelt|ZM|-12.53|27.88|257|
692194|Sumy|Sumy|UA|50.92|34.80|256|
2642465|Milton Keynes|England|GB|52.04|-0.76|256|
3461311|Indaiatuba|São Paulo|BR|-23.09|-47.21|256|
4705349|Laredo|Texas|US|27.51|-99.51|256|
3397154|Juazeiro|Bahia|BR|-9.41|-40.50|256|
12170526|Vila Flor|Luanda|AO|-8.98|13.31|256|
1002108|Germiston|Gauteng|ZA|-26.21|28.16|256|
2392204|Parakou|Borgou|BJ|9.34|2.63|255|
215771|Isiro|Haut-Uele|CD|2.77|27.62|255|
116996|Sari|Māzandarān|IR|36.56|53.06|255|
1624725|Tarakan|North Kalimantan|ID|3.31|117.59|255|
2407790|Kenema|Eastern Province|SL|7.88|-11.19|255|
3522507|Oaxaca|Oaxaca|MX|17.06|-96.73|255|
3347019|Mossamedes|Namibe|AO|-15.20|12.15|255|
99106|Al Madīnah|Basra|IQ|30.96|47.27|255|
2163355|Hobart|Tasmania|AU|-42.88|147.33|255|
2338106|Ikot Ekpene|Akwa Ibom State|NG|5.18|7.71|255|
1882316|Woodlands||SG|1.44|103.79|254|
1897007|Hanam|Gyeonggi-do|KR|37.54|127.21|254|
1608133|Mueang Nonthaburi|Nonthaburi|TH|13.86|100.51|254|
1169692|Muridke|Punjab|PK|31.80|74.26|254|
2246452|Saint-Louis|Saint-Louis|SN|16.02|-16.49|254|
1735166|Batu Caves|Selangor|MY|3.24|101.68|254|
3456068|Novo Hamburgo|Rio Grande do Sul|BR|-29.68|-51.13|254|
1881955|Jurong West||SG|1.35|103.72|254|
1626916|Singkawang|West Kalimantan|ID|0.91|108.98|254|
1336134|Cox’s Bāzār|Chittagong|BD|21.44|92.01|254|
3465284|Cotia|São Paulo|BR|-23.60|-46.92|254|
1513243|Marg‘ilon|Fergana|UZ|40.47|71.72|254|
1278903|Ambarnath|Maharashtra|IN|19.20|73.17|253|
2394092|Godomè|Atlantique|BJ|6.39|2.35|253|
1262131|Naihāti|West Bengal|IN|22.89|88.42|253|
683844|Braşov|Brașov County|RO|45.65|25.61|253|
1560565|Xuân Lộc|Dong Nai|VN|10.93|107.23|253|
962367|Richards Bay|KwaZulu-Natal|ZA|-28.78|32.04|253|
350550|Qina|Qena|EG|26.16|32.73|253|
1276128|Bharatpur|Rajasthan|IN|27.22|77.49|253|
632453|Vantaa|Uusimaa|FI|60.29|25.04|253|
2735943|Porto|Porto|PT|41.15|-8.61|253|
2891122|Kiel|Schleswig-Holstein|DE|54.32|10.13|253|
379555|El Fasher|Northern Darfur|SD|13.63|25.35|253|
2244799|Thiès Nones|Thies|SN|14.78|-16.97|252|
2034655|Suihua|Heilongjiang|CN|46.65|126.97|252|
3633622|Los Teques|Miranda|VE|10.35|-67.04|252|
3835869|Santiago del Estero|Santiago del Estero|AR|-27.80|-64.26|252|
2481700|Sétif|Sétif|DZ|36.19|5.41|252|
1276609|Begusarai|Bihar|IN|25.42|86.13|252|
140044|Borūjerd|Lorestan Province|IR|33.90|48.75|252|
32767|Qarchak|Tehran|IR|35.43|51.58|252|
325303|Afyonkarahisar|Afyonkarahisar Province|TR|38.76|30.54|252|
311111|İskenderun|Hatay|TR|36.59|36.17|252|
3395473|Maracanaú|Ceará|BR|-3.88|-38.63|252|
2325457|Ota|Ogun State|NG|6.69|3.23|252|
179330|Thika|Nairobi County|KE|-1.03|37.07|251|
1690039|San Fernando|Central Luzon|PH|15.03|120.68|251|
3347353|Menongue|Cubango|AO|-14.66|17.69|251|
3460370|Jacareí|São Paulo|BR|-23.31|-45.97|251|
333772|Jimma|Oromiya|ET|7.67|36.83|251|
665087|Timişoara|Timiș County|RO|45.75|21.23|251|
3537906|Santa Clara|Villa Clara Province|CU|22.41|-79.97|251|
2336905|Iwo|Osun State|NG|7.64|4.18|250|
3119841|A Coruña|Galicia|ES|43.37|-8.40|250|
1706684|Libertad|Caraga|PH|8.94|125.50|250|
4000900|La Paz|Baja California Sur|MX|24.14|-110.31|250|
95005|Kelar|Sulaymaniyah|IQ|34.63|45.32|250|
787657|Niš|Central Serbia|RS|43.32|21.90|250|
366847|Singa|Sennar|SD|13.15|33.93|250|
3872348|San Bernardo|Santiago Metropolitan|CL|-33.59|-70.70|250|
1851604|Sōka|Saitama|JP|35.84|139.80|250|
925475|Mzuzu|Northern Region|MW|-11.47|34.02|250|
1697846|Navotas|National Capital Region|PH|14.67|120.95|249|
1254320|Tiruvottiyūr|Tamil Nadu|IN|13.16|80.30|249|
5911606|Burnaby|British Columbia|CA|49.27|-122.95|249|
5525577|Lubbock|Texas|US|33.58|-101.86|249|
1582497|Thị Trấn Đông Triều|Quảng Ninh|VN|21.08|106.51|249|
2110556|Yamagata|Yamagata|JP|38.23|140.37|249|
3516109|Tehuacán|Puebla|MX|18.46|-97.40|249|
3640049|Guarenas|Miranda|VE|10.47|-66.62|249|
3432555|Laferrere|Buenos Aires|AR|-34.75|-58.58|248|
2992166|Montpellier|Occitanie|FR|43.61|3.88|248|
2336056|Jimeta|Adamawa|NG|9.28|12.46|248|
3100946|Częstochowa|Silesia|PL|50.80|19.12|248|
1271717|Gāndhīdhām|Gujarat|IN|23.08|70.13|248|
1816790|Beibei|Chongqing|CN|29.83|106.44|248|
1321937|Insein|Yangon|MM|16.89|96.10|248|
2634341|City of Westminster|England|GB|51.50|-0.14|248|
5295903|Gilbert|Arizona|US|33.35|-111.79|248|
2940132|Chemnitz|Saxony|DE|50.84|12.93|247|
3841956|Paraná|Entre Rios|AR|-31.73|-60.53|247|
3583446|San Miguel|San Miguel Department|SV|13.48|-88.18|247|
1916862|Shijie|Guangdong|CN|23.10|113.79|247|
145778|Chitato|Luanda Norte|AO|-7.30|20.73|247|
514734|Orsk|Orenburg Oblast|RU|51.23|58.49|247|
750662|Beykoz|Istanbul|TR|41.14|29.09|247|
944986|Vanderbijlpark|Gauteng|ZA|-26.71|27.84|247|
3645213|Coro|Falcón|VE|11.41|-69.68|247|
3472343|Americana|São Paulo|BR|-22.74|-47.33|247|
1529484|Hami|Xinjiang|CN|42.83|93.51|246|
933773|Gaborone|Gaborone|BW|-24.65|25.91|246|1
353229|Al ‘Āshir min Ramaḑān|Sharqia|EG|30.30|31.75|246|
1263311|Mau|Uttar Pradesh|IN|25.94|83.56|246|
3874960|Puerto Montt|Los Lagos Region|CL|-41.47|-72.94|246|
2641430|Northampton|England|GB|52.25|-0.88|246|
3937513|Juliaca|Puno|PE|-15.50|-70.13|246|
1864134|Fuji|Shizuoka|JP|35.17|138.68|245|
1841603|Gyeongju|Gyeongsangbuk-do|KR|35.84|129.21|245|
6316328|Águas Lindas de Goiás|Goiás|BR|-15.76|-48.28|245|
2281606|Sinfra|Zanzan District|CI|6.62|-5.91|245|
9171969|Kaliakair|Dhaka Division|BD|24.07|90.22|245|
485239|Syktyvkar|Komi|RU|61.66|50.82|245|
132892|Gorgān|Golestan|IR|36.84|54.44|245|
1497543|Nizhnevartovsk|Khanty-Mansia|RU|60.93|76.55|245|
1165569|Shahkot|Punjab|PK|31.57|73.49|245|
2755251|Groningen|Groningen|NL|53.22|6.57|245|
1283582|Biratnagar|Koshi|NP|26.46|87.27|245|
2945024|Braunschweig|Lower Saxony|DE|52.27|10.53|245|
3625542|Valera|Trujillo|VE|9.32|-70.60|245|
1256320|Sīkar|Rajasthan|IN|27.61|75.14|244|
1300466|Bago|Bago Region|MM|17.34|96.48|244|
2874545|Magdeburg|Saxony-Anhalt|DE|52.13|11.63|244|
3648439|Baruta|Miranda|VE|10.43|-66.88|244|
3458142|Magé|Rio de Janeiro|BR|-22.65|-43.04|244|
738648|Trabzon|Trabzon|TR|41.01|39.73|244|
7289169|Tri-Cities|Washington|US|46.25|-119.20|244|
1336140|Jessore|Khulna Division|BD|23.17|89.21|244|
304827|Manisa|Manisa|TR|38.61|27.43|244|
3407327|Arapiraca|Alagoas|BR|-9.75|-36.66|244|
695594|Rivne|Rivne Oblast|UA|50.62|26.24|244|
1214369|Padangsidempuan|North Sumatra|ID|1.38|99.27|244|
1630634|Probolinggo|East Java|ID|-7.75|113.22|244|
118063|Sabzevar|Razavi Khorasan|IR|36.21|57.68|244|
12042053|Musaffah|Abu Dhabi|AE|24.36|54.48|243|
1852899|Sasebo|Nagasaki|JP|33.17|129.73|243|
2027667|Angarsk|Irkutsk Oblast|RU|52.56|103.91|243|
8347656|Ramagundam|Telangana|IN|18.75|79.47|243|
1270393|Hāpur|Uttar Pradesh|IN|28.73|77.78|243|
1864624|Chigasaki|Kanagawa|JP|35.34|139.40|243|
1623502|Toli-Toli|Central Sulawesi|ID|1.04|120.82|243|
1864518|Chōfu|Tokyo|JP|35.66|139.55|243|
64435|Berbera|Woqooyi Galbeed|SO|10.44|45.01|242|
1805012|Jiyuan|Henan|CN|35.09|112.59|242|
11611478|Yamato|Kanagawa|JP|35.47|139.45|242|
2284647|Man|Montagnes|CI|7.41|-7.55|242|
1183883|Bahawalnagar|Punjab|PK|30.00|73.25|242|
1332083|Bahawalnagar|Punjab|PK|30.55|73.39|242|
518255|Novorossiysk|Krasnodar Krai|RU|44.73|37.76|242|
2110681|Tsukuba|Ibaraki|JP|36.08|140.12|242|
3899361|Arica|Arica y Parinacota Region|CL|-18.48|-70.30|242|
3876682|Peñalolén|Santiago Metropolitan|CL|-33.47|-70.53|242|
3451055|Rio Verde|Goiás|BR|-17.80|-50.93|241|
1804386|Laohekou|Hubei|CN|32.39|111.67|241|
1581326|Hải Dương|Hai Phong|VN|20.94|106.33|241|
4499612|Winston-Salem|North Carolina|US|36.10|-80.24|241|
1271942|Farrukhābād|Uttar Pradesh|IN|27.39|79.58|241|
1857519|Matsumoto|Nagano|JP|36.23|137.97|241|
1278985|Alappuzha|Kerala|IN|9.49|76.33|241|
3460718|Itapevi|São Paulo|BR|-23.55|-46.93|241|
1267480|Katihar|Bihar|IN|25.54|87.57|241|
3688451|Buenaventura|Valle del Cauca Department|CO|3.88|-77.03|240|
3645527|Ciudad Ojeda|Zulia|VE|10.20|-71.31|240|
1809571|Gucun|Shanghai|CN|31.35|121.39|240|
5295985|Glendale|Arizona|US|33.54|-112.19|240|
1788268|Xiulin|Hubei|CN|29.72|112.40|240|
13607978|Navegantes|Benguela|AO|-12.59|13.39|240|
3460950|Itaboraí|Rio de Janeiro|BR|-22.74|-42.86|240|
1732905|Klang|Selangor|MY|3.04|101.44|240|
32900|Golestān|Tehran|IR|35.52|51.18|240|
550280|Khimki|Moscow Oblast|RU|55.90|37.43|240|
707753|Horlivka|Donetsk|UA|48.30|38.02|240|
1035025|Nacala|Nampula|MZ|-14.56|40.69|240|
1790371|Xiantao|Hubei|CN|30.37|113.44|239|
523523|Nalchik|Kabardino-Balkariya Republic|RU|43.50|43.62|239|
2130203|Hachinohe|Aomori|JP|40.50|141.50|239|
3447624|Sete Lagoas|Minas Gerais|BR|-19.47|-44.25|239|
1839652|Osan|Gyeonggi-do|KR|37.15|127.07|239|
2998324|Lille|Hauts-de-France|FR|50.63|3.06|239|
6697563|Neyagawa|Osaka|JP|34.77|135.63|239|
1697018|Ormoc|Eastern Visayas|PH|11.01|124.61|239|
3468615|Cabo Frio|Rio de Janeiro|BR|-22.89|-42.03|238|
3523760|Magdalena Contreras|Mexico City|MX|19.33|-99.21|238|
1185159|Nāgarpur|Dhaka Division|BD|24.06|89.88|238|
158214|Kasulu|Kigoma|TZ|-4.58|30.10|238|
2224827|Ngaoundéré|Adamaoua|CM|7.33|13.58|238|
707471|Ivano-Frankivsk|Ivano-Frankivsk|UA|48.92|24.71|238|
322165|Balıkesir|Balıkesir|TR|39.65|27.89|238|
3870011|Temuco|Araucania|CL|-38.74|-72.60|238|
4776222|Norfolk|Virginia|US|36.85|-76.29|238|
2884509|Krefeld|North Rhine-Westphalia|DE|51.34|6.55|238|
2911522|Halle (Saale)|Saxony-Anhalt|DE|51.48|11.98|238|
1271685|Sri Ganganagar|Rajasthan|IN|29.92|73.87|238|
3457692|Marília|São Paulo|BR|-22.21|-49.95|238|
1329221|Amarapura|Mandalay Region|MM|21.91|96.05|238|
10402606|Kilamba|Luanda|AO|-8.85|13.28|238|
143534|Āmol|Māzandarān|IR|36.47|52.35|238|
2925177|Freiburg|Baden-Wurttemberg|DE|48.00|7.85|237|
1726280|Batangas|Calabarzon|PH|13.76|121.06|237|
109435|Al Jubayl|Eastern Province|SA|27.02|49.62|237|
1868144|Tŏkch’ŏn|South Pyongan|KP|39.75|126.26|237|
2641022|Oldham|England|GB|53.54|-2.12|237|
1328421|Pathein|Ayeyarwady|MM|16.78|94.73|237|
4158476|Hialeah|Florida|US|25.86|-80.28|237|
1172657|Kunri|Sindh|PK|25.18|69.57|237|
1185099|Sylhet|Sylhet Division|BD|24.90|91.87|237|
3363094|Paarl|Western Cape|ZA|-33.73|18.98|237|
4693003|Garland|Texas|US|32.91|-96.64|237|
3193044|Podgorica|Podgorica|ME|42.44|19.26|237|1
5313457|Scottsdale|Arizona|US|33.51|-111.90|237|
3461655|Hortolândia|São Paulo|BR|-22.86|-47.22|237|
4700168|Irving|Texas|US|32.81|-96.95|237|
1105777|Centurion|Gauteng|ZA|-25.86|28.19|237|
1786731|Qingzhou|Shandong|CN|36.70|118.48|236|
9478811|Pākdasht|Tehran|IR|35.48|51.68|236|
10941913|Kajang|Selangor|MY|2.99|101.79|236|
6544105|Sant Martí|Catalonia|ES|41.42|2.20|236|
2756253|Eindhoven|North Brabant|NL|51.44|5.48|236|
5586437|Boise|Idaho|US|43.61|-116.20|236|
615532|Batumi|Adjara|GE|41.64|41.63|236|
1258182|Rewa|Madhya Pradesh|IN|24.53|81.29|236|
2013159|Yakutsk|Sakha|RU|62.03|129.72|236|
8521718|Bole|Xinjiang|CN|44.89|82.07|236|
1169605|Muzaffargarh|Punjab|PK|30.07|71.19|236|
4752186|Chesapeake|Virginia|US|36.82|-76.27|235|
1253880|Uluberiya|West Bengal|IN|22.48|88.10|235|
3461144|Ipatinga|Minas Gerais|BR|-19.47|-42.54|235|
1814093|Dali|Yunnan|CN|25.58|100.21|235|
418606|Najafābād|Isfahan|IR|32.63|51.37|235|
8594709|Thành Phố Bà Rịa|Ho Chi Minh City (HCMC)|VN|10.50|107.17|235|
3378644|Georgetown|Demerara-Mahaica|GY|6.80|-58.16|235|1
1790471|Xiangxiang|Hunan|CN|27.73|112.53|235|
55671|Kismayo|Lower Juba|SO|-0.36|42.55|235|
5509403|North Las Vegas|Nevada|US|36.20|-115.12|235|
2518559|Elche|Valencia|ES|38.26|-0.70|235|
3452324|Presidente Prudente|São Paulo|BR|-22.13|-51.39|235|
1255947|Sivakasi|Tamil Nadu|IN|9.45|77.80|235|
212902|Kindu|Maniema|CD|-2.94|25.92|235|
1179837|Digri|Sindh|PK|25.16|69.11|235|
521118|Nizhnekamsk|Tatarstan Republic|RU|55.64|51.82|234|
1267648|Karur|Tamil Nadu|IN|10.96|78.08|234|
1637158|Lubuklinggau|South Sumatra|ID|-3.29|102.86|234|
680332|Craiova|Dolj|RO|44.32|23.80|234|
1259012|Rāichūr|Karnataka|IN|16.21|77.36|234|
1260692|Pallāvaram|Tamil Nadu|IN|12.97|80.15|234|
3612907|Danlí|El Paraíso Department|HN|14.03|-86.58|234|
1665221|Yongkang|Taiwan|TW|23.02|120.26|234|
2410048|Bo|Southern Province|SL|7.96|-11.74|234|
2517117|Granada|Andalusia|ES|37.19|-3.61|234|
1253993|Ooty|Tamil Nadu|IN|11.41|76.70|233|
1853303|Saga|Saga|JP|33.23|130.30|233|
1684269|Magugpo Poblacion|Davao Region|PH|7.45|125.80|233|
563708|Dzerzhinsk|Nizhny Novgorod Oblast|RU|56.24|43.46|233|
1028918|Pemba|Cabo Delgado Province|MZ|-12.97|40.52|233|
11101805|Geoje|Gyeongsangnam-do|KR|34.81|128.71|233|
1735459|Teluk Intan|Perak|MY|4.02|101.02|233|
149879|Singida|Singida|TZ|-4.82|34.74|232|
157738|Kigoma|Kigoma|TZ|-4.88|29.63|232|
3465927|Colombo|Paraná|BR|-25.29|-49.22|232|
5350734|Fremont|California|US|37.55|-121.99|232|
3445156|Viamão|Rio Grande do Sul|BR|-30.08|-51.02|232|
1280957|Jiayuguan|Gansu|CN|39.81|98.29|232|
145459|Abadan|Khuzestan|IR|30.34|48.30|231|
1682598|Taytay|Calabarzon|PH|14.56|121.13|231|
13589354|Phổ Yên|Thai Nguyen|VN|21.42|105.89|231|
3843123|Neuquén|Neuquen|AR|-38.95|-68.06|231|
3464688|Divinópolis|Minas Gerais|BR|-20.14|-44.89|231|
1219649|Türkmenabat|Lebap|TM|39.07|63.58|231|
1567621|Sơn Tây|Hanoi|VN|21.14|105.51|231|
1571951|Ninh Hòa|Khanh Hoa|VN|12.49|109.12|231|
1736372|Pasir Mas|Kelantan|MY|6.05|102.14|230|
1630328|Purwokerto|Central Java|ID|-7.42|109.23|230|
12076997|José C. Paz|Buenos Aires|AR|-34.52|-58.77|230|
54225|Marka|Lower Shabeelle|SO|1.72|44.77|230|
1260716|Pāli|Rajasthan|IN|25.77|73.32|230|
355795|Ḩalwān|Cairo|EG|29.84|31.30|230|
2349019|Atani|Anambra|NG|6.01|6.75|230|
701822|Mariupol|Donetsk|UA|47.10|37.54|230|
295514|Bnei Brak|Tel Aviv|IL|32.08|34.83|230|
2036713|Huanren|Liaoning|CN|41.26|125.37|230|
7843638|Changzheng|Shanghai|CN|31.24|121.37|230|
1859884|Kasukabe|Saitama|JP|35.98|139.75|230|
2970479|Paris 15 Vaugirard|Île-de-France|FR|48.84|2.30|230|
6182962|Windsor|Ontario|CA|42.30|-83.02|230|
1269934|Hosūr|Tamil Nadu|IN|12.74|77.83|230|
5811696|Spokane|Washington|US|47.66|-117.43|229|
266826|Tripoli|North Lebanon|LB|34.43|35.84|229|
6059891|Longueuil|Quebec|CA|45.52|-73.47|229|
741100|Ordu|Ordu|TR|40.98|37.89|229|
3805673|San Fernando de Apure|Apure|VE|7.89|-67.47|229|
3727135|Croix-des-Bouquets|Ouest|HT|18.58|-72.23|229|
1705357|Lucena|Calabarzon|PH|13.93|121.62|229|
1882155|Yishun New Town||SG|1.43|103.83|229|
1253084|Vizianagaram|Andhra Pradesh|IN|18.12|83.41|229|
295629|Ashdod|Southern District|IL|31.79|34.65|229|
1805733|Jinchang|Gansu|CN|38.50|102.19|229|
1571058|Phan Thiết|Lam Dong|VN|10.93|108.10|229|
102651|Şabyā|Jazan Region|SA|17.15|42.63|228|
294071|Netanya|Central District|IL|32.33|34.86|228|
3124964|Ciudad Lineal|Madrid|ES|40.45|-3.65|228|
1699802|Meycauayan|Central Luzon|PH|14.74|120.96|228|
2655775|Bexley|England|GB|51.44|0.15|228|
2350434|Aliayabiagba|Lagos|NG|6.45|3.33|228|
3571824|Nassau|New Providence|BS|25.06|-77.34|228|1
3437056|San Lorenzo|Central Department|PY|-25.34|-57.51|228|
2983990|Rennes|Brittany|FR|48.11|-1.67|228|
2542051|Mohammedia|Casablanca-Settat|MA|33.69|-7.38|228|
3639898|Guatire|Miranda|VE|10.47|-66.54|228|
1624863|Tanjung Pinang|Riau Islands|ID|0.92|104.46|228|
4315588|Baton Rouge|Louisiana|US|30.44|-91.19|227|
3465196|Criciúma|Santa Catarina|BR|-28.68|-49.37|227|
3085128|Sosnowiec|Silesia|PL|50.29|19.10|227|
1517945|Turkistan|Turkistan|KZ|43.29|68.26|227|
989921|Klerksdorp|North West|ZA|-26.85|26.67|227|
487928|Staryy Oskol|Belgorod Oblast|RU|51.30|37.85|227|
1865714|Ageo|Saitama|JP|35.97|139.61|227|
2339937|Gusau|Zamfara State|NG|12.17|6.66|227|
709932|Kamyanske|Dnipropetrovsk|UA|48.52|34.61|227|
760778|Radom|Mazovia|PL|51.40|21.15|227|
13100478|Paya Terubong|Penang|MY|5.37|100.28|227|
4781708|Richmond|Virginia|US|37.55|-77.46|227|
1679136|Chang-hua|Taiwan|TW|24.07|120.56|227|
1993459|Changhua|Taiwan|TW|24.07|120.55|227|
1583478|Điện Bàn|Da Nang City|VN|15.89|108.25|227|
1851012|Takarazuka|Hyōgo|JP|34.80|135.36|226|
2416969|Nzérékoré|Nzérékoré Region|GN|7.76|-8.82|226|
6119109|Regina|Saskatchewan|CA|50.45|-104.62|226|
1586443|Cà Mau|Ca Mau|VN|9.18|105.15|226|
1256422|Shrīrāmpur|West Bengal|IN|22.75|88.34|226|
1632654|Pangkalpinang|Bangka–Belitung Islands|ID|-2.13|106.11|226|
1807508|Huanggang|Guangdong|CN|23.68|117.00|226|
7302845|Quthbullapur|Telangana|IN|17.50|78.46|226|
2329821|Mubi|Adamawa|NG|10.27|13.27|226|
112214|Varāmīn|Tehran|IR|35.32|51.65|226|
1649824|Batu|East Java|ID|-7.87|112.53|225|
6951112|Somerset West|Western Cape|ZA|-34.08|18.82|225|
2643339|Luton|England|GB|51.88|-0.42|225|
691650|Ternopil|Ternopil|UA|49.55|25.59|225|
1648637|Bitung|North Sulawesi|ID|1.44|125.13|225|
1185162|Mymensingh|Mymensingh Division|BD|24.76|90.41|225|
2026609|Blagoveshchensk|Amur Oblast|RU|50.28|127.53|225|
1262292|Nadiād|Gujarat|IN|22.69|72.86|225|
2229752|Kumba|South-West|CM|4.64|9.45|225|
724443|Košice|Košice Region|SK|48.71|21.26|225|
704147|Kremenchuk|Poltava|UA|49.06|33.40|225|
1805618|Jingling|Hubei|CN|30.65|113.10|225|
1262204|Nāgercoil|Tamil Nadu|IN|8.18|77.43|225|
3903987|Sucre|Chuquisaca Department|BO|-19.03|-65.26|225|1
884979|Mutare|Manicaland|ZW|-18.97|32.67|225|
1853677|Ōta|Gunma|JP|36.30|139.37|224|
3991328|Puerto Vallarta|Jalisco|MX|20.62|-105.23|224|
1857144|Minamirinkan|Kanagawa|JP|35.50|139.44|224|
2965140|Cork|Munster|IE|51.90|-8.47|224|
1847963|Atsugi|Kanagawa|JP|35.44|139.37|224|
2036973|Heihe|Heilongjiang|CN|50.24|127.49|224|
13353441|Mango|Jharkhand|IN|22.83|86.22|224|
6318696|Sinop|Mato Grosso|BR|-11.86|-55.50|224|
3383330|Paramaribo|Paramaribo District|SR|5.87|-55.17|224|1
1639850|Klungkung|Bali|ID|-8.53|115.40|224|
1185155|Narayanganj|Dhaka Division|BD|23.61|90.50|224|
1680116|Valencia|Northern Mindanao|PH|7.91|125.09|224|
1795196|Tongchuanshi|Shaanxi|CN|35.07|109.08|224|
3893894|Concepción|Biobio|CL|-36.83|-73.05|224|
98717|Ramadi|Anbar|IQ|33.42|43.31|224|
5509952|Paradise|Nevada|US|36.10|-115.15|223|
5812944|Tacoma|Washington|US|47.25|-122.44|223|
2874225|Mainz|Rheinland-Pfalz|DE|49.98|8.28|223|
519336|Velikiy Novgorod|Novgorod Oblast|RU|58.52|31.27|223|
1735153|Sungai Buloh|Selangor|MY|3.21|101.56|223|
1692685|Puerto Princesa|Mimaropa|PH|9.74|118.74|223|
3455478|Palhoça|Santa Catarina|BR|-27.65|-48.67|223|
1788618|Xintai|Shandong|CN|35.90|117.75|222|
3641351|El Tigre|Anzoátegui|VE|8.89|-64.25|222|
1877615|Haeju|South Hwanghae|KP|38.04|125.71|222|
3433899|Formosa|Formosa|AR|-26.18|-58.17|222|
2338273|Ikire|Osun State|NG|7.37|4.19|222|
1805833|Jiexiu|Shanxi|CN|37.02|111.91|222|
3608248|La Ceiba|Atlántida Department|HN|15.76|-86.78|222|
2746301|Tilburg|North Brabant|NL|51.56|5.09|222|
7289846|Ba Dinh|Hanoi|VN|21.04|105.84|222|
1262395|Murwāra|Madhya Pradesh|IN|23.84|80.39|222|
153209|Moshi|Kilimanjaro|TZ|-3.35|37.33|222|
1268159|Kanchipuram|Tamil Nadu|IN|12.84|79.70|222|
2464915|Sousse|Sousse Governorate|TN|35.83|10.64|222|
3666645|Tuluá|Valle del Cauca Department|CO|4.08|-76.20|222|
2236967|Soyo|Zaire|AO|-6.13|12.37|222|
1567788|Sóc Trăng|Can Tho City|VN|9.60|105.97|221|
2419992|Kankan|Kankan Region|GN|10.39|-9.31|221|
496015|Shakhty|Rostov|RU|47.72|40.22|221|
229268|Mbarara|Western Region|UG|-0.60|30.65|221|
3458329|Luziânia|Goiás|BR|-16.25|-47.95|221|
1697175|Olongapo|Central Luzon|PH|14.83|120.28|221|
3655673|Ibarra|Imbabura|EC|0.35|-78.12|221|
3204541|Banja Luka|Srpska|BA|44.78|17.21|221|
122285|Neyshābūr|Razavi Khorasan|IR|36.21|58.80|221|
116667|Sāveh|Markazi|IR|35.02|50.36|221|
1790894|Wuxue|Hubei|CN|29.85|115.55|221|
1585489|Chí Linh|Hai Phong|VN|21.07|106.32|220|
3531732|Campeche|Campeche|MX|19.84|-90.52|220|
9645086|Quận Ba|Ho Chi Minh City (HCMC)|VN|10.77|106.69|220|
7279754|Singrauli|Madhya Pradesh|IN|24.20|82.68|220|
1262995|Mirzāpur|Uttar Pradesh|IN|25.14|82.57|220|
3114711|Oviedo|Asturias|ES|43.36|-5.84|220|
13118272|Bandar Seri Alam|Johor|MY|1.50|103.88|220|
1626542|Sorong|Southwest Papua|ID|-0.88|131.26|220|
2524170|Messina|Sicily|IT|38.19|15.55|220|
1234569|Dehiwala-Mount Lavinia|Western Province|LK|6.84|79.87|220|
705812|Kropyvnytskyi|Kirovohrad|UA|48.51|32.27|220|
1266976|Kharagpur|West Bengal|IN|22.34|87.33|220|
215527|Kabinda|Lomami|CD|-6.14|24.48|219|
1176515|Jacobabad|Sindh|PK|28.28|68.44|219|
149402|Tunduma|Songwe|TZ|-9.30|32.77|219|
1725094|Binangonan|Calabarzon|PH|14.46|121.19|219|
2860410|Oberhausen|North Rhine-Westphalia|DE|51.48|6.86|219|
1611110|Chon Buri|Chon Buri|TH|13.36|100.98|219|
3450144|Santa Luzia|Minas Gerais|BR|-19.77|-43.85|219|
1494114|Prokop’yevsk|Kuzbass|RU|53.92|86.72|219|
12432979|Samambaia|Federal District|BR|-15.88|-48.10|219|
2929670|Erfurt|Thuringia|DE|50.98|11.04|219|
3657990|Esmeraldas|Esmeraldas|EC|0.96|-79.65|219|
3108286|Terrassa|Catalonia|ES|41.57|2.02|219|
2656333|Barking|England|GB|51.53|0.08|219|
1791249|Wuhai|Inner Mongolia|CN|39.68|106.82|218|
6318856|Valparaíso de Goiás|Goiás|BR|-16.07|-47.98|218|
1173664|Khuzdar|Balochistan|PK|27.81|66.61|218|
2454268|Koutiala|Sikasso|ML|12.39|-5.47|218|
1272051|Eluru|Andhra Pradesh|IN|16.71|81.10|218|
3493032|San Pedro de Macorís|San Pedro de Macorís|DO|18.45|-69.31|218|
677697|Galaţi|Galați County|RO|45.44|28.05|218|
3129028|Badalona|Catalonia|ES|41.45|2.25|218|
764484|Mokotów|Mazovia|PL|52.19|21.03|218|
1734586|Taiping|Perak|MY|4.85|100.73|218|
12358616|Yintai|Shaanxi|CN|35.12|109.10|218|
1252797|Yamuna Nagar|Haryana|IN|30.13|77.28|217|
3404545|Cabo de Santo Agostinho|Pernambuco|BR|-8.29|-35.03|217|
3827606|Buenavista|México|MX|19.61|-99.17|217|
1178338|Gilgit|Gilgit-Baltistan|PK|35.92|74.31|217|
500004|Rybinsk|Yaroslavl Oblast|RU|58.05|38.84|217|
1687894|Santa Rosa|Calabarzon|PH|14.31|121.11|217|
3387296|Sobral|Ceará|BR|-3.69|-40.35|217|
3133880|Trondheim|Trøndelag|NO|63.43|10.40|217|
13308246|Raurkela Industrial Township|Odisha|IN|22.20|84.86|216|
3629965|Porlamar|Nueva Esparta|VE|10.96|-63.87|216|
5391710|San Bernardino|California|US|34.11|-117.29|216|
4013728|Ciudad Acuña|Coahuila|MX|29.32|-100.95|216|
643492|Oulu|North Ostrobothnia|FI|65.01|25.47|216|
1275738|Bidar|Karnataka|IN|17.91|77.52|216|
702569|Lutsk|Volyn|UA|50.76|25.35|216|
8556321|La Ceiba|Atlántida Department|HN|15.77|-86.83|216|
3519537|San Cristóbal de las Casas|Chiapas|MX|16.73|-92.64|216|
463829|Zelenograd|Moscow|RU|55.98|37.18|216|
11777624|Archway|England|GB|51.57|-0.13|216|
12750606|Wangsa Maju|Kuala Lumpur|MY|3.20|101.74|216|
5780993|Salt Lake City|Utah|US|40.76|-111.89|216|
1510018|Biysk|Altai Krai|RU|52.53|85.20|215|
3194360|Novi Sad|Vojvodina|RS|45.25|19.84|215|
1805298|Jinzhou|Liaoning|CN|39.10|121.72|215|
3526485|Jiutepec|Morelos|MX|18.88|-99.18|215|
1802656|Longgang|Guangdong|CN|22.72|114.26|215|
3995523|Monclova|Coahuila|MX|26.91|-101.42|215|
1567069|Tân An|Tay Ninh|VN|10.54|106.41|215|
1819400|Ma On Shan|Sha Tin|HK|22.41|114.24|215|
7090983|Commonwealth|National Capital Region|PH|14.70|121.08|215|
4068590|Huntsville|Alabama|US|34.73|-86.59|215|
2243940|Ziguinchor|Ziguinchor|SN|12.57|-16.27|215|
3454857|Passo Fundo|Rio Grande do Sul|BR|-28.26|-52.41|215|
1221194|Kŭlob|Khatlon Province|TJ|37.91|69.78|215|
1646034|Citeureup|West Java|ID|-6.49|106.88|215|
1568212|Sa Dec|Dong Thap|VN|10.29|105.76|215|
1858296|Kure|Hiroshima|JP|34.23|132.57|215|
2323411|Shagamu|Ogun State|NG|6.85|3.65|215|
2772400|Linz|Upper Austria|AT|48.31|14.29|214|
2544248|Khouribga|Beni Mellal-Khenifra|MA|32.88|-6.91|214|
1786577|Yingtan|Jiangxi|CN|28.23|117.00|214|
4853828|Des Moines|Iowa|US|41.60|-93.61|214|
320257|Çiğli|İzmir Province|TR|38.50|27.07|214|
2595323|Marcory|Abidjan Autonomous District|CI|5.31|-3.99|214|
1178231|Gojra|Punjab|PK|31.15|72.68|214|
2520058|Cartagena|Murcia|ES|37.60|-0.98|214|
3652567|Quevedo|Los Ríos|EC|-1.03|-79.46|214|
6092122|Oakville|Ontario|CA|43.45|-79.68|214|
1632033|Pasuruan|East Java|ID|-7.65|112.91|213|
122438|Naz̧arābād|Alborz Province|IR|35.95|50.61|213|
1262482|Munger|Bihar|IN|25.37|86.47|213|
2033824|Xilin Hot|Inner Mongolia|CN|43.97|116.03|213|
2516326|Jerez de la Frontera|Andalusia|ES|36.69|-6.14|213|
2550078|El Jadida|Casablanca-Settat|MA|33.26|-8.51|213|
1783700|Zitong|Chongqing|CN|30.18|105.83|213|
1637510|Loa Janan|East Kalimantan|ID|-0.58|117.10|213|
665004|Târgu Mureş|Mureș County|RO|46.54|24.56|213|
5349755|Fontana|California|US|34.09|-117.44|213|
3873775|Rancagua|O'Higgins Region|CL|-34.17|-70.74|213|
1677112|Zhubei|Taiwan|TW|24.84|121.01|213|
352951|Mallawī|Minya|EG|27.73|30.84|213|
2302357|Cape Coast|Central|GH|5.11|-1.25|212|
1735079|Bukit Mertajam|Penang|MY|5.36|100.47|212|
1706090|Lipa City|Calabarzon|PH|13.94|121.16|212|
3432135|Lanús|Buenos Aires|AR|-34.71|-58.39|212|
2875601|Lübeck|Schleswig-Holstein|DE|53.87|10.69|212|
1207337|Chāndpur|Chittagong|BD|23.23|90.65|212|
1801909|Luojiang|Sichuan|CN|31.30|104.50|212|
1734821|Sepang|Selangor|MY|2.69|101.75|212|
3598119|Cobán|Alta Verapaz|GT|15.47|-90.37|212|
3457708|Maricá|Rio de Janeiro|BR|-22.92|-42.82|212|
1586151|Cao Lãnh|Dong Thap|VN|10.46|105.63|212|
1861436|Isesaki|Gunma|JP|36.32|139.20|212|
3111199|Sabadell|Catalonia|ES|41.54|2.11|212|
1261927|Nandyāl|Andhra Pradesh|IN|15.48|78.48|211|
2511174|Santa Cruz de Tenerife|Canary Islands|ES|28.47|-16.25|211|
6690108|Panchkula|Haryana|IN|30.69|76.85|211|
5373900|Modesto|California|US|37.64|-121.00|211|
1695804|Panabo|Davao Region|PH|7.31|125.68|211|
1813253|Lijiang|Yunnan|CN|26.87|100.22|211|
1514891|Konibodom|Sughd|TJ|40.29|70.43|211|
2037078|Hailar|Inner Mongolia|CN|49.20|119.70|211|
1709968|Kabankalan|Western Visayas|PH|9.98|122.81|211|
1275068|Burhānpur|Madhya Pradesh|IN|21.31|76.23|211|
110690|Abha|'Asir Region|SA|18.22|42.51|211|
1624041|Ternate|North Maluku|ID|0.79|127.38|211|
732770|Burgas|Burgas|BG|42.51|27.47|211|
504341|Pskov|Pskov Oblast|RU|57.82|28.33|211|
1262775|Morvi|Gujarat|IN|22.82|70.84|210|
1814082|Daliang|Guangdong|CN|22.84|113.25|210|
3874212|Quilicura|Santiago Metropolitan|CL|-33.37|-70.71|210|
2555745|Beni Mellal|Beni Mellal-Khenifra|MA|32.34|-6.35|210|
1212405|Ashuganj City|Chittagong|BD|24.04|91.01|210|
2481007|Sidi Bel Abbes|Sidi Bel Abbès|DZ|35.19|-0.63|210|
3568342|Arroyo Naranjo|Havana|CU|23.04|-82.38|210|
1519928|Kostanay|Kostanay|KZ|53.21|63.62|210|
6122085|Richmond|British Columbia|CA|49.17|-123.14|210|
5134086|Rochester|New York|US|43.15|-77.62|210|
1650234|Banjar|West Java|ID|-7.20|107.43|210|
787607|Novi Beograd|Central Serbia|RS|44.81|20.42|210|
2043572|Kanggye|Chagang|KP|40.97|126.59|210|
1845033|Chungju|North Chungcheong|KR|36.98|127.93|209|
1278685|Anand|Gujarat|IN|22.55|72.96|209|
3448622|São Leopoldo|Rio Grande do Sul|BR|-29.76|-51.15|209|
1670909|Bade|Taiwan|TW|24.93|121.28|209|
3909234|Oruro|Oruro|BO|-17.97|-67.09|209|
1817848|Bachuan|Chongqing|CN|29.85|106.05|209|
3500957|La Romana|La Romana|DO|18.42|-68.97|208|
3471859|Araçatuba|São Paulo|BR|-21.21|-50.43|208|
328689|Shashamane|Oromiya|ET|7.20|38.60|208|
1808931|Hangu|Tianjin|CN|39.25|117.79|208|
1261045|Ongole|Andhra Pradesh|IN|15.50|80.04|208|
3114472|Pamplona|Navarre|ES|42.82|-1.64|208|
1843137|Gangneung|Gangwon-do|KR|37.75|128.87|208|
2639996|Portsmouth|England|GB|50.80|-1.09|208|
216449|Gandajika|Lomami|CD|-6.75|23.95|208|
1809380|Gunan|Chongqing|CN|29.02|106.65|208|
1571067|Phan Rang-Tháp Chàm|Khanh Hoa|VN|11.56|108.99|208|
1646194|Ciputat|West Java|ID|-6.24|106.70|208|
4744709|Arlington|Virginia|US|38.88|-77.10|208|
339666|Bishoftu|Oromiya|ET|8.75|38.98|207|
1850692|Nishi-Tokyo-shi|Tokyo|JP|35.73|139.54|207|
2045220|Changam-ch’on|South Hamgyong|KP|40.61|128.78|207|
712165|Bila Tserkva|Kyiv Oblast|UA|49.80|30.12|207|
5380184|Oxnard|California|US|34.20|-119.18|207|
1647383|Ciampea|West Java|ID|-6.55|106.70|207|
361291|Hurghada|Red Sea|EG|27.26|33.81|207|
3116025|Móstoles|Madrid|ES|40.32|-3.86|207|
4188985|Columbus|Georgia|US|32.46|-84.99|207|
3685095|Dosquebradas|Risaralda Department|CO|4.84|-75.67|207|
1681602|Toledo|Central Visayas|PH|10.38|123.64|207|
633679|Turku|Southwest Finland|FI|60.45|22.27|207|
4956184|Worcester|Massachusetts|US|42.26|-71.80|207|
1696710|Pagadian|Zamboanga Peninsula|PH|7.83|123.44|206|
3628423|San Felipe|Yaracuy|VE|10.34|-68.74|206|
1203891|Dinajpur|Rangpur Division|BD|25.63|88.64|206|
1269935|Hosapete|Karnataka|IN|15.27|76.39|206|
1562818|Việt Yên|Bac Ninh|VN|21.27|106.13|206|
159492|Ifakara|Morogoro|TZ|-8.13|36.68|206|
3346015|Sumbe|Kwanza Sul|AO|-11.21|13.84|206|
2451478|Ségou|Ségou|ML|13.44|-6.26|206|
1578500|Kon Tum|Quang Ngai|VN|14.35|108.01|206|
3654870|Latacunga|Cotopaxi|EC|-0.93|-78.62|206|
1261913|Nāngloi Jāt|Delhi|IN|28.68|77.07|206|
1859383|Kishiwada|Osaka|JP|34.47|135.37|206|
1785710|Yunjinghong|Yunnan|CN|22.01|100.80|206|
977432|Mdantsane|Eastern Cape|ZA|-32.93|27.78|206|
630468|Bobruysk|Mogilev|BY|53.15|29.21|206|
1643837|Gorontalo|Gorontalo|ID|0.54|123.06|205|
120695|Qā’em Shahr|Māzandarān|IR|36.47|52.87|205|
1165108|Shikarpur|Sindh|PK|27.96|68.64|205|
6958503|Gongheyong|Guangdong|CN|22.76|113.79|205|
1283467|Dhangaḍhi̇̄|Sudurpashchim Pradesh|NP|28.70|80.59|205|
8544703|Nanchuan|Chongqing|CN|29.15|107.10|205|
3530240|Córdoba|Veracruz|MX|18.88|-96.93|205|
1816329|Bishan|Chongqing|CN|29.59|106.22|205|
2503826|Biskra|Biskra|DZ|34.85|5.73|205|
1675393|Xizhi|Taipei|TW|25.07|121.66|205|
1787592|Yanghang|Shanghai|CN|31.37|121.44|205|
1810437|Gaoping|Sichuan|CN|30.78|106.10|204|
3165185|Trieste|Friuli Venezia Giulia|IT|45.65|13.78|204|
153176|Mpanda|Katavi|TZ|-6.34|31.07|204|
5374732|Moreno Valley|California|US|33.94|-117.23|204|
1256922|Secunderabad|Telangana|IN|17.50|78.54|204|
1880348|Punggol||SG|1.41|103.91|204|
7910079|Sodo|South Ethiopia Regional State|ET|6.86|37.76|204|
3456223|Nossa Senhora do Socorro|Sergipe|BR|-10.86|-37.13|204|
2208485|Zliten|Misratah|LY|32.47|14.57|204|
3171728|Padua|Veneto|IT|45.41|11.89|204|
8299875|Karnaphuli|Chittagong|BD|22.69|92.23|204|
3550598|Las Tunas|Las Tunas Province|CU|20.96|-76.95|204|
1857550|Matsue|Shimane|JP|35.48|133.05|204|
4562831|Bayamón|Bayamón|PR|18.40|-66.16|203|
1842936|Gimpo-si|Gyeonggi-do|KR|37.62|126.71|203|
6317464|Lauro de Freitas|Bahia|BR|-12.89|-38.33|203|
1273241|Deoghar|Jharkhand|IN|24.49|86.70|203|
1064890|Fianarantsoa|Upper Matsiatra|MG|-21.45|47.09|203|
2306079|Atsiaman|Greater Accra|GH|5.70|-0.33|203|
2317397|Bandundu Province|Kwilu|CD|-3.32|17.38|203|
303195|Osmaniye|Osmaniye|TR|37.07|36.25|203|
142363|Bābol|Māzandarān|IR|36.55|52.68|203|
3985710|Cabo San Lucas|Baja California Sur|MX|22.89|-109.91|203|
4119403|Little Rock|Arkansas|US|34.75|-92.29|203|
748893|Çorlu|Tekirdağ|TR|41.16|27.80|203|
1636930|Madiun|East Java|ID|-7.63|111.52|203|
159071|Iringa|Iringa|TZ|-7.77|35.70|202|
721472|Debrecen|Hajdú-Bihar|HU|47.53|21.62|202|
1274353|Chāpra|Bihar|IN|25.78|84.75|202|
13589478|Motijheel|Dhaka Division|BD|23.73|90.42|202|
1336137|Barishal|Barisal Division|BD|22.70|90.37|202|
6122091|Richmond Hill|Ontario|CA|43.87|-79.44|202|
4466033|Fayetteville|North Carolina|US|35.05|-78.88|202|
2219905|Al Khums|Al Marqab|LY|32.65|14.26|202|
5358705|Huntington Beach|California|US|33.66|-118.00|202|
1708522|Koronadal|Soccsksargen|PH|6.50|124.85|202|
2660646|Geneva|Geneva|CH|46.20|6.15|202|
4174715|Tallahassee|Florida|US|30.44|-84.28|202|
2636389|Swindon|England|GB|51.56|-1.78|202|
227812|Njeru|Central Region|UG|0.44|33.18|201|
1629710|Rengasdengklok|West Java|ID|-6.16|107.30|201|
3451234|Rio Claro|São Paulo|BR|-22.41|-47.56|201|
3699088|Cajamarca|Cajamarca Department|PE|-7.16|-78.50|201|
2146142|Townsville|Queensland|AU|-19.27|146.81|201|
8656376|Thanh Khê|Da Nang City|VN|16.07|108.19|201|
7281017|La Pintana|Santiago Metropolitan|CL|-33.58|-70.63|201|
601734|Daşoguz|Dasoguz|TM|41.84|59.97|201|
5145215|Yonkers|New York|US|40.93|-73.90|201|
1337240|Nawābganj|Rajshahi Division|BD|24.59|88.27|201|
5352423|Glendale|California|US|34.14|-118.26|201|
1180809|Dadu|Sindh|PK|26.73|67.78|201|
343663|Arba Minch|South Ethiopia Regional State|ET|6.03|37.55|201|
1520172|Petropavl|North Kazakhstan|KZ|54.87|69.15|201|
1214658|Lhokseumawe|Aceh|ID|5.18|97.15|201|
4684724|Cypress|Texas|US|29.97|-95.70|201|
1267031|Khandwa|Madhya Pradesh|IN|21.82|76.35|201|
4883817|Aurora|Illinois|US|41.76|-88.32|201|
1259184|Puri|Odisha|IN|19.80|85.82|201|
1262771|Morena|Madhya Pradesh|IN|26.50|78.00|200|
146268|Nicosia|Nicosia|CY|35.17|33.35|200|1
3181554|Brescia|Lombardy|IT|45.54|10.21|200|
13405749|Nasimshahr|Tehran|IR|35.57|51.16|200|
2320831|Ugep|Cross River State|NG|5.81|8.08|200|
214614|Kamina|Haut-Lomami|CD|-8.74|25.00|200|
100425|Yanbu|Medina Region|SA|24.09|38.06|200|
1856184|Nagareyama|Chiba|JP|35.86|139.90|200|
2800481|Charleroi|Wallonia|BE|50.41|4.44|200|
1576633|Lạng Sơn|Lạng Sơn Province|VN|21.85|106.76|200|
1164045|Talhar|Sindh|PK|24.88|68.81|200|
3448742|São José|Santa Catarina|BR|-28.21|-49.16|200|
13512708|Nyingchi|Tibet|CN|29.65|94.36|200|
1818222|Yuen Long San Hui|Yuen Long|HK|22.43|114.03|200|
1818225|Yuen Long|Yuen Long|HK|22.45|114.03|200|
1626103|Sumedang|West Java|ID|-6.86|107.92|200|
1270576|Gyānpur|Uttar Pradesh|IN|25.33|82.47|200|
2218970|Az Zāwīyah|Az Zawiyah|LY|32.76|12.73|200|
10920963|Salé Al Jadida|Rabat-Salé-Kénitra|MA|34.00|-6.74|200|
13118277|Bandar Utama|Kuala Lumpur|MY|3.15|101.61|200|
13118362|Bukit Jalil|Kuala Lumpur|MY|3.05|101.68|200|
12129605|Chakwama|Jigawa State|NG|11.56|9.66|200|
1167648|Qadirpur Ran|Punjab|PK|30.29|71.67|200|
1180752|Dajal|Punjab|PK|29.56|70.38|200|
60149|El Dibir|Bari|SO|11.77|51.22|200|
1803551|Beiliu|Guangxi|CN|22.71|110.35|200|
114259|Sirjan|Kerman|IR|29.45|55.68|200|
3887127|Iquique|Tarapacá|CL|-20.21|-70.15|200|
1565047|Thuận Thanh|Bac Ninh|VN|21.05|106.08|200|
579492|Balakovo|Saratov Oblast|RU|52.03|47.80|200|
580922|Armavir|Krasnodar Krai|RU|45.00|41.11|200|
3460102|Jaraguá do Sul|Santa Catarina|BR|-26.49|-49.07|200|
6822182|Yachiyo|Chiba|JP|35.74|140.12|199|
6545349|Saidpur|Rangpur Division|BD|25.78|88.89|199|
9645071|Quận Bốn|Ho Chi Minh City (HCMC)|VN|10.77|106.71|199|
361546|Arīsh|North Sinai|EG|31.13|33.80|199|
1735150|Rawang|Selangor|MY|3.32|101.58|199|
2650839|Dudley|England|GB|52.50|-2.08|199|
2329660|Mushin|Lagos|NG|6.53|3.35|199|
2119441|Yuzhno-Sakhalinsk|Sakhalin Oblast|RU|46.95|142.74|199|
2912621|Hagen|North Rhine-Westphalia|DE|51.36|7.47|199|
1629131|Salatiga|Central Java|ID|-7.33|110.49|199|
3451138|Rio Grande|Rio Grande do Sul|BR|-32.03|-52.10|199|
3640465|Guacara|Carabobo|VE|10.23|-67.88|199|
126972|Khūy|West Azerbaijan|IR|38.55|44.95|199|
3099230|Gliwice|Silesia|PL|50.30|18.68|199|
1529569|Changji|Xinjiang|CN|44.01|87.30|199|
11611930|Kodaira|Tokyo|JP|35.73|139.49|199|
13512576|Plano Piloto|Federal District|BR|-15.79|-47.88|199|
5516233|Amarillo|Texas|US|35.22|-101.83|199|
1275120|Bulandshahr|Uttar Pradesh|IN|28.40|77.86|199|
13512674|Lusail|Al Daayen|QA|25.42|51.51|199|
2657832|Aberdeen|Scotland|GB|57.14|-2.10|199|
3165926|Taranto|Apulia|IT|40.46|17.25|199|
3439214|Capiatá|Central Department|PY|-25.36|-57.45|199|
11592398|Zango|Luanda|AO|-9.01|13.38|199|
1811764|Duyun|Guizhou|CN|26.27|107.52|199|
184707|Naivasha|Nakuru County|KE|-0.71|36.43|198|
1804850|Kaiyuan|Yunnan|CN|23.70|103.30|198|
3468376|Cachoeiro de Itapemirim|Espírito Santo|BR|-20.85|-41.11|198|
759734|Rzeszów|Subcarpathia|PL|50.04|22.00|198|
1804169|Lengshuijiang|Hunan|CN|27.69|111.43|198|
2844588|Rostock|Mecklenburg-Vorpommern|DE|54.09|12.14|198|
3171457|Parma|Emilia-Romagna|IT|44.80|10.33|198|
1735902|Sibu|Sarawak|MY|2.30|111.82|198|
751868|Arnavutköy|Istanbul|TR|41.18|28.74|198|
1861310|Itami|Hyōgo|JP|34.78|135.40|198|
1800657|Mentougou|Beijing|CN|39.94|116.09|198|
1275926|Bhind|Madhya Pradesh|IN|26.57|78.79|198|
5145476|Akron|Ohio|US|41.08|-81.52|198|
3870294|Talca|Maule Region|CL|-35.42|-71.65|197|
2892518|Kassel|Hesse|DE|51.32|9.50|197|
3530594|Ciudad Madero|Tamaulipas|MX|22.25|-97.84|197|
1628453|Sawangan|West Java|ID|-6.40|106.77|197|
2315728|Gemena|Sud-Ubangi|CD|3.26|19.77|197|
10263167|Bhālswa Jahangirpur|Delhi|IN|28.74|77.17|197|
13512503|Lushui|Yunnan|CN|25.82|98.86|197|
140463|Bīrjand|South Khorasan Province|IR|32.87|59.22|197|
3083271|Toruń|Kujawsko-Pomorskie|PL|53.01|18.60|197|
2521886|Almería|Andalusia|ES|36.84|-2.46|197|
1805798|Jijiang|Chongqing|CN|29.29|106.25|197|
1184845|Ahmadpur East|Punjab|PK|29.14|71.26|197|
3696417|Huánuco|Huánuco Department|PE|-9.93|-76.24|197|
11611627|Higashihiroshima|Hiroshima|JP|34.41|132.74|197|
745028|İzmit|Kocaeli|TR|40.76|29.93|197|
2984114|Reims|Grand Est|FR|49.27|4.03|197|
1808950|Hanfeng|Chongqing|CN|31.17|108.40|197|
5814616|Vancouver|Washington|US|45.64|-122.66|196|
4049979|Birmingham|Alabama|US|33.52|-86.80|196|
3460949|Itabuna|Bahia|BR|-14.79|-39.28|196|
2462881|Laayoune||EH|27.14|-13.19|196|
1267076|Khammam|Telangana|IN|17.25|80.14|196|
976361|Middelburg|Mpumalanga|ZA|-25.78|29.46|196|
1843702|Icheon-si|Gyeonggi-do|KR|37.28|127.44|196|
585915|Khirdalan|Abşeron|AZ|40.45|49.76|196|
1607508|Phra Pradaeng|Samut Prakan|TH|13.66|100.53|196|
2427455|Moundou|Logone Occidental|TD|8.57|16.08|196|
1257540|Sambhal|Uttar Pradesh|IN|28.58|78.57|196|
1275899|Bhiwāni|Haryana|IN|28.79|76.14|196|
563464|Engels|Saratov Oblast|RU|51.48|46.11|196|
4026082|Ciudad Lázaro Cárdenas|Michoacán|MX|17.96|-102.20|196|
1024694|Mocuba|Zambezia Province|MZ|-16.84|36.99|196|
1283339|Hetauda|Bagmati Province|NP|27.43|85.03|196|
3185728|Durrës|Durrës County|AL|41.32|19.45|196|
2037411|Fengcheng|Liaoning|CN|40.45|124.07|196|
1851348|Suzuka|Mie|JP|34.88|136.58|196|
12524485|Hub|Balochistan|PK|25.03|66.89|196|
3432043|La Plata|Buenos Aires|AR|-34.92|-57.95|195|
1283318|Janakpur|Madhesh|NP|26.73|85.93|195|
1260434|Panvel|Maharashtra|IN|18.99|73.11|195|
1798972|Peicheng|Jiangsu|CN|34.74|116.92|195|
1236854|Maharagama|Western Province|LK|6.85|79.93|195|
4076784|Montgomery|Alabama|US|32.37|-86.30|195|
2792413|Liège|Wallonia|BE|50.63|5.57|195|
1858428|Kumagaya|Saitama|JP|36.13|139.39|195|
1841988|Guri-si|Gyeonggi-do|KR|37.60|127.14|195|
1278860|Ambāla|Haryana|IN|30.36|76.80|195|
4994358|Grand Rapids|Michigan|US|42.96|-85.67|195|
3169921|Prato|Tuscany|IT|43.88|11.10|195|
8223943|Kumarapalayam|Tamil Nadu|IN|11.44|77.71|195|
1283562|Butwāl|Lumbini Province|NP|27.69|83.45|195|
8986037|Dhirkot|Azad Kashmir|PK|34.04|73.58|195|
2455518|Kayes|Kayes|ML|14.45|-11.44|195|
1648186|Bontang|East Kalimantan|ID|0.13|117.49|195|
354502|Kafr ash Shaykh|Kafr el-Sheikh|EG|31.11|30.94|195|
2477461|Tébessa|Tébessa|DZ|35.40|8.12|194|
1732676|Kuala Kubu Baharu|Selangor|MY|3.56|101.66|194|
193624|Karuri|Kiambu County|KE|-1.18|36.76|194|
193627|Karuri|Murang'A|KE|-0.70|37.18|194|
2417786|Manéah|Kindia|GN|9.73|-13.42|194|
496285|Severodvinsk|Arkhangelskaya|RU|64.56|39.83|194|
187269|Matuga|Kwale County|KE|-4.17|39.57|194|
747764|Düzce|Düzce|TR|40.84|31.16|194|
2328765|Nnewi|Anambra|NG|6.02|6.92|194|
1848689|Yamaguchi|Yamaguchi|JP|34.18|131.47|194|
3130616|Alcalá de Henares|Madrid|ES|40.48|-3.36|194|
6947639|Başakşehir|Istanbul|TR|41.11|28.79|194|
1811619|Ezhou|Hubei|CN|30.40|114.83|194|
1784712|Zhengding|Hebei|CN|38.15|114.57|194|
139889|Būkān|West Azerbaijan|IR|36.52|46.21|194|
2742032|Braga|Braga|PT|41.55|-8.42|193|
1174376|Garhi Khairo|Sindh|PK|28.06|67.98|193|
909863|Luanshya|Copperbelt|ZM|-13.14|28.42|193|
1963770|Padalarang|West Java|ID|-6.84|107.47|193|
7026720|Bang Khae|Bangkok|TH|13.69|100.41|193|
1729085|Bago City|Western Visayas|PH|10.53|122.83|193|
1786378|Yongchuan|Chongqing|CN|29.35|105.89|193|
1849372|Uji|Kyoto|JP|34.89|135.80|193|
1264637|Machilīpatnam|Andhra Pradesh|IN|16.19|81.14|193|
1803842|Hepu|Guangxi|CN|21.66|109.20|193|
2038670|Aihui|Heilongjiang|CN|49.98|127.48|193|
2043837|Hyesan|Yanggang-do|KP|41.40|128.18|193|
3567597|Bayamo|Granma Province|CU|20.37|-76.64|193|
769250|Kielce|Świętokrzyskie|PL|50.87|20.63|192|
1192366|Pār Naogaon|Rajshahi Division|BD|24.80|88.95|192|
1792585|Fuding|Fujian|CN|27.33|120.21|192|
3402591|Castanhal|Pará|BR|-1.29|-47.93|192|
3080985|Zabrze|Silesia|PL|50.32|18.79|192|
2190324|Hamilton|Waikato Region|NZ|-37.78|175.28|192|
140380|Bojnūrd|North Khorasan|IR|37.47|57.33|192|
2322733|Surulere|Lagos|NG|6.50|3.36|192|
1806696|Humen|Guangdong|CN|22.82|113.67|192|
294751|H̱olon|Tel Aviv|IL|32.01|34.78|192|
2240937|Benfica|Luanda|AO|-8.94|13.16|192|
1610780|Hat Yai|Songkhla|TH|7.01|100.48|192|
2037086|Haicheng|Liaoning|CN|40.85|122.75|192|
1645895|Curug|Banten|ID|-6.27|106.56|191|
3689169|Barrancabermeja|Santander Department|CO|7.07|-73.85|191|
462444|Zlatoust|Chelyabinsk|RU|55.17|59.65|191|
228853|Mukono|Central Region|UG|0.35|32.76|191|
1514581|Angren|Tashkent Region|UZ|41.02|70.14|191|
3530599|Ciudad del Carmen|Campeche|MX|18.65|-91.83|191|
1162004|Khairpur Mir’s|Sindh|PK|27.53|68.76|191|
1514879|Khujand|Sughd|TJ|40.28|69.62|191|
5308480|Peoria|Arizona|US|33.58|-112.24|191|
2304121|Ashaiman|Greater Accra|GH|5.70|-0.03|191|
1213547|Tanjungbalai|North Sumatra|ID|2.97|99.80|191|
5224151|Providence|Rhode Island|US|41.82|-71.41|191|
1264389|Mahesāna|Gujarat|IN|23.60|72.38|191|
4634946|Knoxville|Tennessee|US|35.96|-83.92|191|
13546341|Rangel|Luanda|AO|-8.83|13.26|191|
3121960|Fuenlabrada|Madrid|ES|40.28|-3.79|190|
1862599|Hino|Tokyo|JP|35.67|139.40|190|
1175864|Jhelum|Punjab|PK|32.93|73.73|190|
1264407|Mahbūbnagar|Telangana|IN|16.74|77.99|190|
2038342|Beipiao|Liaoning|CN|41.79|120.78|190|
1608048|Pak Kret|Nonthaburi|TH|13.91|100.50|190|
1586360|Cẩm Phả|Quảng Ninh|VN|21.01|107.27|190|
99454|Al Fallūjah|Anbar|IQ|33.35|43.79|190|
1529651|Jinshanlu|Xinjiang|CN|47.85|88.13|190|
2337207|Ise-Ekiti|Ekiti State|NG|7.46|5.42|190|
3456166|Nova Friburgo|Rio de Janeiro|BR|-22.28|-42.53|190|
3461879|Guarapuava|Paraná|BR|-25.39|-51.47|190|
1859100|Kofu|Yamanashi|JP|35.67|138.57|190|
1854902|Numazu|Shizuoka|JP|35.10|138.87|189|
3450404|Santa Bárbara d'Oeste|São Paulo|BR|-22.75|-47.41|189|
6825489|Jōetsu|Niigata|JP|37.15|138.24|189|
11184422|Planaltina|Federal District|BR|-15.62|-47.65|189|
5513343|Sunrise Manor|Nevada|US|36.21|-115.07|189|
1257542|Sambalpur|Odisha|IN|21.47|83.98|189|
484972|Syzran|Samara Oblast|RU|53.16|48.47|189|
1667982|Danshui|Taipei|TW|25.17|121.44|189|
3101950|Bytom|Silesia|PL|50.35|18.93|189|
207570|Mwene-Ditu|Lomami|CD|-7.01|23.45|189|
3461408|Ilhéus|Bahia|BR|-14.80|-39.03|189|
1695743|Panalanoy|Eastern Visayas|PH|11.25|125.01|189|
1809467|Guixi|Chongqing|CN|30.33|107.35|189|
1854747|Odawara|Kanagawa|JP|35.26|139.16|189|
1638868|Labuan Bajo|East Nusa Tenggara|ID|-8.50|119.89|189|
1865294|Anjō|Aichi|JP|34.96|137.08|189|
1002145|George|Western Cape|ZA|-33.96|22.46|189|
1849892|Tottori-shi|Tottori|JP|35.50|134.23|188|
3118594|Leganés|Madrid|ES|40.33|-3.76|188|
3649833|Acarigua|Portuguesa|VE|9.55|-69.20|188|
334609|Hosa’ina|Central Ethiopia Regional State|ET|7.55|37.85|188|
7026886|Sai Mai|Bangkok|TH|13.92|100.65|188|
1285693|Yawnghwe|Shan State|MM|20.66|96.93|188|
1704703|Mabalacat City|Central Luzon|PH|15.22|120.57|188|
3670745|Riohacha|La Guajira Department|CO|11.54|-72.91|188|
1804578|Laizhou|Shandong|CN|37.18|119.94|188|
3068160|Pilsen|Plzeň Region|CZ|49.75|13.38|188|
4694482|Grand Prairie|Texas|US|32.75|-97.00|188|
1685755|Sorsogon|Bicol Region|PH|12.97|123.99|188|
10374934|Ait Melloul|Souss-Massa|MA|30.34|-9.50|188|
2636503|Sutton|England|GB|51.35|-0.20|188|
4341513|Shreveport|Louisiana|US|32.53|-93.75|188|
1884737|Choa Chu Kang New Town||SG|1.38|103.75|188|
3121437|Getafe|Madrid|ES|40.31|-3.73|188|
9645073|Quận Năm|Ho Chi Minh City (HCMC)|VN|10.76|106.67|188|
1275778|Bhusawal|Maharashtra|IN|21.04|75.79|187|
3454865|Alvorada|Rio Grande do Sul|BR|-30.00|-51.08|187|
3530870|Chilpancingo|Guerrero|MX|17.55|-99.50|187|
3544091|Pinar del Río|Pinar del Río|CU|22.42|-83.70|187|
8416933|Huixing|Chongqing|CN|29.68|106.61|187|
307654|Kırıkkale|Kırıkkale|TR|39.85|33.51|187|
5911592|Burlington|Ontario|CA|43.39|-79.84|187|
1336143|Pābna|Rajshahi Division|BD|24.01|89.24|187|
4676740|Brownsville|Texas|US|25.90|-97.50|187|
1815477|Changyuan|Chongqing|CN|29.40|105.59|187|
3564124|Cienfuegos|Cienfuegos Province|CU|22.15|-80.45|187|
295530|Beersheba|Southern District|IL|31.25|34.79|187|
2421820|Dixinn|Conakry|GN|9.55|-13.67|187|
2497411|El Oued|El Oued|DZ|33.36|6.86|187|
4276873|Overland Park|Kansas|US|38.98|-94.67|187|
1259064|Raebareli|Uttar Pradesh|IN|26.23|81.23|186|
7910932|Shangri-La|Yunnan|CN|27.83|99.71|186|
4776024|Newport News|Virginia|US|36.98|-76.43|186|
8417605|Yangcheng|Chongqing|CN|30.00|106.26|186|
2453348|Mopti|Mopti|ML|14.48|-4.18|186|
248460|Khuraybat as Sūq|Amman|JO|31.88|35.92|186|
2216885|Zawiya|Az Zawiyah|LY|32.75|12.73|186|
3979802|Zamora de Hidalgo|Michoacán|MX|19.98|-102.29|186|
1270351|Haridwar|Uttarakhand|IN|29.95|78.16|186|
380174|Ad-Damazin|Blue Nile|SD|11.79|34.36|186|
1529531|Dunhuang|Gansu|CN|40.17|94.68|186|
1805704|Jing’an|Guangdong|CN|22.21|113.29|186|
3003796|Le Havre|Normandy|FR|49.49|0.11|186|
11127930|Phusro|Jharkhand|IN|23.76|86.01|186|
3110044|Donostia / San Sebastián|Basque Country|ES|43.31|-1.97|185|
3521168|Poza Rica de Hidalgo|Veracruz|MX|20.53|-97.46|185|
358840|Bilbeis|Sharqia|EG|30.42|31.56|185|
1691444|Roxas City|Western Visayas|PH|11.59|122.75|185|
2994540|Paris 20 Ménilmontant|Île-de-France|FR|48.86|2.40|185|
305268|Kütahya|Kütahya|TR|39.42|29.98|185|
1633037|Palopo|South Sulawesi|ID|-2.99|120.20|185|
2852458|Potsdam|Brandenburg|DE|52.40|13.07|185|
3173331|Modena|Emilia-Romagna|IT|44.65|10.93|185|
750516|Bolu|Bolu|TR|40.74|31.61|185|
1255716|Sopāra|Maharashtra|IN|19.42|72.80|185|
1849845|Toyokawa|Aichi|JP|34.82|137.40|185|
1279335|Adoni|Andhra Pradesh|IN|15.63|77.27|185|
1861107|Izumi|Osaka|JP|34.48|135.43|185|
12157007|Santa Anita - Los Ficus|Lima region|PE|-12.05|-76.97|185|
9827976|Paltan|Dhaka Division|BD|23.74|90.41|184|
173377|Al Qāmishlī|Al-Hasakah|SY|37.05|41.23|184|
1512236|Abakan|Khakasiya Republic|RU|53.72|91.43|184|
1631648|Pemalang|Central Java|ID|-6.89|109.38|184|
2758401|Breda|North Brabant|NL|51.59|4.78|184|
1214724|Langsa|Aceh|ID|4.47|97.97|184|
1562773|Vĩnh Châu|Can Tho City|VN|9.32|105.98|184|
2038584|Baishan|Jilin|CN|41.94|126.42|184|
1255560|Sūjāngarh|Rajasthan|IN|27.70|74.47|184|
3458498|Linhares|Espírito Santo|BR|-19.39|-40.07|184|
2519752|Castelló de la Plana|Valencia|ES|39.99|-0.05|184|
11611487|Tachikawa|Tokyo|JP|35.71|139.42|184|
8555643|Cergy-Pontoise|Île-de-France|FR|49.04|2.08|183|
101732|Unaizah|Al-Qassim Region|SA|26.10|44.00|183|
4076598|Mobile|Alabama|US|30.69|-88.04|183|
2638785|St Helens|England|GB|53.45|-2.73|183|
4155966|Fort Lauderdale|Florida|US|26.12|-80.14|183|
1638063|Lembang|West Java|ID|-6.81|107.62|183|
3029374|Paris 18 Buttes-Montmartre|Île-de-France|FR|48.89|2.34|183|
671768|Oradea|Bihor County|RO|47.05|21.92|183|
3407357|Araguaína|Tocantins|BR|-7.19|-48.21|183|
2842647|Saarbrücken|Saarland|DE|49.23|7.01|183|
160892|Bunda|Mara|TZ|-2.02|33.87|183|
2479536|Skikda|Skikda|DZ|36.88|6.91|183|
1215957|Tirmiz|Surxondaryo Region|UZ|37.22|67.28|183|
1626899|Singosari|East Java|ID|-7.89|112.67|183|
3452640|Porto Seguro|Bahia|BR|-16.45|-39.06|183|
3644918|Cúa|Miranda|VE|10.16|-66.88|183|
1256052|Sirsa|Haryana|IN|29.53|75.03|183|
1504826|Kamensk-Ural’skiy|Sverdlovsk Oblast|RU|56.41|61.93|183|
2523630|Reggio Calabria|Calabria|IT|38.11|15.66|182|
13156932|Dinapur Nizamat|Bihar|IN|25.64|85.05|182|
5393049|Santa Clarita|California|US|34.39|-118.54|182|
1014073|Carletonville|Gauteng|ZA|-26.36|27.40|182|
2421535|Dubréka|Kindia|GN|9.79|-13.52|182|
1635283|Metro|Lampung|ID|-5.11|105.31|182|
359280|Banhā|Qalyubia|EG|30.46|31.18|182|
1277799|Bahraigh|Uttar Pradesh|IN|27.57|81.59|182|
98622|Ash Shaţrah|Dhi Qar|IQ|31.41|46.17|182|
1818483|Tsing Yi Town|Kwai Tsing District|HK|22.35|114.10|182|
1308522|Monywa|Sagaing Region|MM|22.11|95.14|182|
3726540|Dessalines|Artibonite|HT|19.26|-72.52|182|
185131|Mwala|Machakos County|KE|-1.35|37.45|182|
1267885|Kāraikkudi|Tamil Nadu|IN|10.07|78.77|182|
3649017|Araure|Portuguesa|VE|9.58|-69.24|182|
3470636|Barra Mansa|Rio de Janeiro|BR|-22.54|-44.17|182|
13157013|Sultan Pur Majra|Delhi|IN|28.69|77.08|182|
1784617|Zhenping|Henan|CN|33.03|112.23|182|
2038650|Anda|Heilongjiang|CN|46.45|125.30|181|
3015772|Paris 13 Gobelins|Île-de-France|FR|48.83|2.36|181|
2122104|Petropavlovsk-Kamchatsky|Kamchatka|RU|53.06|158.63|181|
246013|Wādī as Sīr|Amman|JO|31.95|35.82|181|
6657205|Fardīs|Tehran|IR|35.76|51.00|181|
4612862|Chattanooga|Tennessee|US|35.05|-85.31|181|
1270711|Guna|Madhya Pradesh|IN|24.65|77.31|181|
2615876|Odense|South Denmark|DK|55.40|10.39|181|
3906194|Sacaba|Cochabamba|BO|-17.40|-66.04|181|
3590979|Quetzaltenango|Quetzaltenango|GT|14.84|-91.52|181|
2037222|Gongzhuling|Jilin|CN|43.50|124.82|181|
1274784|Chandannagar|West Bengal|IN|22.86|88.37|181|
1277820|Baharampur|West Bengal|IN|24.10|88.25|181|
670474|Ploieşti|Prahova|RO|44.95|26.02|181|
3436043|Berazategui|Buenos Aires|AR|-34.77|-58.21|181|
12501195|Shahuwadi|Maharashtra|IN|16.91|73.95|180|
1264621|Madanapalle|Andhra Pradesh|IN|13.55|78.50|180|
1336144|Tangail|Dhaka Division|BD|24.25|89.92|180|
1668875|Shulin|Taipei|TW|24.99|121.42|180|
747712|Edirne|Edirne|TR|41.68|26.56|180|
6087029|Nepean|Ontario|CA|45.34|-75.72|180|
12492669|Pingwu County|Sichuan|CN|32.41|104.53|180|
1316752|Kyaukpyu|Rakhine|MM|19.43|93.55|180|
1570656|Phúc Yên|Phu Tho|VN|21.24|105.70|180|
1256451|Shivpuri|Madhya Pradesh|IN|25.42|77.66|180|
1832847|Yangju|Gyeonggi-do|KR|37.83|127.06|180|
6545348|Praga Południe|Mazovia|PL|52.24|21.09|180|
912764|Kasama|Northern Province|ZM|-10.21|31.18|180|
1255349|Surendranagar|Gujarat|IN|22.73|71.65|180|
2296606|Obuase|Ashanti|GH|6.20|-1.67|180|
3461563|Ibirité|Minas Gerais|BR|-20.02|-44.06|180|
1706889|Legaspi|Bicol Region|PH|13.14|123.74|179|
12253704|Phú Quốc|An Giang|VN|10.29|104.01|179|
508101|Podolsk|Moscow Oblast|RU|55.42|37.55|179|
1630341|Purwakarta|West Java|ID|-6.56|107.44|179|
1513886|Jizzax|Jizzakh Region|UZ|40.13|67.83|179|
3463422|Ferraz de Vasconcelos|São Paulo|BR|-23.54|-46.37|179|
2337765|Ila Orangun|Osun State|NG|8.02|4.90|179|
1584242|Thị Trấn Đại Từ|Thai Nguyen|VN|21.63|105.64|179|
1261473|Neyveli|Tamil Nadu|IN|11.61|79.50|179|
3472177|Angra dos Reis|Rio de Janeiro|BR|-23.01|-44.32|179|
1786067|Qianjiang|Hubei|CN|30.42|112.89|179|
2911240|Hamm|North Rhine-Westphalia|DE|51.68|7.82|179|
1606250|Si Racha|Chon Buri|TH|13.17|100.93|179|
2476897|Tiaret|Tiaret|DZ|35.37|1.32|179|
3848950|La Rioja|La Rioja|AR|-29.41|-66.86|179|
1256287|Silchar|Assam|IN|24.83|92.80|179|
2271772|Amadora|Lisbon|PT|38.75|-9.23|179|
3529986|Cuautitlán|México|MX|19.67|-99.18|179|
2646057|Ipswich|England|GB|52.06|1.16|179|
1055429|Toliara|Atsimo-Andrefana|MG|-23.35|43.67|179|
3029372|Paris 19 Buttes-Chaumont|Île-de-France|FR|48.88|2.38|179|
2323390|Saki|Oyo State|NG|8.67|3.39|179|
2498611|Chlef|Chlef|DZ|36.17|1.33|179|
3558729|Fontanar|Havana|CU|23.02|-82.41|179|
6621166|Seogwipo|Jeju-do|KR|33.25|126.56|179|
1716995|Concepcion|Central Luzon|PH|15.33|120.66|179|
5512909|Spring Valley|Nevada|US|36.11|-115.25|178|
910111|Livingstone|Southern Province|ZM|-17.84|25.85|178|
964349|Potchefstroom|North West|ZA|-26.72|27.10|178|
5393287|Santa Rosa|California|US|38.44|-122.71|178|
13546343|Sambizanga|Luanda|AO|-8.79|13.28|178|
1259312|Proddatūr|Andhra Pradesh|IN|14.75|78.55|178|
1295765|Sittwe|Rakhine|MM|20.15|92.90|178|
145757|Dundo|Luanda Norte|AO|-7.37|20.82|178|
2661604|Basel|Basel-City|CH|47.56|7.57|178|
1309793|Meiktila|Mandalay Region|MM|20.88|95.86|177|
233346|Gulu|Northern Region|UG|2.77|32.30|177|
2750053|Nijmegen|Gelderland|NL|51.84|5.85|177|
355628|Idkū|Beheira|EG|31.31|30.30|177|
2666199|Uppsala|Uppsala|SE|59.86|17.64|177|
1269910|Hugli|West Bengal|IN|22.91|88.40|177|
10263066|Hashtsāl|Delhi|IN|28.63|77.06|177|
3469092|Bragança Paulista|São Paulo|BR|-22.95|-46.54|177|
295432|Bet Shemesh|Jerusalem|IL|31.73|34.99|177|
3446606|Teresópolis|Rio de Janeiro|BR|-22.42|-42.98|177|
3985604|San Luis Río Colorado|Sonora|MX|32.46|-114.77|177|
3583334|Santa Ana|Santa Ana Department|SV|13.99|-89.56|177|
5725846|Eugene|Oregon|US|44.05|-123.09|177|
2541479|Nador|Oriental|MA|35.17|-2.93|177|
290332|Al Muharraq|Muharraq|BH|26.26|50.61|177|
3103402|Bielsko-Biala|Silesia|PL|49.82|19.05|177|
352733|Marsá Maţrūḩ|Matruh|EG|31.35|27.24|176|
2759879|Almere Stad|Flevoland|NL|52.37|5.21|176|
3127461|Burgos|Castille and León|ES|42.34|-3.70|176|
1842966|Gijang|Busan|KR|35.24|129.21|176|
3637012|Lander|Miranda|VE|10.18|-66.70|176|
2980291|Saint-Étienne|Auvergne-Rhône-Alpes|FR|45.43|4.39|176|
1278708|Amroha|Uttar Pradesh|IN|28.90|78.47|176|
11612347|Narashino|Chiba|JP|35.68|140.04|176|
2505329|Béjaïa|Béjaïa|DZ|36.76|5.08|176|
1784580|Zhenzhou|Jiangsu|CN|32.28|119.17|176|
5317058|Tempe|Arizona|US|33.41|-111.91|176|
1789137|Xindi|Hubei|CN|29.82|113.47|176|
5378771|Oceanside|California|US|33.20|-117.38|176|
8416626|Fengcheng|Chongqing|CN|29.83|107.06|176|
5750162|Salem|Oregon|US|44.94|-123.04|176|
2633948|Wigan|England|GB|53.54|-2.64|175|
5351515|Garden Grove|California|US|33.77|-117.94|175|
309527|Karaman|Karaman|TR|37.18|33.22|175|
6094578|Oshawa|Ontario|CA|43.90|-78.85|175|
300614|Siverek|Şanlıurfa|TR|37.76|39.32|175|
5385955|Rancho Cucamonga|California|US|34.11|-117.59|175|
4149962|Cape Coral|Florida|US|26.56|-81.95|175|
1567032|Tân Châu|An Giang|VN|10.80|105.24|175|
1990589|Teluknaga|West Java|ID|-6.10|106.64|175|
2036401|Jiutai|Jilin|CN|44.15|125.83|175|
1274304|Chhindwāra|Madhya Pradesh|IN|22.06|78.94|175|
3460535|Itu|São Paulo|BR|-23.26|-47.30|175|
3447854|Senador Canedo|Goiás|BR|-16.71|-49.09|175|
94591|Khānaqīn|Diyala|IQ|34.35|45.39|175|
1698829|Naga|Bicol Region|PH|13.62|123.18|175|
2127733|Tomakomai|Hokkaido|JP|42.64|141.60|175|
1255062|Tambaram|Tamil Nadu|IN|12.92|80.13|175|
3985344|San Miguel de Allende|Guanajuato|MX|20.92|-100.74|175|
1647142|Cianjur|West Java|ID|-6.82|107.14|175|
1632937|Pamulang|West Java|ID|-6.34|106.74|175|
2112708|Hitachi|Ibaraki|JP|36.60|140.65|175|
3386361|Timon|Maranhão|BR|-5.09|-42.84|174|
1275984|Bhetia|Jharkhand|IN|22.79|86.14|174|
1260137|Pathānkot|Punjab|IN|32.27|75.65|174|
1163967|Tando Adam|Sindh|PK|25.77|68.66|174|
1277976|Badlapur|Maharashtra|IN|19.16|73.27|174|
1985663|Cikupa|West Java|ID|-6.24|106.51|174|
3629706|Puerto Cabello|Carabobo|VE|10.47|-68.01|174|
2111220|Sakura|Chiba|JP|35.72|140.23|174|
1849498|Ube|Yamaguchi|JP|33.94|131.25|174|
3658501|Daule|Guayas|EC|-1.86|-79.98|174|
97783|Bayjī|Salah ad Din|IQ|34.93|43.49|174|
1273802|Cuddalore|Tamil Nadu|IN|11.76|79.77|174|
3109718|Santander|Cantabria|ES|43.47|-3.80|174|
2475687|Tlemcen|Tlemcen|DZ|34.88|-1.31|174|
1256237|Shimla|Himachal Pradesh|IN|31.10|77.17|174|
417472|Shāhīn Shahr|Isfahan|IR|32.86|51.55|173|
2651817|Croydon|England|GB|51.38|-0.10|173|
1309611|Myeik|Tanintharyi Region|MM|12.44|98.60|173|
281124|Khān Yūnis|Gaza Strip|PS|31.34|34.31|173|
1283460|Dharān|Koshi|NP|26.81|87.28|173|
2867838|Mülheim|North Rhine-Westphalia|DE|51.43|6.88|173|
2522258|Albacete|Castille-La Mancha|ES|38.99|-1.86|173|
2310046|Bata|Litoral|GQ|1.86|9.77|173|
1860672|Kamakura|Kanagawa|JP|35.31|139.55|173|
3530937|Chicoloapan de Juárez|México|MX|19.42|-98.90|173|
8740017|Gadag-Betageri|Karnataka|IN|15.42|75.62|173|
1803791|Licheng|Guangdong|CN|23.30|113.82|173|
1861084|Izumo|Shimane|JP|35.37|132.77|173|
3449324|São Caetano do Sul|São Paulo|BR|-23.62|-46.55|173|
3453837|Pindamonhangaba|São Paulo|BR|-22.92|-45.46|173|
1271850|Gadag|Karnataka|IN|15.43|75.63|173|
189723|Ongata Rongai|Kajiado County|KE|-1.40|36.76|173|
3666608|Tunja|Boyacá|CO|5.54|-73.36|173|
3458930|Lages|Santa Catarina|BR|-27.82|-50.33|172|
3906791|Quillacollo|Cochabamba|BO|-17.39|-66.28|172|
3130564|Alcorcón|Madrid|ES|40.35|-3.82|172|
202905|Gisenyi|Western Province|RW|-1.70|29.26|172|
3453303|Poços de Caldas|Minas Gerais|BR|-21.79|-46.56|172|
311073|Isparta|Isparta|TR|37.76|30.55|172|
2634739|Warrington|England|GB|53.39|-2.58|172|
598098|Klaipėda|Klaipėda County|LT|55.71|21.14|172|
293788|Ramat Gan|Tel Aviv|IL|32.08|34.81|172|
2634853|Walsall|England|GB|52.59|-1.98|172|
2905891|Herne|North Rhine-Westphalia|DE|51.54|7.23|172|
2643097|Mansfield|England|GB|53.13|-1.20|172|
3169522|Reggio nell'Emilia|Emilia-Romagna|IT|44.70|10.63|172|
3470583|Barreiras|Bahia|BR|-12.15|-44.99|172|
1319364|Kēng Tung|Shan State|MM|21.63|99.93|172|
5231851|Sioux Falls|South Dakota|US|43.54|-96.73|172|
786712|Prizren|Prizren|XK|42.21|20.74|171|
2037620|Dongling|Liaoning|CN|41.81|123.58|171|
1622636|Ungaran|Central Java|ID|-7.14|110.41|171|
1849186|Urayasu|Chiba|JP|35.66|139.90|171|
9075789|Long Khánh|Dong Nai|VN|10.93|107.25|171|
1716198|Dagupan|Ilocos|PH|16.04|120.33|171|
5379439|Ontario|California|US|34.06|-117.65|171|
7027003|Watthana|Bangkok|TH|13.73|100.59|171|
1253237|Verāval|Gujarat|IN|20.91|70.37|171|
1261653|Navsari|Gujarat|IN|20.94|72.92|171|
1926134|Imabari|Ehime|JP|34.07|133.00|171|
907770|Mansa|Luapula Province|ZM|-11.20|28.89|171|
5577147|Fort Collins|Colorado|US|40.59|-105.08|171|
1588275|Bảo Lộc|Lam Dong|VN|11.55|107.81|171|
1734393|Kulim|Kedah|MY|5.36|100.56|171|
2325592|Oshodi|Lagos|NG|6.56|3.34|171|
1277835|Bahadurgarh|Haryana|IN|28.69|76.94|171|
1344377|Haldia|West Bengal|IN|22.06|88.11|171|
1518262|Temirtau|Karaganda|KZ|50.05|72.95|171|
3393001|Parnaíba|Piauí|BR|-2.90|-41.78|170|
4563243|Carolina|Carolina|PR|18.38|-65.96|170|
1259009|Rāiganj|West Bengal|IN|25.61|88.12|170|
125185|Malāyer|Hamadan Province|IR|34.30|48.82|170|
4409896|Springfield|Missouri|US|37.22|-93.30|170|
2636531|Sunderland|England|GB|54.90|-1.38|170|
1851032|Takaoka|Toyama|JP|36.75|137.02|170|
630429|Baranovichi|Brest|BY|53.13|26.01|170|
1269723|Malda|West Bengal|IN|25.00|88.15|170|
4005509|Guadalupe|Zacatecas|MX|22.75|-102.52|170|
1855189|Nishio|Aichi|JP|34.87|137.05|170|
3837056|San Luis|San Luis|AR|-33.29|-66.32|170|
2485801|Ouargla|Ouargla|DZ|31.95|5.33|170|
763166|Olsztyn|Warmia-Masuria|PL|53.78|20.49|170|
922806|Kipushi|Haut-Katanga|CD|-11.76|27.25|170|
1818223|Yuen Long Kau Hui|Yuen Long|HK|22.45|114.03|170|
1269135|Jaunpur|Uttar Pradesh|IN|25.75|82.69|170|
13494069|Khlong Sam Wa|Bangkok|TH|13.87|100.74|169|
13353695|Chūō|Tokyo|JP|35.67|139.78|169|
905395|Mufulira|Copperbelt|ZM|-12.55|28.24|169|
10263232|Deoli|Delhi|IN|28.50|77.23|169|
1242833|Jaffna|Northern Province|LK|9.67|80.01|169|
686254|Arad|Arad County|RO|46.18|21.32|169|
3531023|Chetumal|Quintana Roo|MX|18.52|-88.30|169|
1276100|Bharūch|Gujarat|IN|21.69|72.98|169|
1045512|Gurúè|Zambezia Province|MZ|-15.47|36.98|169|
7645166|San Miguel|Buenos Aires|AR|-34.54|-58.71|169|
2130057|Hirosaki|Aomori|JP|40.59|140.47|169|
3531200|Chalco de Díaz Covarrubias|México|MX|19.26|-98.90|169|
2972328|Toulon|Provence-Alpes-Côte d'Azur|FR|43.12|5.93|169|
1269937|Hoshiārpur|Punjab|IN|31.54|75.91|169|
3647444|Calabozo|Guárico|VE|8.92|-67.43|169|
281129|Jabālyā|Gaza Strip|PS|31.53|34.48|169|
4012406|Cuauhtémoc|Chihuahua|MX|28.41|-106.87|168|
3471766|Araraquara|São Paulo|BR|-21.79|-48.18|168|
3665688|Yopal|Casanare Department|CO|5.34|-72.39|168|
3433360|Ituzaingó|Corrientes|AR|-27.59|-56.69|168|
121110|Piranshahr|West Azerbaijan|IR|36.70|45.14|168|
125446|Mahābād|West Azerbaijan|IR|36.76|45.72|168|
3682426|Florencia|Caquetá|CO|1.62|-75.60|168|
1566566|Tây Hồ|Hanoi|VN|21.07|105.81|168|
1234633|Moratuwa|Western Province|LK|6.77|79.88|168|
3037656|Angers|Pays de la Loire|FR|47.47|-0.55|168|
2646277|Ilford|England|GB|51.56|0.07|168|
1177042|Hasilpur|Punjab|PK|29.69|72.55|168|
3451205|Rio das Ostras|Rio de Janeiro|BR|-22.53|-41.95|168|
255683|Pátra|West Greece|GR|38.25|21.74|168|
1582436|Đồng Xoài|Dong Nai|VN|11.53|106.88|168|
1185106|Jamālpur|Mymensingh Division|BD|24.92|89.95|168|
2129376|Kushiro|Hokkaido|JP|42.98|144.37|168|
577206|Berezniki|Perm Krai|RU|59.41|56.82|168|
2348773|Awka|Anambra|NG|6.21|7.07|168|
472761|Volgodonsk|Rostov|RU|47.51|42.15|168|
1853483|Oyama|Tochigi|JP|36.30|139.80|168|
2338385|Ijero-Ekiti|Ekiti State|NG|7.82|5.07|168|
1268907|Jīnd|Haryana|IN|29.32|76.32|168|
1498894|Miass|Chelyabinsk|RU|55.05|60.11|168|
1680932|Tuguegarao|Cagayan Valley|PH|17.62|121.72|167|
3646382|Carúpano|Sucre|VE|10.67|-63.25|167|
1265683|Kumbakonam|Tamil Nadu|IN|10.96|79.39|167|
1630997|Plumbon|West Java|ID|-6.71|108.47|167|
2938913|Darmstadt|Hesse|DE|49.87|8.65|167|
1218667|Mary|Mary|TM|37.59|61.83|167|
518970|Novocherkassk|Rostov|RU|47.42|40.09|167|
5346111|Elk Grove|California|US|38.41|-121.37|167|
293725|Reẖovot|Central District|IL|31.89|34.81|167|
295620|Ashkelon|Southern District|IL|31.67|34.57|167|
6992326|Mohali|Punjab|IN|30.68|76.72|167|
1628884|Sampit|Central Kalimantan|ID|-2.53|112.95|167|
4613868|Clarksville|Tennessee|US|36.53|-87.36|167|
1818379|Wan Chai|Wan Chai|HK|22.28|114.17|167|
2694762|Linköping|Östergötland|SE|58.41|15.62|167|
1861171|Iwata|Shizuoka|JP|34.70|137.85|167|
1175156|Kamalia|Punjab|PK|30.73|72.65|167|
4168139|Pembroke Pines|Florida|US|26.00|-80.22|167|
3675657|Maicao|La Guajira Department|CO|11.38|-72.24|167|
2128815|Obihiro|Hokkaido|JP|42.92|143.20|167|
1271912|Fatehpur|Uttar Pradesh|IN|25.93|80.81|166|
2856883|Osnabrück|Lower Saxony|DE|52.27|8.05|166|
3897347|Calama|Antofagasta|CL|-22.46|-68.92|166|
6941099|Nepalgunj|Lumbini Province|NP|28.05|81.62|166|
3530367|Comitán|Chiapas|MX|16.24|-92.14|166|
3631412|Ocumare del Tuy|Miranda|VE|10.12|-66.78|166|
6822138|Niiza|Saitama|JP|35.82|139.56|166|
5964700|Greater Sudbury|Ontario|CA|46.49|-80.99|166|
109323|Khobar|Eastern Province|SA|26.28|50.21|166|
1794060|Songcheng|Fujian|CN|26.88|120.00|166|
1619485|Bang Khun Thian|Bangkok|TH|13.66|100.43|165|
4644312|Murfreesboro|Tennessee|US|35.85|-86.39|165|
139817|Bushehr|Bushehr|IR|28.97|50.84|165|
2552615|Dar Bouazza|Casablanca-Settat|MA|33.52|-7.82|165|
1254241|Tonk|Rajasthan|IN|26.17|75.79|165|
117392|Saqqez|Kurdistan Province|IR|36.25|46.27|165|
2505530|Béchar|Béchar|DZ|31.62|-2.22|165|
1567148|Tam Kỳ|Da Nang City|VN|15.57|108.47|165|
314133|Gölbaşı|Ankara|TR|39.79|32.81|165|
3462980|Francisco Morato|São Paulo|BR|-23.28|-46.75|165|
1648759|Bima|West Nusa Tenggara|ID|-8.46|118.73|165|
1308318|Mu-se|Shan State|MM|24.00|97.90|165|
1253952|Udupi|Karnataka|IN|13.33|74.75|165|
135423|Shahrud|Semnan|IR|36.42|54.98|165|
1650227|Banjaran|West Java|ID|-7.05|107.59|165|
1254757|Thenali|Andhra Pradesh|IN|16.24|80.64|165|
946058|Mthatha|Eastern Cape|ZA|-31.59|28.78|165|
2036920|Hengshan|Heilongjiang|CN|45.21|130.90|165|
2637627|Slough|England|GB|51.51|-0.60|165|
3351599|Bocoio|Benguela|AO|-12.47|14.14|165|
4169171|Port Saint Lucie|Florida|US|27.29|-80.35|165|
1255969|Sītāpur|Uttar Pradesh|IN|27.56|80.68|164|
3186573|Zenica|Federation of B&H|BA|44.20|17.90|164|
2831580|Solingen|North Rhine-Westphalia|DE|51.17|7.08|164|
3460728|Itapetininga|São Paulo|BR|-23.59|-48.05|164|
1582926|Ðông Hà|Quang Tri|VN|16.82|107.10|164|
5339631|Corona|California|US|33.88|-117.57|164|
285629|Ḩawallī|Hawalli|KW|29.33|48.03|164|
152451|Musoma|Mara|TZ|-1.50|33.80|164|
2337490|Inisa|Osun State|NG|7.85|4.33|164|
523064|Nazran|Ingushetiya Republic|RU|43.23|44.77|164|
1711146|Ilagan|Cagayan Valley|PH|17.15|121.89|164|
2396518|Port-Gentil|Ogooué-Maritime|GA|-0.72|8.78|164|
1276321|Bhadrāvati|Karnataka|IN|13.85|75.71|164|
3449948|Santana de Parnaíba|São Paulo|BR|-23.44|-46.92|164|
1863431|Hadano|Kanagawa|JP|35.37|139.22|164|
255274|Piraeus|Attica|GR|37.94|23.65|164|
7279741|Vapi|Gujarat|IN|20.37|72.90|164|
2655095|Bournemouth|England|GB|50.72|-1.88|164|
268064|Sidon|South Governorate|LB|33.56|35.37|164|
3402383|Caxias|Maranhão|BR|-4.86|-43.36|164|
287830|‘Ibrī|Ad Dhahirah|OM|23.23|56.52|163|
195915|Jomvu|Mombasa County|KE|-3.99|39.61|163|
197745|Garissa|Garissa County|KE|-0.45|39.65|163|
1262951|Moga|Punjab|IN|30.81|75.17|163|
2640354|Peterborough|England|GB|52.57|-0.25|163|
3672328|Piedecuesta|Santander Department|CO|6.99|-73.05|163|
1792520|Tongzhou|Beijing|CN|39.90|116.66|163|
2875376|Ludwigshafen am Rhein|Rheinland-Pfalz|DE|49.48|8.45|163|
6957690|Lat Krabang|Bangkok|TH|13.72|100.78|163|
286621|Şalālah|Dhofar|OM|17.02|54.09|163|
6947641|Büyükçekmece|Istanbul|TR|41.02|28.59|163|
1258831|Rāj-Nāndgaon|Chhattisgarh|IN|21.10|81.03|163|
322830|Aydın|Aydın|TR|37.85|27.84|163|
3682631|Envigado|Antioquia|CO|6.18|-75.59|163|
3460748|Itapecerica da Serra|São Paulo|BR|-23.72|-46.85|163|
379303|Al-Junaynah|Western Darfur|SD|13.45|22.45|163|
1818116|Anbu|Guangdong|CN|23.45|116.68|163|
4710178|McKinney|Texas|US|33.20|-96.62|163|
2487134|Mostaganem|Mostaganem|DZ|35.93|0.09|163|
1514210|Chirchiq|Tashkent Region|UZ|41.47|69.58|163|
141663|Bandar-e Māhshahr|Khuzestan|IR|30.56|49.19|163|
2878234|Leverkusen|North Rhine-Westphalia|DE|51.03|6.98|163|
1695462|Pandi|Central Luzon|PH|14.87|120.96|163|
1718722|Capas|Central Luzon|PH|15.33|120.59|163|
1799389|Ning’er|Yunnan|CN|23.04|101.04|163|
2755003|Haarlem|North Holland|NL|52.38|4.64|163|
2759661|Arnhem|Gelderland|NL|51.98|5.91|162|
2223763|Nkongsamba|Littoral|CM|4.95|9.94|162|
3641099|El Vigía|Mérida|VE|8.61|-71.66|162|
3471697|Araucária|Paraná|BR|-25.59|-49.41|162|
1258109|Robertsonpet|Karnataka|IN|12.96|78.28|162|
191220|Kitale|Trans Nzoia|KE|1.02|35.01|162|
2322794|Suleja|Niger State|NG|9.18|7.18|162|
3452525|Pouso Alegre|Minas Gerais|BR|-22.23|-45.94|162|
2529317|Taza|Fes-Meknes|MA|34.21|-4.01|162|
2640729|Oxford|England|GB|51.75|-1.26|162|
360716|Al Maţarīyah|Dakahlia|EG|31.18|32.03|162|
1135689|Kunduz|Kunduz|AF|36.73|68.86|162|
1811200|Fengcheng|Jiangsu|CN|34.70|116.59|162|
1564046|Trảng Bàng|Tay Ninh|VN|11.03|106.36|162|
1253747|Unnāo|Uttar Pradesh|IN|26.55|80.49|162|
2239076|N'dalatando|Cuanza Norte|AO|-9.30|14.91|162|
1275163|Budaun|Uttar Pradesh|IN|28.04|79.13|162|
1854703|Ōgaki|Gifu|JP|35.35|136.62|162|
2641598|Newport|Wales|GB|51.59|-3.00|162|
3893629|Coquimbo|Coquimbo Region|CL|-29.95|-71.34|161|
1649541|Baubau|Southeast Sulawesi|ID|-5.46|122.60|161|
1582173|Đưc Trọng|Lam Dong|VN|11.74|108.37|161|
1648580|Blitar|East Java|ID|-8.10|112.17|161|
3472766|Alagoinhas|Bahia|BR|-12.14|-38.42|161|
952734|KwaDukuza|KwaZulu-Natal|ZA|-29.33|31.29|161|
1856775|Miyakonojō|Miyazaki|JP|31.73|131.07|161|
1264543|Madhyamgram|West Bengal|IN|22.69|88.45|161|
5364940|Lancaster|California|US|34.70|-118.14|161|
1493467|Rubtsovsk|Altai Krai|RU|51.51|81.21|161|
1529167|Tacheng|Xinjiang|CN|46.75|82.96|161|
2419533|Kindia|Kindia|GN|10.06|-12.87|161|
2208032|Tauranga|Bay of Plenty|NZ|-37.69|176.17|161|
214974|Kalemie|Tanganyika|CD|-5.95|29.19|161|
7026785|Chatuchak|Bangkok|TH|13.83|100.56|161|
3628053|San Juan de los Morros|Guárico|VE|9.91|-67.35|161|
1907146|Sayama|Saitama|JP|35.85|139.41|161|
3691674|Sullana|Piura|PE|-4.90|-80.69|161|
2747351|'s-Hertogenbosch|North Brabant|NL|51.70|5.30|161|
715429|Szeged|Csongrád|HU|46.25|20.15|161|
370737|Malakal|Upper Nile|SS|9.53|31.66|161|
1274033|Chittoor|Andhra Pradesh|IN|13.21|79.10|161|
3446370|Toledo|Paraná|BR|-24.71|-53.74|161|
3988214|Salamanca|Guanajuato|MX|20.57|-101.20|161|
1618177|Ban Khlong Prawet|Bangkok|TH|13.72|100.68|161|
1577995|La Gi|Lam Dong|VN|10.66|107.77|161|
2803201|Anderlecht|Brussels Capital|BE|50.84|4.31|161|
523812|Mytishchi|Moscow Oblast|RU|55.91|37.73|161|
3530049|Delegación Cuajimalpa de Morelos|Mexico City|MX|19.37|-99.29|160|
285066|Hebron|West Bank|PS|31.53|35.09|160|
3403741|Camaragibe|Pernambuco|BR|-8.02|-34.98|160|
3457000|Mogi Guaçu|São Paulo|BR|-22.37|-46.95|160|
3584399|Mejicanos|San Salvador Department|SV|13.72|-89.19|160|
1563926|Trà Vinh|Vinh Long|VN|9.95|106.34|160|
1632353|Parepare|South Sulawesi|ID|-4.01|119.63|160|
1269280|Jāmuria|West Bengal|IN|23.70|87.08|160|
2358946|Koudougou|Centre-Ouest|BF|12.25|-2.37|160|
1293960|Taunggyi|Shan State|MM|20.79|97.04|160|
76184|Dhamār|Dhamār|YE|14.54|44.41|160|
91057|Ash Sharqāt|Salah ad Din|IQ|35.52|43.23|160|
690548|Uzhhorod|Zakarpattia|UA|48.62|22.29|160|
3021372|Dijon|Bourgogne-Franche-Comté|FR|47.31|5.01|160|
499292|Salavat|Bashkortostan Republic|RU|53.38|55.91|160|
2344053|Ede|Osun State|NG|7.74|4.44|160|
2464960|Sukrah|Ariana Governorate|TN|36.88|10.25|160|
3996663|Manzanillo|Colima|MX|19.12|-104.34|160|
3595237|Jalapa|Jalapa|GT|14.64|-89.99|160|
1873014|Paech’ŏn-ŭp|South Hwanghae|KP|37.99|126.30|160|
4459467|Cary|North Carolina|US|35.79|-78.78|160|
2439376|Tahoua|Tahoua Region|NE|14.89|5.27|159|
4744091|Alexandria|Virginia|US|38.80|-77.05|159|
3518723|Tuxtepec|Oaxaca|MX|18.09|-96.13|159|
7483743|Puthia|Rajshahi Division|BD|24.37|88.83|159|
2988394|Paris 16 Passy|Île-de-France|FR|48.86|2.28|159|
1784554|Zhicheng|Hubei|CN|30.30|111.50|159|
1884365|Ang Mo Kio New Town||SG|1.38|103.84|159|
189386|Limuru|Kiambu County|KE|-1.11|36.64|159|
3538803|San Miguel del Padrón|Havana|CU|23.10|-82.33|159|
3903320|Tarija|Tarija Department|BO|-21.54|-64.73|159|
3454783|Patos de Minas|Minas Gerais|BR|-18.58|-46.52|159|
2857458|Oldenburg|Lower Saxony|DE|53.14|8.21|159|
3034610|Paris 17 Batignolles-Monceau|Île-de-France|FR|48.88|2.32|159|
11468431|Matsusaka|Mie|JP|34.58|136.54|159|
3837702|Catamarca|Catamarca|AR|-28.47|-65.79|159|
1850311|Tochigi|Tochigi|JP|36.38|139.73|159|
2503701|Bordj Bou Arreridj|Bordj Bou Arréridj|DZ|36.07|4.76|159|
338998|Dīla|South Ethiopia Regional State|ET|6.42|38.32|159|
7284820|Jaigaon|West Bengal|IN|26.85|89.38|159|
3471335|Atibaia|São Paulo|BR|-23.12|-46.55|159|
1276720|Batāla|Punjab|IN|31.81|75.20|159|
3014728|Grenoble|Auvergne-Rhône-Alpes|FR|45.18|5.71|159|
91597|Sāmarrā’|Salah ad Din|IQ|34.20|43.89|159|
5317071|Tempe Junction|Arizona|US|33.41|-111.94|158|
5380698|Palmdale|California|US|34.58|-118.12|158|
1735106|George Town|Penang|MY|5.41|100.34|158|
2498766|El Achir|Bordj Bou Arréridj|DZ|36.06|4.63|158|
5355933|Hayward|California|US|37.67|-122.08|158|
1261039|Orai|Uttar Pradesh|IN|25.99|79.45|158|
1565136|Thốt Nốt|Can Tho City|VN|10.27|105.53|158|
890422|Gweru|Midlands Province|ZW|-19.45|29.82|158|
3408424|Abaetetuba|Pará|BR|-1.72|-48.88|158|
13631347|Panguíla|Bengo|AO|-8.69|13.45|158|
7026787|Chom Thong|Bangkok|TH|13.68|100.48|158|
1213614|Sunggal|North Sumatra|ID|3.58|98.62|158|
2766824|Salzburg|Salzburg|AT|47.80|13.04|158|
2252309|Diourbel|Diourbel Region|SN|14.65|-16.24|158|
1849429|Ueda|Nagano|JP|36.40|138.28|157|
1819757|Aberdeen|Southern District|HK|22.25|114.15|157|
5391295|Salinas|California|US|36.68|-121.66|157|
3529982|Cuautla|Morelos|MX|18.81|-98.96|157|
1214191|Perbaungan|North Sumatra|ID|3.57|98.96|157|
1608258|Nong Chok|Bangkok|TH|13.86|100.86|157|
2014006|Ussuriysk|Primorye|RU|43.80|131.96|157|
11250625|Arif Wala|Balochistan|PK|26.32|66.30|157|
2035644|Nanpiao|Liaoning|CN|41.10|120.75|157|
3174659|Livorno|Tuscany|IT|43.54|10.33|157|
3838874|Río Cuarto|Cordoba|AR|-33.13|-64.35|157|
335035|Harar|Harari|ET|9.31|42.12|157|
617239|Tiraspol|Transnistria|MD|46.84|29.63|157|
2649997|Enfield Town|England|GB|51.65|-0.08|157|
940316|Westonaria|Gauteng|ZA|-26.32|27.65|157|
8416218|Lizhi|Chongqing|CN|29.70|107.40|157|
6822096|Hitachi-Naka|Ibaraki|JP|36.40|140.53|157|
1257804|Saharsa|Bihar|IN|25.87|86.60|157|
350789|Qalyub|Qalyubia|EG|30.18|31.21|156|
3595803|Escuintla|Escuintla|GT|14.30|-90.79|156|
2514169|Marbella|Andalusia|ES|36.52|-4.89|156|
315498|Ereğli|Konya|TR|37.51|34.05|156|
1732687|Batu Pahat|Johor|MY|1.85|102.93|156|
1735453|Sitiawan|Perak|MY|4.22|100.70|156|
1700868|Mariveles|Central Luzon|PH|14.43|120.49|156|
3518135|San Pablo de las Salinas|México|MX|19.67|-99.09|156|
1152473|Lampang|Lampang|TH|18.29|99.49|156|
2633352|York|England|GB|53.96|-1.08|156|
1591474|Bạc Liêu|Ca Mau|VN|9.29|105.73|156|
8299780|Juja|Kiambu County|KE|-1.10|37.01|156|
330118|Nek’emtē|Oromiya|ET|9.08|36.55|156|
2686657|Örebro|Örebro|SE|59.27|15.21|156|
99062|Al Miqdādīyah|Diyala|IQ|33.98|44.94|156|
2112312|Katsuta|Ibaraki|JP|36.38|140.53|156|
2309527|Malabo|Bioko Norte|GQ|3.76|8.78|156|
1253200|Vidisha|Madhya Pradesh|IN|23.53|77.81|156|
1563281|Tuy Hòa|Dak Lak|VN|13.10|109.32|156|
1797632|Yizhou|Guangxi|CN|24.50|108.67|156|
1788669|Xinqiao|Shanghai|CN|31.07|121.31|156|
5400075|Sunnyvale|California|US|37.37|-122.04|156|
2294700|Tema|Greater Accra|GH|5.67|-0.02|156|
2033413|Yichun|Heilongjiang|CN|47.72|128.88|156|
1582190|Đức Phổ|Quang Ngai|VN|14.81|108.96|156|
3518407|San Martin Texmelucan de Labastida|Puebla|MX|19.28|-98.44|156|
250336|Ar Ramthā|Irbid|JO|32.56|36.01|156|
1270407|Hanumāngarh|Rajasthan|IN|29.58|74.33|156|
783920|Zemun|Central Serbia|RS|44.85|20.40|156|
3345439|Telford|England|GB|52.68|-2.45|156|
2334327|Kisi|Oyo State|NG|9.08|3.85|156|
3456290|Nilópolis|Rio de Janeiro|BR|-22.81|-43.41|156|
3587923|Villa Canales|Guatemala|GT|14.48|-90.53|155|
1712051|Guyong|Central Luzon|PH|14.84|120.98|155|
2537406|Settat|Casablanca-Settat|MA|33.00|-7.62|155|
3468879|Brusque|Santa Catarina|BR|-27.10|-48.91|155|
6317837|Paço do Lumiar|Maranhão|BR|-2.53|-44.11|155|
1176241|Jampur|Punjab|PK|29.64|70.60|155|
934154|Port Louis|Port Louis|MU|-20.16|57.50|155|1
1859675|Kawanishi|Hyōgo|JP|34.82|135.42|155|
1254657|Thānesar|Haryana|IN|29.97|76.83|155|
232713|Kajansi|Central Region|UG|0.22|32.53|155|
361179|Al Ḩawāmidīyah|Giza|EG|29.90|31.25|155|
1270239|Hassan|Karnataka|IN|13.01|76.10|155|
1919014|Lianghu|Zhejiang|CN|29.99|120.90|155|
1266486|Kishangarh|Rajasthan|IN|26.59|74.85|155|
6254843|Birendranagar|Karnali Pradesh|NP|28.60|81.62|155|
10265162|Dalūpura|Delhi|IN|28.61|77.32|155|
1809879|Guangshui|Hubei|CN|31.62|114.00|155|
935264|Saint-Denis|Reunion|RE|-20.88|55.45|155|1
683902|Brăila|Brăila County|RO|45.27|27.97|155|
532615|Lyubertsy|Moscow Oblast|RU|55.68|37.89|155|
217745|Bumba|Mongala|CD|2.19|22.47|155|
8740322|Rudrapur|Uttarakhand|IN|28.98|79.40|155|
3884373|La Serena|Coquimbo Region|CL|-29.91|-71.25|155|
717582|Miskolc|Borsod-Abaúj-Zemplén|HU|48.10|20.78|155|
362485|Abū Kabīr|Sharqia|EG|30.73|31.67|154|
1808872|Fu’an|Fujian|CN|27.09|119.64|154|
7931934|Kitengela|Kajiado County|KE|-1.48|36.96|154|
4692559|Frisco|Texas|US|33.15|-96.82|154|
2033168|Zhaodong|Heilongjiang|CN|46.05|125.96|154|
1529085|Wujiaqu|Xinjiang|CN|44.16|87.52|154|
2323090|Shomolu|Lagos|NG|6.54|3.37|154|
2216349|Janzūr|Al Jafarah|LY|32.82|13.02|154|
1024552|Xai-Xai|Gaza Province|MZ|-25.05|33.64|154|
4951788|Springfield|Massachusetts|US|42.10|-72.59|154|
1262067|Nalgonda|Telangana|IN|17.05|79.27|154|
231954|Katabi|Central Region|UG|0.08|32.47|154|
1884178|Gwangyang|Jeollanam-do|KR|34.94|127.70|154|
543460|Kovrov|Vladimir Oblast|RU|56.36|41.32|154|
298033|Viranşehir|Şanlıurfa|TR|37.22|39.76|154|
1855078|Noda|Chiba|JP|35.95|139.87|154|
3511540|San Cristóbal|San Cristóbal|DO|18.42|-70.11|154|
4619947|East Chattanooga|Tennessee|US|35.07|-85.25|154|
146384|Limassol|Limassol|CY|34.68|33.04|154|
1860034|Kariya|Aichi|JP|34.98|136.98|154|
4717782|Pasadena|Texas|US|29.69|-95.21|154|
352181|Mīt Ghamr|Dakahlia|EG|30.72|31.26|154|
1789273|Sanshui|Guangdong|CN|23.15|112.89|154|
4431410|Jackson|Mississippi|US|32.30|-90.18|154|
2756071|Enschede|Overijssel|NL|52.22|6.90|154|
1816265|Boshan|Shandong|CN|36.48|117.83|154|
1270164|Hazāribāgh|Jharkhand|IN|23.99|85.36|154|
1814786|Yangchun|Guangdong|CN|22.17|111.78|154|
2479215|Souk Ahras|Souk Ahras|DZ|36.29|7.95|153|
201521|Musanze|Northern Province|RW|-1.50|29.63|153|
1263220|Medinīpur|West Bengal|IN|22.42|87.32|153|
1846986|Andong|Gyeongsangbuk-do|KR|36.57|128.73|153|
1277508|Bālurghāt|West Bengal|IN|25.22|88.78|153|
5384170|Pomona|California|US|34.06|-117.75|153|
3625515|Valle de La Pascua|Guárico|VE|9.22|-66.01|153|
3943789|Chincha Alta|Ica|PE|-13.41|-76.13|153|
2172797|Cairns|Queensland|AU|-16.92|145.77|153|
1271976|Fyzābād|Uttar Pradesh|IN|26.78|82.15|153|
1590900|Thị Trấn Thuận Châu|Sơn La Province|VN|21.44|103.69|153|
1273581|Dinapore|Bihar|IN|25.64|85.05|153|
1812728|Dingzhou|Hebei|CN|38.51|114.99|153|
4273837|Kansas City|Kansas|US|39.11|-94.63|153|
98530|As Samawah|Muthanna|IQ|31.33|45.29|153|
1259395|Porbandar|Gujarat|IN|21.64|69.61|153|
2040959|Sinp’o|South Hamgyong|KP|40.04|128.19|153|
1798919|Pengpu|Shanghai|CN|31.29|121.44|153|
1162456|Wazirabad|Punjab|PK|32.44|74.12|153|
5427946|Lakewood|Colorado|US|39.70|-105.08|153|
97990|Baqubah|Diyala|IQ|33.75|44.61|153|
90532|Sumayl|Duhok|IQ|36.86|42.85|153|
10303650|Simele|Duhok|IQ|36.86|42.85|153|
2864118|Neuss|North Rhine-Westphalia|DE|51.20|6.69|152|
1815302|Chenghua|Guangdong|CN|23.46|116.77|152|
1869446|Songnim-ni|North Hwanghae|KP|38.76|125.64|152|
1277397|Bānda|Uttar Pradesh|IN|25.48|80.33|152|
1586296|Cần Giuộc|Tay Ninh|VN|10.61|106.67|152|
2035980|Longfeng|Heilongjiang|CN|46.53|125.10|152|
2037201|Beining|Liaoning|CN|41.60|121.79|152|
132938|Gonbad-e Kāvūs|Golestan|IR|37.25|55.17|152|
11204106|Etwatwa|Gauteng|ZA|-26.13|28.45|152|
7279570|Higashimurayama|Tokyo|JP|35.75|139.47|152|
3399058|Garanhuns|Pernambuco|BR|-8.88|-36.50|152|
1270079|Hindupur|Andhra Pradesh|IN|13.83|77.49|152|
3137115|Stavanger|Rogaland|NO|58.97|5.73|152|
1737486|Bintulu|Sarawak|MY|3.17|113.03|152|
2640101|Poole|England|GB|50.71|-1.98|152|
361661|Akhmīm|Sohag|EG|26.56|31.75|151|
1173491|Kohat|Khyber Pakhtunkhwa|PK|33.58|71.45|151|
2849483|Regensburg|Bavaria|DE|49.02|12.10|151|
1172035|Layyah|Punjab|PK|30.96|70.94|151|
355026|Girga|Sohag|EG|26.34|31.89|151|
2299522|Koforidua|Eastern|GH|6.09|-0.26|151|
3118150|Logroño|La Rioja|ES|42.47|-2.45|151|
1276634|Beāwar|Rajasthan|IN|26.10|74.32|151|
1164970|Shujaabad|Punjab|PK|29.88|71.29|151|
5346827|Escondido|California|US|33.12|-117.09|151|
13286467|Ṣuwayliḥ|Balqa|JO|32.02|35.84|151|
315373|Erzincan|Erzincan|TR|39.74|39.49|151|
307515|Kırşehir|Kırşehir|TR|39.15|34.16|151|
2511401|La Laguna|Canary Islands|ES|28.49|-16.32|151|
1522203|Kokshetau|Aqmola|KZ|53.28|69.39|151|
1179406|Eminabad|Punjab|PK|32.04|74.26|151|
1278667|Anantnag|Jammu and Kashmir|IN|33.73|75.15|151|
1858445|Kukichūō|Saitama|JP|36.07|139.67|151|
2521420|Badajoz|Extremadura|ES|38.88|-6.97|151|
7302856|Serilingampalle|Telangana|IN|17.49|78.30|151|
3870282|Talcahuano|Biobio|CL|-36.72|-73.12|150|
3895088|Chillán|Ñuble|CL|-36.61|-72.10|150|
1176106|Jaranwala|Punjab|PK|31.33|73.42|150|
1578163|Kỳ Anh|Hà Tĩnh Province|VN|18.06|106.30|150|
1608236|Nong Khaem|Bangkok|TH|13.71|100.35|150|
3992619|Piedras Negras|Coahuila|MX|28.70|-100.52|150|
307084|Kızıltepe|Mardin|TR|37.19|40.58|150|
1856367|Musashino|Tokyo|JP|35.71|139.56|150|
3455070|Paranaguá|Paraná|BR|-25.52|-48.53|150|
579464|Balashikha|Moscow Oblast|RU|55.79|37.95|150|
1259005|Raigarh|Chhattisgarh|IN|21.90|83.40|150|
5962204|Gloucester|Ontario|CA|45.35|-75.63|150|
942470|Vryheid|KwaZulu-Natal|ZA|-27.77|30.79|150|
7302828|Malkajgiri|Telangana|IN|17.45|78.53|150|
1842944|Gimcheon|Gyeongsangbuk-do|KR|36.12|128.12|150|
7473418|Bercham|Perak|MY|4.64|101.14|150|
13118091|Setia Alam|Selangor|MY|3.10|101.46|150|
13118229|Bandar Tasik Puteri|Selangor|MY|3.29|101.47|150|
1163198|Tordher|Khyber Pakhtunkhwa|PK|33.99|72.29|150|
1645457|Dili|Dili Municipality|TL|-8.56|125.57|150|1
290340|Manama|Manama|BH|26.23|50.59|147|1
3374333|Praia|Praia|CV|14.93|-23.51|138|1
3513090|Willemstad||CW|12.12|-68.89|125|1
2661552|Bern|Bern|CH|46.95|7.45|122|1
3413829|Reykjavík|Capital Region|IS|64.14|-21.90|119|1
1282027|Male|Kaafu Atoll|MV|4.18|73.51|104|1
1252416|Thimphu|Thimphu District|BT|27.47|89.64|99|1
3374036|Bridgetown|Saint Michael|BB|13.11|-59.62|99|1
2139521|Nouméa|South Province|NC|-22.27|166.45|93|1
3570675|Fort-de-France|Martinique|MQ|14.60|-61.07|90|1
2198148|Suva|Central|FJ|-18.14|178.43|77|1
2960316|Luxembourg|Luxembourg|LU|49.61|6.13|77|1
934985|Mbabane|Hhohho Region|SZ|-26.32|31.13|76|1
921772|Moroni|Grande Comore|KM|-11.70|43.26|75|1
426272|Gitega|Gitega|BI|-3.43|29.92|65|1
1820906|Bandar Seri Begawan|Brunei-Muara District|BN|4.89|114.94|64|1
3382160|Cayenne|Guyane|GF|4.94|-52.33|62|1
285787|Kuwait City|Al Asimah|KW|29.37|47.97|60|1
2108502|Honiara|Honiara|SB|-9.43|159.95|56|1
921815|Mamoudzou|Mamoudzou|YT|-12.78|45.23|55|1
2410763|São Tomé|São Tomé Island|ST|0.34|6.73|53|1
3576022|Saint John’s|Saint John Parish|AG|17.12|-61.84|52|1
3573890|Port of Spain|Port of Spain|TT|10.67|-61.52|49|1
7828758|Saipan|Saipan|MP|15.21|145.75|48|1
4035413|Apia|Tuamasaga|WS|-13.83|-171.77|40|1
2110257|Tarawa|Gilbert Islands|KI|1.33|172.98|40|1
2413876|Banjul|Banjul|GM|13.45|-16.58|37|1
2135171|Port-Vila|Shefa|VU|-17.74|168.31|36|1
2993458|Monaco|Municipality of Monaco|MC|43.74|7.42|33|1
3577154|Oranjestad||AW|12.52|-70.03|30|1
3580661|George Town|George Town|KY|19.29|-81.37|29|1
3042091|Saint Helier|St Helier|JE|49.19|-2.10|28|1
2411585|Gibraltar||GI|36.14|-5.35|27|1
4033936|Papeete|Îles du Vent|PF|-17.53|-149.57|26|1
3042237|Douglas|Douglas|IM|54.15|-4.48|26|1
2113779|Majuro|Majuro Atoll|MH|7.09|171.38|25|1
3577887|Kingstown|Saint George Parish|VC|13.16|-61.23|25|1
241131|Victoria|La Rivière Anglaise|SC|-4.62|55.46|23|1
4032402|Nuku‘alofa|Tongatapu|TO|-21.14|-175.20|22|1
3041563|Andorra la Vella|Andorra la Vella|AD|42.51|1.52|20|1
3576812|Castries|Castries|LC|14.00|-61.01|20|1
4795467|Charlotte Amalie|Saint Thomas Island|VI|18.34|-64.93|20|1
3575635|Roseau|Saint George Parish|DM|15.30|-61.39|17|1
3042287|Saint Peter Port|St Peter Port|GG|49.46|-2.54|16|1
3421319|Nuuk|Sermersooq|GL|64.18|-51.72|15|1
3582672|Belmopan|Cayo District|BZ|17.25|-88.76|13|1
4035715|Avarua|Rarotonga|CK|-21.21|-159.78|13|1
2611396|Tórshavn|Streymoy|FO|62.01|-6.77|13|1
3575551|Basseterre|Saint George Basseterre|KN|17.30|-62.72|13|1
5881576|Pago Pago|Eastern District|AS|-14.28|-170.70|12|1
3579732|Basse-Terre|Guadeloupe|GP|16.00|-61.73|11|1
3041732|Mariehamn|Mariehamn|AX|60.10|19.93|11|1
3513563|Kralendijk|Bonaire|BQ|12.15|-68.27|11|1
3577430|Road Town||VG|18.43|-64.62|8|1
3579925|Saint George's|Saint George Parish|GD|12.05|-61.75|8|1
2081986|Palikir|Pohnpei State|FM|6.92|158.16|7|1
2562305|Valletta|Port|MT|35.90|14.51|7|1
2110394|Funafuti|Funafuti|TV|-8.52|179.19|6|1
3424934|Saint-Pierre|Saint-Pierre|PM|46.78|-56.18|6|1
3579132|Gustavia||BL|17.89|-62.85|6|1
3578851|Marigot||MF|18.07|-63.08|6|1
3042030|Vaduz|Vaduz|LI|47.14|9.52|5|1
3168070|San Marino|San Marino|SM|43.94|12.45|5|1
3576994|Cockburn Town||TC|21.46|-71.14|4|1
2729907|Longyearbyen|Svalbard|SJ|78.22|15.65|2|1
3426691|Stanley||FK|-51.69|-57.86|2|1
3573374|The Valley|The Valley|AI|18.22|-63.06|2|1
12226438|Ciudad de la Paz|Djibloho|GQ|1.59|10.82|2|1
3513392|Philipsburg||SX|18.03|-63.05|1|1
2078127|Flying Fish Cove||CX|-10.42|105.68|1|1
4034821|Mata-Utu|Uvea|WF|-13.28|-176.17|1|1
7626461|Yaren|Yaren District|NR|-0.55|166.93|1|1
4044012|Hagåtña|Hagatna|GU|13.48|144.75|1|1
3573197|Hamilton|Hamilton city|BM|32.29|-64.78|1|1
2161314|Kingston||NF|-29.05|167.97|1|1
6691831|Vatican City||VA|41.90|12.45|1|1
3370903|Jamestown|Saint Helena|SH|-15.92|-5.72|1|1
4036284|Alofi||NU|-19.05|-169.92|1|1
7304591|West Island||CC|-12.16|96.82|0|1
4030723|Adamstown||PN|-25.07|-130.10|0|1
1546102|Port-aux-Français|Kerguelen|TF|-49.35|70.22|0|1
3426466|Grytviken||GS|-54.28|-36.51|0|1
3578069|Plymouth|Saint Anthony|MS|16.71|-62.21|0|1
8063361|Ngerulmud|Melekeok|PW|7.50|134.62|0|1
`;
if (typeof module !== "undefined") {
    module.exports = { CITY_LINES };
}
