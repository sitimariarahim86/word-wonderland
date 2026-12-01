// ===== Word data: [picture key, English, Malay, Arabic (with full diacritics)] =====
const THEMES=[
{id:'body',icon:'hand',col:'#ff8fc7',en:'Body Parts',ms:'Anggota Badan',ar:'أَعْضَاءُ الجِسْم',words:[
['head','head','kepala','رَأْسٌ'],['eye','eye','mata','عَيْنٌ'],['ear','ear','telinga','أُذُنٌ'],['nose','nose','hidung','أَنْفٌ'],['mouth','mouth','mulut','فَمٌ'],['hand','hand','tangan','يَدٌ'],['foot','foot','tapak kaki','قَدَمٌ'],['teeth','teeth','gigi','أَسْنَانٌ'],['hair','hair','rambut','شَعْرٌ']]},
{id:'family',icon:'family',col:'#b79af0',en:'Family',ms:'Keluarga',ar:'الأُسْرَة',words:[
['mother','mother','ibu','أُمٌّ'],['father','father','ayah','أَبٌ'],['brother','brother','abang','أَخٌ'],['sister','sister','kakak','أُخْتٌ'],['baby','baby','bayi','طِفْلٌ'],['grandmother','grandmother','nenek','جَدَّةٌ'],['grandfather','grandfather','datuk','جَدٌّ'],['family','family','keluarga','عَائِلَةٌ']]},
{id:'vehicles',icon:'car',col:'#ff8fc7',en:'Vehicles',ms:'Kenderaan',ar:'المَرْكَبَات',words:[
['car','car','kereta','سَيَّارَةٌ'],['bus','bus','bas','حَافِلَةٌ'],['train','train','kereta api','قِطَارٌ'],['plane','plane','kapal terbang','طَائِرَةٌ'],['boat','boat','bot','قَارِبٌ'],['bike','bike','basikal','دَرَّاجَةٌ'],['ship','ship','kapal','سَفِينَةٌ'],['truck','truck','lori','شَاحِنَةٌ']]},
{id:'school',icon:'book',col:'#b79af0',en:'School',ms:'Sekolah',ar:'المَدْرَسَة',words:[
['book','book','buku','كِتَابٌ'],['pencil','pencil','pensel','قَلَمُ رَصَاصٍ'],['bag','bag','beg','حَقِيبَةٌ'],['table','table','meja','طَاوِلَةٌ'],['ruler','ruler','pembaris','مِسْطَرَةٌ'],['class','class','kelas','فَصْلٌ'],['board','board','papan tulis','سَبُّورَةٌ'],['school','school','sekolah','مَدْرَسَةٌ']]},
{id:'home',icon:'house',col:'#ff8fc7',en:'Home',ms:'Rumah',ar:'البَيْت',words:[
['house','house','rumah','بَيْتٌ'],['door','door','pintu','بَابٌ'],['window','window','tingkap','نَافِذَةٌ'],['bed','bed','katil','سَرِيرٌ'],['chair','chair','kerusi','كُرْسِيٌّ'],['sofa','sofa','sofa','أَرِيكَةٌ'],['lamp','lamp','lampu','مِصْبَاحٌ'],['clock','clock','jam','سَاعَةٌ'],['room','room','bilik','غُرْفَةٌ'],['mirror','mirror','cermin','مِرْآةٌ']]},
{id:'places',icon:'mosque',col:'#b79af0',en:'Places',ms:'Tempat',ar:'الأَمَاكِن',words:[
['park','park','taman','حَدِيقَةٌ'],['mosque','mosque','masjid','مَسْجِدٌ'],['shop','shop','kedai','مَتْجَرٌ'],['beach','beach','pantai','شَاطِئٌ'],['market','market','pasar','سُوقٌ'],['clinic','clinic','klinik','عِيَادَةٌ'],['farm','farm','ladang','مَزْرَعَةٌ'],['city','city','bandar','مَدِينَةٌ']]},
{id:'people',icon:'doctor',col:'#ff8fc7',en:'People',ms:'Orang',ar:'الأَشْخَاص',words:[
['doctor','doctor','doktor','طَبِيبٌ'],['teacher','teacher','guru','مُعَلِّمٌ'],['nurse','nurse','jururawat','مُمَرِّضَةٌ'],['police','police','polis','شُرْطِيٌّ'],['farmer','farmer','petani','مُزَارِعٌ'],['baker','baker','tukang roti','خَبَّازٌ'],['cook','cook','tukang masak','طَبَّاخٌ'],['tailor','tailor','tukang jahit','خَيَّاطٌ']]},
{id:'fruits',icon:'apple',col:'#b79af0',en:'Fruits',ms:'Buah-buahan',ar:'الفَوَاكِه',words:[
['apple','apple','epal','تُفَّاحَةٌ'],['banana','banana','pisang','مَوْزَةٌ'],['orange','orange','oren','بُرْتُقَالَةٌ'],['grape','grape','anggur','عِنَبٌ'],['mango','mango','mangga','مَانْجُو'],['melon','watermelon','tembikai','بِطِّيخٌ'],['lemon','lemon','limau','لَيْمُونٌ'],['dates','dates','kurma','تَمْرٌ'],['guava','guava','jambu','جُوَافَةٌ'],['cherry','cherry','ceri','كَرَزٌ']]},
{id:'food',icon:'cake',col:'#ff8fc7',en:'Food',ms:'Makanan',ar:'الطَّعَام',words:[
['rice','rice','nasi','أُرْزٌ'],['bread','bread','roti','خُبْزٌ'],['egg','egg','telur','بَيْضَةٌ'],['milk','milk','susu','حَلِيبٌ'],['fish','fish','ikan','سَمَكٌ'],['meat','meat','daging','لَحْمٌ'],['juice','juice','jus','عَصِيرٌ'],['cake','cake','kek','كَعْكَةٌ'],['soup','soup','sup','شُورْبَةٌ'],['cheese','cheese','keju','جُبْنٌ']]},
{id:'animals',icon:'cat',col:'#b79af0',en:'Animals',ms:'Haiwan',ar:'الحَيَوَانَات',words:[
['cat','cat','kucing','قِطَّةٌ'],['dog','dog','anjing','كَلْبٌ'],['bird','bird','burung','طَائِرٌ'],['rabbit','rabbit','arnab','أَرْنَبٌ'],['mouse','mouse','tikus','فَأْرٌ'],['turtle','turtle','kura-kura','سُلَحْفَاةٌ'],['frog','frog','katak','ضِفْدَعٌ'],['duck','duck','itik','بَطَّةٌ']]},
{id:'wild',icon:'lion',col:'#ff8fc7',en:'Wild Animals',ms:'Haiwan Liar',ar:'الحَيَوَانَاتُ البَرِّيَّة',words:[
['lion','lion','singa','أَسَدٌ'],['tiger','tiger','harimau','نَمِرٌ'],['bear','bear','beruang','دُبٌّ'],['monkey','monkey','monyet','قِرْدٌ'],['zebra','zebra','zebra','حِمَارٌ وَحْشِيٌّ'],['snake','snake','ular','ثُعْبَانٌ'],['wolf','wolf','serigala','ذِئْبٌ'],['fox','fox','musang','ثَعْلَبٌ'],['deer','deer','rusa','غَزَالٌ'],['camel','camel','unta','جَمَلٌ']]},
{id:'farm',icon:'cow',col:'#b79af0',en:'Farm Animals',ms:'Haiwan Ternakan',ar:'حَيَوَانَاتُ المَزْرَعَة',words:[
['cow','cow','lembu','بَقَرَةٌ'],['goat','goat','kambing','مَاعِزٌ'],['sheep','sheep','biri-biri','خَرُوفٌ'],['horse','horse','kuda','حِصَانٌ'],['hen','hen','ayam betina','دَجَاجَةٌ'],['chick','chick','anak ayam','كُتْكُوتٌ'],['donkey','donkey','keledai','حِمَارٌ'],['turkey','turkey','ayam belanda','دِيكٌ رُومِيٌّ']]},
{id:'insects',icon:'bee',col:'#ff8fc7',en:'Insects',ms:'Serangga',ar:'الحَشَرَات',words:[
['ant','ant','semut','نَمْلَةٌ'],['bee','bee','lebah','نَحْلَةٌ'],['fly','fly','lalat','ذُبَابَةٌ'],['spider','spider','labah-labah','عَنْكَبُوتٌ'],['beetle','beetle','kumbang','خُنْفُسَاءُ'],['worm','worm','cacing','دُودَةٌ'],['snail','snail','siput','حَلَزُونٌ']]},
{id:'nature',icon:'flower',col:'#b79af0',en:'Nature',ms:'Alam Semula Jadi',ar:'الطَّبِيعَة',words:[
['tree','tree','pokok','شَجَرَةٌ'],['flower','flower','bunga','زَهْرَةٌ'],['sun','sun','matahari','شَمْسٌ'],['moon','moon','bulan','قَمَرٌ'],['star','star','bintang','نَجْمَةٌ'],['cloud','cloud','awan','سَحَابَةٌ'],['rain','rain','hujan','مَطَرٌ'],['river','river','sungai','نَهْرٌ'],['sea','sea','laut','بَحْرٌ'],['sky','sky','langit','سَمَاءٌ'],['grass','grass','rumput','عُشْبٌ'],['snow','snow','salji','ثَلْجٌ']]}
];
const UI={
en:{dir:'ltr',pick:'Choose a language',theme:'Pick a topic',level:'Pick a level',mix:'Surprise Mix',easy:'Easy',mid:'Intermediate',adv:'Advanced',
 easyD:'Match the picture',midD:'Fill the missing letters',advD:'Spell the word',
 q:'Question',of:'of',qEasy:'What is this?',qMid:'Tap the missing letters',qAdvT:'Type the word',qAdvA:'Tap the letters in order',
 check:'Check',hint:'Hint',undo:'Undo',back:'Back',again:'Play again',home:'Home',try:'Try again!',
 cheers:['Great!','Wow!','Super!','Yay!','Well done!'],end:['Keep trying!','Good job!','Amazing!'],best:'Best',ph:'type here',reveal:'It is'},
ms:{dir:'ltr',pick:'Pilih bahasa',theme:'Pilih topik',level:'Pilih tahap',mix:'Campuran',easy:'Mudah',mid:'Sederhana',adv:'Mahir',
 easyD:'Padankan gambar',midD:'Isi huruf yang hilang',advD:'Eja perkataan',
 q:'Soalan',of:'daripada',qEasy:'Apakah ini?',qMid:'Tekan huruf yang hilang',qAdvT:'Taip perkataan',qAdvA:'Tekan huruf mengikut turutan',
 check:'Semak',hint:'Petunjuk',undo:'Undur',back:'Kembali',again:'Main lagi',home:'Utama',try:'Cuba lagi!',
 cheers:['Bagus!','Hebat!','Pandai!','Yeay!','Syabas!'],end:['Cuba lagi!','Bagus!','Hebat sekali!'],best:'Terbaik',ph:'taip di sini',reveal:'Jawapannya'},
ar:{dir:'rtl',pick:'اِخْتَرِ اللُّغَة',theme:'اِخْتَرِ المَوْضُوع',level:'اِخْتَرِ المُسْتَوَى',mix:'مَزِيج',easy:'سَهْل',mid:'مُتَوَسِّط',adv:'مُتَقَدِّم',
 easyD:'طَابِقِ الصُّورَة',midD:'أَكْمِلِ الحُرُوفَ النَّاقِصَة',advD:'رَتِّبِ الحُرُوف',
 q:'السُّؤَال',of:'مِنْ',qEasy:'مَا هَذَا؟',qMid:'اُضْغَطْ عَلَى الحَرْفِ النَّاقِص',qAdvT:'',qAdvA:'اُضْغَطِ الحُرُوفَ بِالتَّرْتِيب',
 check:'تَحَقَّق',hint:'تَلْمِيح',undo:'تَرَاجَع',back:'رُجُوع',again:'اِلْعَبْ مَرَّةً أُخْرَى',home:'الرَّئِيسِيَّة',try:'حَاوِلْ مَرَّةً أُخْرَى!',
 cheers:['مُمْتَاز!','رَائِع!','جَمِيل!','أَحْسَنْتُمْ!'],end:['حَاوِلْ مَرَّةً أُخْرَى!','أَحْسَنْت!','رَائِع جِدًّا!'],best:'الأَفْضَل',ph:'',reveal:'الإِجَابَة'}
};
