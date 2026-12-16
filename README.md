# কুমিল্লা একদিনের ভ্রমণ — Cumilla Journey

মহানগর প্রভাতীতে ঢাকা থেকে কুমিল্লা, তারপর সিএনজি/অটো/রিকশায় ওয়ার সিমেট্রি (বৃহস্পতিবার সকাল ৮টা–দুপুর ১২টা মাত্র খোলা, তাই সবার আগে ১১:২০–১১:৫০), রাণী ময়নামতির প্রাসাদ, কোটবাড়িতে যোহর ও দুপুরের খাবার, শালবন বিহার, ময়নামতি জাদুঘর, নব শালবন বিহার, রূপবান মুড়া, ইটাখোলা মুড়া, আসর ৩:৪০, ধর্মসাগর ৪:১৫–৪:৫০ ঘুরে মহানগর গোধূলিতে ঢাকা ফেরা। লাইভ কাউন্টডাউন, কুমিল্লার আবহাওয়া ও কুয়াশার সতর্কতা, ঘণ্টা-ভিত্তিক টাইমলাইন ও ট্রেন ধরার ডেডলাইনসহ।

- তারিখ: বৃহস্পতিবার, ২৪ ডিসেম্বর ২০২৬
- বাজেট: জনপ্রতি ৯০০ টাকা (খাবার নিজের খরচে)
- শুধু HTML, CSS, JS
- বাংলা / English

Live: https://cumilla-journey-3d.vercel.app/ · https://mdabdullahbiswas.github.io/cumilla-journey-3d/

ডিজাইন: মূল আপলোড করা ডিজাইন (স্ক্রল ট্রেন যাত্রা, গ্যালারি/লাইটবক্স, বোর্ডিং পাস, কাউন্টডাউন, আবহাওয়া, নামাজ প্যানেল, লাইট/ডার্ক, বাজেট, প্যাকিং) — রঙ থিম গভীর সবুজ + সোনালি + আকাশি পোস্টার রঙ।

## ছবি ও গতি (Photos & speed)

বেশিরভাগ জায়গায় ৪টা করে আসল ছবি (কুমিল্লা বিশ্ববিদ্যালয়ে ১টা) (Wikimedia Commons, CC BY-SA / CC0), `assets/` ফোল্ডারে অপটিমাইজ করা WebP (সর্বোচ্চ ১০০০px, প্রতিটা প্রায় ২০–২১০ KB), lazy loading। CSS আলাদা `style.css` ফাইলে, index.html ছোট — প্রথম লোডে শুধু হিরো ছবি আসে, বাকি ছবি স্ক্রলে লোড হয়।

ফেরার ট্রেন: মহানগর গোধূলি (৭০৩) কুমিল্লা বিকেল ৫:২৯ → ঢাকা রাত ৮:৪৫ (বাংলাদেশ রেলওয়ের সময়সূচি অনুযায়ী একাধিক সূত্রে যাচাই করা)।

