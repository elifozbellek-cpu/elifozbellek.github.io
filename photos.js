/* ======================================================================
   FOTOĞRAFLAR  (iki sayfa da buradan okur: index.html ve brain.html)

   Nasıl eklenir:
   1) Fotoğrafı "photos" klasörüne koy (ör. photos/frc-houston.jpg).
   2) Aşağıda ilgili satıra yolunu ve kısa açıklamasını yaz:
        photos: [['photos/frc-houston.jpg', 'Houston, 2024'], ['photos/frc-2.jpg', 'Robot day']],
   3) cover  : resmi sayfada proje sayfasının en üstündeki büyük arka plan fotoğrafı
      notes  : eğlenceli sayfada fotoğrafların yanına "not kağıdı" olarak asılan kısa yazılar
   Boş bıraktığın yerler sitede görünmez.

   SHOW_EMPTY_SLOTS: true iken boş fotoğraf yerleri soluk çerçeve olarak görünür
   (nereye ne geleceğini görmek için). Siteyi yayınlamadan önce false yap.
   ====================================================================== */
window.SHOW_EMPTY_SLOTS = true;

window.PHOTOS = {
  // Resmi sayfanın en üstü (isminin yazdığı mavi alan) için arka plan fotoğrafı
  hero: '',

  // ---- Projeler ----
  'antarctic-glider':   {cover: '', photos: [], notes: []},
  'modular-ugv':        {cover: '', photos: [], notes: []},
  'agricultural-frost': {cover: '', photos: [], notes: []},
  'polar-research':     {cover: '', photos: [], notes: []},

  // ---- Takımlar ve kulüpler ----
  'tubitech':           {cover: '', photos: [], notes: []},
  'sagan':              {cover: '', photos: [], notes: []},
  'debate':             {cover: '', photos: [], notes: []},
  'tobetac':            {cover: '', photos: [], notes: []},

  // ---- Sosyal sorumluluk ----
  'beyond-water':       {cover: '', photos: [], notes: []},
  'teaching':           {cover: '', photos: [], notes: []},
  'womensteam':         {cover: '', photos: [], notes: []},

  // ---- Diğer (sadece eğlenceli sayfada) ----
  'tubitak':            {cover: '', photos: [], notes: []},
  'awards':             {cover: '', photos: [], notes: []}
};
