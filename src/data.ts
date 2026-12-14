import hero from './photos/hero.webp';
import hummus from './photos/hummus.webp';
import babaGhanoush from './photos/baba-ghanoush.webp';
import warakEnab from './photos/warak-enab.webp';
import kebab from './photos/kebab.webp';
import shishTawook from './photos/shish-tawook.webp';
import lambChops from './photos/lamb-chops.webp';
import koshari from './photos/koshari.webp';
import molokhia from './photos/molokhia.webp';
import fatta from './photos/fatta.webp';
import grilledTilapia from './photos/grilled-tilapia.webp';
import omAli from './photos/om-ali.webp';
import mangoKonafa from './photos/mango-konafa.webp';
import hibiscus from './photos/hibiscus.webp';
import mintLemonade from './photos/mint-lemonade.webp';
import turkishCoffee from './photos/turkish-coffee.webp';

export const RESTAURANT = {
    name: 'سُفرة',
    latin: 'SUFRA',
    tagline: 'مطبخ مصري معاصر',
    area: 'المعادي، القاهرة',
    hours: 'يوميًا · 12:00 ظهرًا – 12:00 منتصف الليل',
    openNote: 'مفتوح الآن',
    hero,
    heroAlt: 'سُفرة طعام على طاولة خشبية بإضاءة دافئة',
};

export type Badge = 'top' | 'veg' | 'spicy';

export type Dish = {
    id: string;
    name: string;
    category: string;
    price: number;
    short: string;
    long: string;
    ingredients: string[];
    serves: string;
    pairing: string;
    badges: Badge[];
    image: string;
    imageAlt: string;
};

export const BADGES: Record<Badge, string> = {
    top: 'الأكثر طلبًا',
    veg: 'نباتي',
    spicy: 'حار',
};

export type Category = { id: string; name: string };

export const CATEGORIES: Category[] = [
    { id: 'starters', name: 'المقبلات' },
    { id: 'grills', name: 'المشويات' },
    { id: 'mains', name: 'الأطباق الرئيسية' },
    { id: 'desserts', name: 'الحلويات' },
    { id: 'drinks', name: 'المشروبات' },
];