### Photo credits
- `war-cemetery-1.webp` — [Mainamati War Cemetery in 2022.27.jpg](https://commons.wikimedia.org/wiki/File:Mainamati_War_Cemetery_in_2022.27.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `war-cemetery-2.webp` — [Mainamati War Cemetery in 2022.15.jpg](https://commons.wikimedia.org/wiki/File:Mainamati_War_Cemetery_in_2022.15.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `war-cemetery-3.webp` — [Mainamati War Cemetery in 2022.03.jpg](https://commons.wikimedia.org/wiki/File:Mainamati_War_Cemetery_in_2022.03.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `war-cemetery-4.webp` — [Mainamati War Cemetery in 2022.20.jpg](https://commons.wikimedia.org/wiki/File:Mainamati_War_Cemetery_in_2022.20.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `rani-palace-1.webp` — [Palace Of Queen Mainamati in 2022.06.jpg](https://commons.wikimedia.org/wiki/File:Palace_Of_Queen_Mainamati_in_2022.06.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `rani-palace-2.webp` — [Palace Of Queen Mainamati in 2022.21.jpg](https://commons.wikimedia.org/wiki/File:Palace_Of_Queen_Mainamati_in_2022.21.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `rani-palace-3.webp` — [Palace Of Queen Mainamati in 2022.19.jpg](https://commons.wikimedia.org/wiki/File:Palace_Of_Queen_Mainamati_in_2022.19.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `rani-palace-4.webp` — [Palace Of Queen Mainamati in 2022.11.jpg](https://commons.wikimedia.org/wiki/File:Palace_Of_Queen_Mainamati_in_2022.11.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `cumilla-university-1.webp` — [Comilla University campus.jpg](https://commons.wikimedia.org/wiki/File:Comilla_University_campus.jpg) · কামরুল ইসলাম শাহীন · Wikimedia Commons
- `shalban-1.webp` — [Shalbon-vihara-05-by-Sakib-Ahmed-Nasim.jpg](https://commons.wikimedia.org/wiki/File:Shalbon-vihara-05-by-Sakib-Ahmed-Nasim.jpg) · Sakib Ahmed Nasim · CC BY-SA 3.0
- `shalban-2.webp` — [View of Shalban Vihara, Mainamati, Comilla 02.jpg](https://commons.wikimedia.org/wiki/File:View_of_Shalban_Vihara,_Mainamati,_Comilla_02.jpg) · Afifa Afrin · CC BY-SA 3.0
- `shalban-3.webp` — [Shalban Vihara (Mainamati,Cumilla) in 2022.09.jpg](https://commons.wikimedia.org/wiki/File:Shalban_Vihara_(Mainamati,Cumilla)_in_2022.09.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `shalban-4.webp` — [Shalban Vihara (Mainamati,Cumilla) in 2022.03.jpg](https://commons.wikimedia.org/wiki/File:Shalban_Vihara_(Mainamati,Cumilla)_in_2022.03.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `museum-1.webp` — [Maynamaiti museum.jpg](https://commons.wikimedia.org/wiki/File:Maynamaiti_museum.jpg) · Bhfaisal427 · CC BY-SA 4.0
- `museum-2.webp` — [Mainamati Museum in 2022.02.jpg](https://commons.wikimedia.org/wiki/File:Mainamati_Museum_in_2022.02.jpg) · CAPTAIN RAJU · CC BY-SA 4.0
- `museum-3.webp` — [October 2025 visit at Mainamati Museum 03.jpg](https://commons.wikimedia.org/wiki/File:October_2025_visit_at_Mainamati_Museum_03.jpg) · Owais Al Qarni · CC BY-SA 4.0
- `museum-4.webp` — [October 2025 visit at Mainamati Museum 02.jpg](https://commons.wikimedia.org/wiki/File:October_2025_visit_at_Mainamati_Museum_02.jpg) · Owais Al Qarni · CC BY-SA 4.0
- `nab-shalban-1.webp` — [নব শালবন বিহার.jpg](https://commons.wikimedia.org/wiki/File:%E0%A6%A8%E0%A6%AC_%E0%A6%B6%E0%A6%BE%E0%A6%B2%E0%A6%AC%E0%A6%A8_%E0%A6%AC%E0%A6%BF%E0%A6%B9%E0%A6%BE%E0%A6%B0.jpg) · Saifulislam007 · CC BY-SA 4.0
- `nab-shalban-2.webp` — [নব শালবন বিহার সামনের দিক.jpg](https://commons.wikimedia.org/wiki/File:%E0%A6%A8%E0%A6%AC_%E0%A6%B6%E0%A6%BE%E0%A6%B2%E0%A6%AC%E0%A6%A8_%E0%A6%AC%E0%A6%BF%E0%A6%B9%E0%A6%BE%E0%A6%B0_%E0%A6%B8%E0%A6%BE%E0%A6%AE%E0%A6%A8%E0%A7%87%E0%A6%B0_%E0%A6%A6%E0%A6%BF%E0%A6%95.jpg) · Saifulislam007 · CC BY-SA 4.0
- `nab-shalban-3.webp` — [নব শালবন বিহারের বৌদ্ধ মন্দির.jpg](https://commons.wikimedia.org/wiki/File:%E0%A6%A8%E0%A6%AC_%E0%A6%B6%E0%A6%BE%E0%A6%B2%E0%A6%AC%E0%A6%A8_%E0%A6%AC%E0%A6%BF%E0%A6%B9%E0%A6%BE%E0%A6%B0%E0%A7%87%E0%A6%B0_%E0%A6%AC%E0%A7%8C%E0%A6%A6%E0%A7%8D%E0%A6%A7_%E0%A6%AE%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%BF%E0%A6%B0.jpg) · Shuvo Kumar Chowdhury · CC BY-SA 4.0
- `nab-shalban-4.webp` — [গোধূলি বেলায় নব শালবন বিহার.jpg](https://commons.wikimedia.org/wiki/File:%E0%A6%97%E0%A7%8B%E0%A6%A7%E0%A7%82%E0%A6%B2%E0%A6%BF_%E0%A6%AC%E0%A7%87%E0%A6%B2%E0%A6%BE%E0%A6%AF%E0%A6%BC_%E0%A6%A8%E0%A6%AC_%E0%A6%B6%E0%A6%BE%E0%A6%B2%E0%A6%AC%E0%A6%A8_%E0%A6%AC%E0%A6%BF%E0%A6%B9%E0%A6%BE%E0%A6%B0.jpg) · Shariful Islam Masum · CC BY-SA 4.0
- `rupban-1.webp` — [Rupban Mura, Comilla 11 September 2016 04.jpg](https://commons.wikimedia.org/wiki/File:Rupban_Mura,_Comilla_11_September_2016_04.jpg) · Afifa Afrin · CC BY-SA 4.0
- `rupban-2.webp` — [Rupban Mura, Comilla.jpg](https://commons.wikimedia.org/wiki/File:Rupban_Mura,_Comilla.jpg) · Masum-al-hasan · CC BY-SA 3.0
- `rupban-3.webp` — [Rupban Mura, Comilla (1).jpg](https://commons.wikimedia.org/wiki/File:Rupban_Mura,_Comilla_(1).jpg) · Masum-al-hasan · CC BY-SA 3.0
- `rupban-4.webp` — [Back side of Rupban Mura, Comilla.jpg](https://commons.wikimedia.org/wiki/File:Back_side_of_Rupban_Mura,_Comilla.jpg) · Masum-al-hasan · CC BY-SA 3.0
- `itakhola-1.webp` — [Corridor of Itakhola Mura.jpg](https://commons.wikimedia.org/wiki/File:Corridor_of_Itakhola_Mura.jpg) · Masum-al-hasan · CC BY-SA 3.0
- `itakhola-2.webp` — [October 2025 visit at Itakhola Mura by Owais Al Qarni 20.jpg](https://commons.wikimedia.org/wiki/File:October_2025_visit_at_Itakhola_Mura_by_Owais_Al_Qarni_20.jpg) · Owais Al Qarni · CC BY-SA 4.0
- `itakhola-3.webp` — [October 2025 visit at Itakhola Mura by Owais Al Qarni 23.jpg](https://commons.wikimedia.org/wiki/File:October_2025_visit_at_Itakhola_Mura_by_Owais_Al_Qarni_23.jpg) · Owais Al Qarni · CC BY-SA 4.0
- `itakhola-4.webp` — [October 2025 visit at Itakhola Mura by Owais Al Qarni 10.jpg](https://commons.wikimedia.org/wiki/File:October_2025_visit_at_Itakhola_Mura_by_Owais_Al_Qarni_10.jpg) · Owais Al Qarni · CC BY-SA 4.0
- `dharmasagar-1.webp` — [Dharmasagar pond in July 2017.jpg](https://commons.wikimedia.org/wiki/File:Dharmasagar_pond_in_July_2017.jpg) · Shahidul Hasan Roman · CC BY-SA 4.0
- `dharmasagar-2.webp` — [Dharmasagar Pond in Noon.jpg](https://commons.wikimedia.org/wiki/File:Dharmasagar_Pond_in_Noon.jpg) · Ibrahim Husain Meraj · CC BY-SA 3.0
- `dharmasagar-3.webp` — [Dharmasagar Pond in June, 2014 at noon 01.JPG](https://commons.wikimedia.org/wiki/File:Dharmasagar_Pond_in_June,_2014_at_noon_01.JPG) · Ibrahim Husain Meraj · CC BY-SA 3.0
- `dharmasagar-4.webp` — [Standing Boat in Dharmasagar Pond 2.JPG](https://commons.wikimedia.org/wiki/File:Standing_Boat_in_Dharmasagar_Pond_2.JPG) · Ibrahim Husain Meraj · CC BY-SA 3.0
- `hero-station.webp` — [Cumilla railway station in 2024.01.jpg](https://commons.wikimedia.org/wiki/File:Cumilla_railway_station_in_2024.01.jpg) · CAPTAIN RAJU · CC0