export const DISHES: Dish[] = [
    {
        id: 'hummus',
        name: 'حمص بالصنوبر المحمص',
        category: 'starters',
        price: 65,
        short: 'حمص كريمي بالطحينة البلدية، صنوبر محمص بالسمنة وزيت زيتون بكر.',
        long: 'حمص يتعمل كل صباح: حبوب منقوعة بالليل، طحينة بلدية، وليمون طازج. بنسويه على نار هادية لحد ما يبقى ناعم، وبيتقدم بصنوبر محمص بالسمنة ورشة زيت زيتون بكر على الوش.',
        ingredients: ['حمص', 'طحينة بلدية', 'ليمون', 'صنوبر', 'زيت زيتون', 'كمون'],
        serves: 'يكفي شخصين',
        pairing: 'عيش بلدي سخن',
        badges: ['veg'],
        image: hummus,
        imageAlt: 'طبق حمص بالصنوبر وزيت الزيتون',
    },
    {
        id: 'baba-ghanoush',
        name: 'بابا غنوج بالرمان',
        category: 'starters',
        price: 70,
        short: 'باذنجان مشوي على الفحم، طحينة وليمون، رمان طازج ونعناع.',
        long: 'باذنجان بيتشوى على الفحم لحد ما ياخد طعم دخانه، وبعدين يتخلط مع طحينة وليمون. على الوش حبات رمان طازجة وورق نعناع، عشان الطبق يبقى خفيف وفيه قرمشة.',
        ingredients: ['باذنجان مشوي', 'طحينة', 'ليمون', 'رمان', 'نعناع'],
        serves: 'يكفي شخصين',
        pairing: 'ليمون بالنعناع',
        badges: ['veg'],
        image: babaGhanoush,
        imageAlt: 'بابا غنوج في طبق حجري مع حبات رمان',
    },
    {
        id: 'warak-enab',
        name: 'ورق عنب بالسمن البلدي',
        category: 'starters',
        price: 85,
        short: 'ورق عنب ملفوف باليد، أرز وبهارات، يتطهى ببطء مع السمنة والليمون.',
        long: 'ورق عنب طازج بيتلف باليد كل يوم، محشي أرز بالبهارات والبقدونس، ومتطبخ ببطء في صينية نحاس مع السمنة البلدي والليمون. بيتقدم سخن، ومعاه ليمون على الجانب.',
        ingredients: ['ورق عنب', 'أرز', 'بقدونس', 'سمنة بلدي', 'ليمون', 'بهارات'],
        serves: '٦ قطع',
        pairing: 'شاي بالنعناع',
        badges: [],
        image: warakEnab,
        imageAlt: 'ورق عنب ملفوف في صينية نحاس',
    },
    {
        id: 'kebab',
        name: 'كباب الحلة على الفحم',
        category: 'grills',
        price: 220,
        short: 'لحمة بلدي مفرومة بالبقدونس والبصل، تشوى على الفحم مع طماطم مشوية.',
        long: 'لحمة ضاني بلدي بتتفرم في المطبخ، مع بقدونس وبصل وبهارات سُفرة. بتتشكل يدوي وبتتشوى على الفحم لحد ما تبقى طرية من جوه ومحمّرة من بره. بتتقدم مع طماطم مشوية وبصل وليمون.',
        ingredients: ['لحمة ضاني بلدي', 'بقدونس', 'بصل', 'بهارات', 'طماطم مشوية'],
        serves: '٣ أسياخ',
        pairing: 'طحينة وسلطة بلدي',
        badges: ['top'],
        image: kebab,
        imageAlt: 'أسياخ كباب مشوية على الفحم مع طماطم',
    },
    {
        id: 'shish-tawook',
        name: 'شيش طاووق بالليمون والزعتر',
        category: 'grills',
        price: 190,
        short: 'صدور دجاج متبلة بالليمون والزعتر، مع صوص ثوم بالبيضاء.',
        long: 'صدور دجاج بتتنقع ليلة كاملة في ليمون وزعتر وزيت زيتون، وبتتشوى على الفحم لحد ما تبقى طريّة من جوه ومقرمشة من بره. بتتقدم مع صوص ثوم بالبيضاء وخبز سخن.',
        ingredients: ['دجاج', 'ليمون', 'زعتر', 'زيت زيتون', 'ثوم'],
        serves: '٣ أسياخ',
        pairing: 'ليمون بالنعناع',
        badges: [],
        image: shishTawook,
        imageAlt: 'أسياخ شيش طاووق مع ليمون وزعتر',
    },
    {
        id: 'lamb-chops',
        name: 'ريش ضاني بالتوابل السبعة',
        category: 'grills',
        price: 280,
        short: 'ريش ضاني صغيرة بتوابل بيتية، طرية من جوه ومقرمشة من بره.',
        long: 'ريش ضاني بتتبل في خلطة التوابل السبعة الخاصة بينا، وبتتشوى على الفحم على حرارة عالية عشان تحافظ على العصارة. بتتقدم مع بصل أخضر مشوي ورشة ملح خشن.',
        ingredients: ['ريش ضاني', 'خلطة التوابل السبعة', 'بصل أخضر', 'ملح خشن'],
        serves: '٤ قطع',
        pairing: 'كركديه بالليمون',
        badges: [],
        image: lambChops,
        imageAlt: 'ريش ضاني مشوية على طبق داكن',
    },
    {
        id: 'koshari',
        name: 'كشري سُفرة',
        category: 'mains',
        price: 95,
        short: 'أرز وعدس ومكرونة بصلصة طماطم حارة، مقرمشات بصل ودقة بالخل.',
        long: 'طبقات أرز وعدس بجبة ومكرونة صغيرة، فوقيها صلصة طماطم بالكمون والشطة، ومقرمشات بصل كتير. بيتقدم مع دقة الخل والثوم على الجانب، عشان تظبط الطعم زي ما بتحب.',
        ingredients: ['أرز', 'عدس', 'مكرونة', 'صلصة طماطم', 'بصل مقرمش', 'كمون'],
        serves: 'طبق كبير',
        pairing: 'سلطة بلدي',
        badges: ['veg', 'top'],
        image: koshari,
        imageAlt: 'طبق كشري بصلصة الطماطم والبصل المقرمش',
    },
    {
        id: 'molokhia',
        name: 'ملوخية بالدجاج البلدي',
        category: 'mains',
        price: 160,
        short: 'ملوخية خضراء بالثوم والكزبرة، مع نص فرخة بلدي وأرز مصري.',
        long: 'ملوخية بتتقطع طازجة وبتتطبخ بالثوم والكزبرة في سمنة بلدي، عشان تطلع غليظة وريحتها حلوة. بتتقدم مع نص فرخة بلدي مشوية وأرز مصري بالشعيرية.',
        ingredients: ['ملوخية', 'دجاج بلدي', 'ثوم', 'كزبرة', 'أرز'],
        serves: 'يكفي شخص',
        pairing: 'أرز بالشعيرية',
        badges: [],
        image: molokhia,
        imageAlt: 'طبق ملوخية بالدجاج مع أرز',
    },
    {
        id: 'fatta',
        name: 'فتة باللحمة المفرومة',
        category: 'mains',
        price: 175,
        short: 'عيش بلدي محمص وأرز، لحمة مفرومة، صوص زبادي بالثوم وصنوبر.',
        long: 'طبق الفتة بطبقاته: عيش بلدي محمص بالسمنة، أرز أبيض، ولحمة مفرومة متسوية بالبصل والبهارات. فوقهم صوص زبادي بالثوم وصنوبر محمص. طبق يلمّ العيلة على طاولة واحدة.',
        ingredients: ['عيش بلدي', 'أرز', 'لحمة مفرومة', 'زبادي', 'ثوم', 'صنوبر'],
        serves: 'يكفي شخصين',
        pairing: 'سلطة بلدي',
        badges: [],
        image: fatta,
        imageAlt: 'طبق فتة باللحمة المفرومة والزبادي',
    },
    {
        id: 'grilled-tilapia',
        name: 'سمك بلطي مشوي بالردة',
        category: 'mains',
        price: 210,
        short: 'بلطي طازج بالردة والبهارات، مشوي على الفحم مع ليمون وطحينة.',
        long: 'بلطي طازج بيتنضف في المطبخ وبيتبل بالردة والكمون والليمون، وبيتشوى على الفحم لحد ما جلده يبقى مقرمش. بيتقدم مع ليمون وسلطة طحينة وأرز صيادية.',
        ingredients: ['سمك بلطي', 'ردة', 'كمون', 'ليمون', 'طحينة'],
        serves: 'سمكة كاملة',
        pairing: 'سلطة طحينة',
        badges: [],
        image: grilledTilapia,
        imageAlt: 'سمكة بلطي مشوية كاملة مع ليمون',
    },
    {
        id: 'om-ali',
        name: 'أم علي بالمكسرات',
        category: 'desserts',
        price: 85,
        short: 'عجينة مورقة باللبن والمكسرات، تخبز في طاجن فخار لحد ما تتحمر.',
        long: 'أم علي بتتعمل في طاجن فخار: عجينة مورقة محمصة، لبن بالقشطة، ومكسرات (بندق، لوز، فستق) وزبيب. بتدخل الفرن لحد ما الوش يبقى ذهبي، وبتتقدم سخنة.',
        ingredients: ['عجينة مورقة', 'لبن', 'قشطة', 'بندق', 'لوز', 'زبيب'],
        serves: 'طاجن فردي',
        pairing: 'قهوة تركي',
        badges: ['top'],
        image: omAli,
        imageAlt: 'طاجن أم علي بالمكسرات',
    },
    {
        id: 'mango-konafa',
        name: 'كنافة بالمانجو',
        category: 'desserts',
        price: 90,
        short: 'كنافة مقرمشة بالكريمة وقطع مانجو طازجة، بستاشيو مجروش.',
        long: 'كنافة بتتحمص بالسمنة لحد ما تبقى مقرمشة، وبتتحشي كريمة خفيفة وقطع مانجو طازجة. بتتقدم في طبق صغير مع بستاشيو مجروش ورشة عسل.',
        ingredients: ['كنافة', 'كريمة', 'مانجو', 'فستق', 'عسل'],
        serves: 'قطعة',
        pairing: 'شاي بالنعناع',
        badges: [],
        image: mangoKonafa,
        imageAlt: 'قطعة كنافة بالمانجو والكريمة',
    },
    {
        id: 'hibiscus',
        name: 'كركديه بالليمون',
        category: 'drinks',
        price: 45,
        short: 'كركديه بارد منقوع بالليمون والنعناع.',
        long: 'كركديه بيتنقع بالليل في ماء بارد، عشان يطلع لونه غامق وطعمه ناعم من غير مرارة. بيتقدم مع ليمون طازج ونعناع وثلج.',
        ingredients: ['كركديه', 'ليمون', 'نعناع', 'ثلج'],
        serves: 'كوب كبير',
        pairing: 'ريش ضاني',
        badges: ['veg'],
        image: hibiscus,
        imageAlt: 'كوب كركديه بارد بالليمون والنعناع',
    },
    {
        id: 'mint-lemonade',
        name: 'ليمون بالنعناع',
        category: 'drinks',
        price: 45,
        short: 'ليمون طازج مخفوق مع نعناع وثلج مجروش.',
        long: 'ليمون طازج بيتعصر في الطلب، بيتخفق مع نعناع وثلج مجروش لحد ما يبقى ناعم ومثلج. المشروب اللي بينضف البال بين الأطباق.',
        ingredients: ['ليمون', 'نعناع', 'سكر', 'ثلج'],
        serves: 'كوب كبير',
        pairing: 'شيش طاووق',
        badges: ['veg'],
        image: mintLemonade,
        imageAlt: 'كوب ليمون بالنعناع والثلج',
    },
    {
        id: 'turkish-coffee',
        name: 'قهوة تركي',
        category: 'drinks',
        price: 40,
        short: 'بن محمص على النار، بالهيل، يقدم في فنجان نحاس.',
        long: 'بن بيتحمص على النار وبيطحن ناعم، وبيتطبخ في كنكة نحاس مع هيل. بيتقدم في فنجان نحاس مع كوب ماء، زي الأصول.',
        ingredients: ['بن', 'هيل', 'سكر'],
        serves: 'فنجان',
        pairing: 'أم علي',
        badges: [],
        image: turkishCoffee,
        imageAlt: 'فنجان قهوة تركي نحاسي مع هيل',
    },
];
