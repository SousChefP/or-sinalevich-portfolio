// ==========================================
// ההירו: ארבעת האובייקטים התלת-ממדיים
// כל אובייקט מתחיל במקום ובזווית שלו מהפיגמה, ומשם:
// - מרחף ונודד בחלל כל הזמן, ולא יוצא מהמסך
// - נתקע באובייקטים האחרים ודוחף אותם, ולא עובר דרכם
// - נוטה וזז קצת לכיוון העכבר
// - אפשר לתפוס, לגרור ולזרוק אותו
// - נגיעה או לחיצה מסובבת אותו, ואחרי סיבוב הוא חוזר לזווית המנוחה
// ב-Classic View האובייקטים מסתדרים בשורה ומרחפים קלות במקום. אי אפשר להזיז אותם,
// אבל הם עדיין מגיבים: מתקרבים כשהעכבר עליהם, ומסתובבים בנגיעה או בגרירה.
// ב-About me במחשב האובייקטים מתרחקים ויוצאים מהמסך (About ריק), וחוזרים כשיוצאים ממנו.
// בטלפון הם נעים בתחתית כמו על מסוע: יוצאים מצד אחד של המסך וחוזרים מהצד השני.
// במעבר בין התצוגות כל אובייקט עף בתנועה רכה למקום החדש שלו.
// ==========================================

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { createTalkAboutIt } from './3d objects/talk-about-it-object/talk-about-it-object.js';
import { createReach } from './3d objects/reach-object/reach-object.js';
import { createSmallSpaces } from './3d objects/small-spaces-object/small-spaces-object.js';
import { createEukaTea } from './3d objects/euka-tea-object/euka-tea-object.js';

// --- המיקומים מהפיגמה ---
// box: המלבן של התמונה בפריים (x, y, רוחב, גובה בפיקסלים).
// האובייקט מוקטן או מוגדל כך שימלא את המלבן הזה, ואז מוגדל עוד לפי objectSize.
// ב-Classic View בטלפון הפריים ארוך (393×2028), וגוללים בו. לכן שם המיקום נמדד מלמעלה.
const FRAMES = {
  desktop: { width: 1440, height: 781, objectSize: 1.25, calmSize: 1.2 },  // objectSize: פי כמה גדול מהפיגמה
  mobile: { width: 393, height: 670, objectSize: 1.4, calmSize: 1 },    // calmSize: פי כמה גדול מהפיגמה ב-Classic View (בטלפון כבר כמעט ברוחב המסך)
};

// הסדר כאן הוא הסדר בשורה של Classic View (משמאל לימין / מלמעלה למטה)
const OBJECTS = [
  {
    name: 'REACH',
    page: 'projects/reach/',   // עמוד הפרויקט: לחיצה על האובייקט פותחת אותו
    // ב-Classic View: בהובר על האובייקט או על הכותרת, הסמן הופך לדימויים האלה, אחד אחרי השני.
    // device: איזה מכשיר בדימוי (קובע את הגודל, styles.css)
    cursorImages: [
      { src: 'images/cursor/reach.png', device: 'phone' },
      { src: 'images/cursor/reach-laptop.png', device: 'laptop' },
      { src: 'images/cursor/reach-watch.png', device: 'watch' },
    ],
    create: createReach,
    tilt: [0.25, -0.4, 0.12],    // נראה קצת מלמעלה ומימין, עולה ימינה
    label: 'Product Design, UX/UI, Branding',  // הטקסט שמופיע בהובר ובזמן שמחזיקים את האובייקט (כמו הכותרת ב-Classic View)
    desktop: [1027, 64, 358, 180],  // מתחילים קרוב לפינות, כדי לא להסתיר את הכותרת
    mobile: [210, 63, 151, 76],
    classicDesktop: [55, 416, 271, 136],
    classicMobile: [36, 464, 321, 161],
    aboutMobile: [330, 570, 111, 56],
    conveyorSlot: 3,        // המקום בתור על המסוע (About בטלפון)
  },
  {
    name: 'talk about it',
    page: 'projects/talk-about-it/',   // עמוד הפרויקט: לחיצה על האובייקט פותחת אותו
    cursorImages: [   // ב-Classic View: הדימויים שמחליפים את הסמן, אחד אחרי השני
      { src: 'images/cursor/talk-about-it.png', device: 'laptop' },
      { src: 'images/cursor/talk-about-it-phone-1.png', device: 'phone' },
      { src: 'images/cursor/talk-about-it-phone-2.png', device: 'phone' },
      { src: 'images/cursor/talk-about-it-phone-3.png', device: 'phone' },
      { src: 'images/cursor/talk-about-it-phone-4.png', device: 'phone' },
    ],
    create: createTalkAboutIt,
    tilt: [-0.22, 0.45, -0.14],  // זווית המנוחה (x, y, z). לכל אובייקט זווית אחרת
    label: 'Web Design, Brand Identity',
    desktop: [20, 70, 369, 231],
    mobile: [27, 64, 156, 97],
    classicDesktop: [407, 385, 268, 167],
    classicMobile: [31, 799, 331, 207],
    aboutMobile: [-50, 549, 114, 71],  // חלק מהאובייקט מחוץ למסך, כמו בפיגמה
    conveyorSlot: 0,        // המקום בתור על המסוע (About בטלפון)
  },
  {
    name: 'small spaces',
    page: 'projects/small-spaces/',   // עמוד הפרויקט: לחיצה על האובייקט פותחת אותו
    cursorImages: [   // ב-Classic View: הדימויים שמחליפים את הסמן, אחד אחרי השני
      { src: 'images/cursor/small-spaces.png', device: 'phone' },         // מסך הפתיחה
      { src: 'images/cursor/small-spaces-club.png', device: 'phone' },    // הפרימיום (Small Spaces+ Club)
      { src: 'images/cursor/small-spaces-shower.png', device: 'phone' },  // המקלחת (תזכורות)
      { src: 'images/cursor/small-spaces-laptop.png', device: 'laptop' }, // דף הנחיתה
    ],
    create: createSmallSpaces,
    tilt: [-0.35, -0.2, 0.06],   // נראה מלמטה, פונה קצת שמאלה
    label: 'Illustration for Digital Products',
    desktop: [64, 465, 436, 233],  // הפריים נהיה נמוך יותר (781): אותו מרחק מהתחתית
    mobile: [178, 499, 184, 98],
    classicDesktop: [743, 389, 307, 163],
    classicMobile: [16, 1204, 360, 192],
    aboutMobile: [179, 553, 136, 73],
    conveyorSlot: 2,        // המקום בתור על המסוע (About בטלפון)
  },
  {
    name: 'euka tea',
    page: 'projects/euka-tea/',   // עמוד הפרויקט: לחיצה על האובייקט פותחת אותו
    cursorImages: [   // ב-Classic View: שלוש שקיות התה, אחת אחרי השנייה (בגובה של טלפון)
      { src: 'images/cursor/euka-tea-focus.png', device: 'phone' },
      { src: 'images/cursor/euka-tea.png', device: 'phone' },
      { src: 'images/cursor/euka-tea-calm.png', device: 'phone' },
    ],
    create: createEukaTea,
    tilt: [0.12, 0.6, -0.22],    // מסובב הרבה ימינה ונוטה למטה
    label: 'Branding & Packaging Design',
    desktop: [1080, 451, 311, 246],  // הפריים נהיה נמוך יותר (781): אותו מרחק מהתחתית
    mobile: [27, 544, 131, 104],
    classicDesktop: [1129, 374, 225, 178],
    classicMobile: [52, 1572, 287, 227],
    aboutMobile: [69, 553, 96, 77],
    conveyorSlot: 1,        // המקום בתור על המסוע (About בטלפון)
  },
];

// --- ההתנהגות בתצוגה המשחקית: כל המספרים שאפשר לכוונן (בלוח הכיוונון, motion-tuner.js). זהה במחשב ובטלפון ---
const MOTION = {
  weight: 0.9,           // משקל, זהה לכל האובייקטים: כבד = זז ומסתובב פחות ונרגע מהר יותר
  driftSpeed: 25,        // כמה פיקסלים בשנייה האובייקט נודד בחלל כל הזמן
  driftWander: 1.45,     // כמה מהר כיוון הנדידה משתנה
  floatHeight: 11,       // כמה פיקסלים האובייקט עולה ויורד בריחוף
  floatTurn: 0.04,       // כמה הוא מתנדנד בזמן הריחוף (ברדיאנים)
  floatSway: 0.26,       // כמה הוא מסתובב הלוך ושוב מצד לצד (ברדיאנים)
  floatSpeed: 0.4,       // כמה ריחופים בשנייה, בערך
  mouseTilt: 0.08,       // כמה הוא נוטה לכיוון העכבר (ברדיאנים)
  mouseShift: 5,         // כמה פיקסלים הוא זז לכיוון העכבר
  mouseSmooth: 9,        // כמה מהר הוא מגיב לעכבר (גבוה = מהר)
  throwSlowdown: 2.1,    // כמה מהר זריקה נעצרת (גבוה = נעצר מהר)
  bounce: 0.85,          // כמה אובייקטים קופצים זה מזה בהתנגשות (0 = נעצרים, 1 = קופצים חזק)
  impactSpin: 0.008,     // כמה התנגשות מסובבת אותם
  dragSpin: 0.01,        // כמה סיבוב יוצרת גרירה
  returnSpring: 3.5,     // כמה חזק האובייקט נמשך חזרה לזווית המנוחה
  liftWhenHeld: 150,     // כמה האובייקט "מתקרב" למסך (גדל) כשהעכבר עליו וכשמחזיקים אותו
  growSpeed: 30,         // כמה מהר הוא גדל כשהעכבר מגיע אליו (גבוה = בבת אחת)
  hoverKeep: 20,         // כמה פיקסלים מחוץ לאובייקט העכבר צריך להתרחק כדי שההובר ייגמר (נגד רעידה בתפר)
  pressDepth: 60,        // לחיצה קצרה שפותחת פרויקט: כמה האובייקט קטן לרגע מהגודל הגדול, כמו כפתור שנלחץ
  pressTime: 0.14,       // כמה שניות ההקטנה נמשכת לפני שעמוד הפרויקט נפתח
  shakeThreshold: 12,    // בטלפון: כמה חזק צריך לנער (מטר לשנייה בריבוע) כדי שהאובייקטים יזוזו
  shakePush: 450,        // כמה חזק ניעור זורק את האובייקטים (פיקסלים לשנייה)
  shakeSpin: 6,          // כמה ניעור מסובב אותם
  tapMaxMove: 6,         // תזוזה מקסימלית (בפיקסלים) שעדיין נחשבת נגיעה ולא גרירה
  tapMaxTime: 300,       // זמן מקסימלי (במילישניות) שעדיין נחשב נגיעה
};

// --- Classic View: ריחוף שקט במקום ---
const IDLE = {
  floatHeight: 5,        // כמה פיקסלים האובייקט עולה ויורד
  floatTurn: 0.03,       // כמה הוא מתנדנד
  floatSway: 0.08,       // כמה הוא מסתובב הלוך ושוב
  mouseTilt: 0.12,       // כמה הוא נוטה לכיוון העכבר
  hoverLift: 25,         // כמה הוא "מתקרב" למסך כשהעכבר עליו
  dragSpin: 0.15,        // כמה גרירה מסובבת אותו במקום
  maxSpread: 1.3,        // במסך רחב השורה נפתחת לרוחב, עד פי כמה מהמרווחים בפיגמה
  classicTilt: 0.35,     // ב-Classic View האובייקטים ישרים יותר: כמה מזווית המנוחה נשאר (1 = כמו בתצוגה המשחקית, 0 = ישר לגמרי)
};

// --- About בטלפון: המסוע ---
const CONVEYOR = {
  grow: 1.6,             // פי כמה גדולים מהפיגמה
  spacing: 210,          // המרחק בין אובייקט לאובייקט על המסוע (בפיקסלים של הפריים)
  speed: 30,             // כמה פיקסלים בשנייה המסוע זז שמאלה
  y: 590,                // גובה המסוע בפריים (המרכז של האובייקטים)
};
let conveyorDistance = 0;  // כמה המסוע זז מאז שנכנסו ל-About

// --- About במחשב: האובייקטים מתרחקים מהמרכז עד שהם יוצאים מהמסך (וחוזרים כשיוצאים מ-About) ---
const ABOUT_EXIT = {
  margin: 80,            // כמה פיקסלים (בפריים) מעבר לקצה המסך הם נעצרים, כדי שלא יציצו
};

// --- המעבר בין התצוגות ---
const VIEW_CHANGE = {
  duration: 1.1,         // כמה שניות כל אובייקט בדרך (כמו --hero-view-time ב-styles.css)
  stagger: 0.08,         // כל אובייקט יוצא קצת אחרי הקודם
  arc: 60,               // כמה פיקסלים האובייקט מתקרב למסך באמצע הדרך, כמו קשת
};

// מי שביקש פחות תנועה בהגדרות המכשיר: בלי ריחוף ובלי תגובה לעכבר (גרירה עדיין עובדת)
const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// באיזה רוחב מסך עוברים לעיצוב של הטלפון (כמו ב-styles.css)
const MOBILE_QUERY = window.matchMedia('(max-width: 767px)');

// --- הבמה: renderer, מצלמה ותאורה ---
const hero = document.querySelector('.hero');
const container = document.getElementById('hero-objects');

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });  // alpha: רקע שקוף
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();

// "סביבה" שהאובייקטים משקפים: בלעדיה המתכת והשרף נראים שטוחים
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

// אור עיקרי מלמעלה-שמאל, כמו ברינדורים
const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
keyLight.position.set(-300, 500, 600);
scene.add(keyLight);

const camera = new THREE.PerspectiveCamera(30, 1, 1, 10000);

// --- יצירת האובייקטים ---
// כמה נקודות על פני השטח של כל אובייקט. בכל פריים בודקים איפה הן על המסך,
// וכך יודעים בדיוק איפה הקצוות של האובייקט, גם כשהוא מסובב
const EDGE_POINTS = 400;
const screenPoint = new THREE.Vector3();  // נקודה זמנית לחישובים על המסך

function samplePoints(object) {
  object.updateMatrixWorld(true);
  const points = [];
  object.traverse((part) => {
    if (!part.isMesh) return;
    const positions = part.geometry.attributes.position;
    const step = Math.max(1, Math.floor(positions.count / EDGE_POINTS));
    for (let i = 0; i < positions.count; i += step) {
      points.push(new THREE.Vector3().fromBufferAttribute(positions, i).applyMatrix4(part.matrixWorld));
    }
  });
  return points;
}

const objectSpaces = document.querySelectorAll('.classic-object-space');  // באותו סדר כמו OBJECTS

OBJECTS.forEach((item, index) => { item.space = objectSpaces[index]; });

for (const item of OBJECTS) {
  item.object = item.create();
  item.edgePoints = samplePoints(item.object);  // לפני ההטיה: נקודות ביחס לאובייקט עצמו
  item.object.rotation.set(...item.tilt);
  item.object.userData.heroItem = item;  // כדי לדעת על איזה אובייקט לחצו
  scene.add(item.object);

  // הגודל של האובייקט בזווית שלו, לפני הקטנה (נמדד פעם אחת)
  item.object.updateMatrixWorld(true);
  item.baseSize = new THREE.Box3().setFromObject(item.object, true).getSize(new THREE.Vector3());

  // ב-Classic View: אותה זווית, אבל רק חלק ממנה (ישר יותר וקל לקריאה), והגודל בזווית הזאת
  item.classicTilt = item.tilt.map((angle) => angle * IDLE.classicTilt);
  item.object.rotation.set(...item.classicTilt);
  item.object.updateMatrixWorld(true);
  item.classicBaseSize = new THREE.Box3().setFromObject(item.object, true).getSize(new THREE.Vector3());
  item.object.rotation.set(...item.tilt);

  // המצב של האובייקט. מרחקים בפיקסלים של הפריים בפיגמה, כדי שיישארו נכונים כשהמסך משתנה
  item.offset = new THREE.Vector2();         // כמה הזיזו אותו מהמקום שלו
  item.velocity = new THREE.Vector2();       // מהירות (אחרי זריקה)
  item.spin = new THREE.Vector2();           // סיבוב נוסף על זווית המנוחה (x, y)
  item.spinVelocity = new THREE.Vector2();   // מהירות הסיבוב
  item.mouseTilt = new THREE.Vector2();      // ההטיה הנוכחית לכיוון העכבר
  item.lift = 0;                             // כמה הוא קרוב למסך (כשמחזיקים אותו)
  item.floatPhase = Math.random() * Math.PI * 2;  // כל אובייקט מרחף בקצב קצת אחר
  item.driftAngle = Math.random() * Math.PI * 2;  // הכיוון שאליו הוא נודד
  item.extra = new THREE.Vector2();          // הריחוף והעכבר בפריים האחרון
  item.home = new THREE.Vector2();           // המקום בתצוגה המשחקית, בעולם התלת-ממדי
  item.travel = null;                        // בזמן מעבר בין תצוגות: מאיפה יצא ומתי
  item.pose = null;                          // המיקום, הזווית והגודל שצוירו בפריים האחרון
}

// --- מיקום לפי גודל המסך ---
// המצלמה מוצבת כך שיחידה אחת בעולם התלת-ממדי = פיקסל אחד במסך.
// כך אפשר להשתמש במספרים מהפיגמה ישירות.
let view = 'playful';  // 'playful' (התצוגה המשחקית), 'classic' או 'about'
let screenWidth = 0;   // גודל האזור שבו מצוירים האובייקטים
let screenHeight = 0;
let heroScreen = null; // גודל ההירו כשהוא מסך אחד (בתצוגה המשחקית)
let scale = 1;         // כמה פיקסלים במסך שווה פיקסל אחד בפריים (כמו --hero-scale ב-CSS)
const MAX_SCALE = 1920 / 1440;  // במחשב: הכי הרבה שהפריים גדל (מסך ברוחב 1920)

// אזור הציור בגודל של ה-container, והמצלמה מותאמת אליו
function fitDrawingArea() {
  // משנים את גודל הציור רק כשהוא באמת השתנה (בטלפון הדפדפן שולח resize גם בגלילה)
  const width = container.clientWidth;
  const height = container.clientHeight;
  if (width !== screenWidth || height !== screenHeight) {
    screenWidth = width;
    screenHeight = height;
    // ב-Classic View בטלפון הציור ארוך כמו כל העמוד, אז מגבילים את החדות כדי שלא יהיה כבד מדי
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, 4096 / screenHeight));
    renderer.setSize(screenWidth, screenHeight);
  }
  camera.aspect = screenWidth / screenHeight;
  camera.position.z = (screenHeight / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();  // כדי שבדיקת הקצוות תעבוד כבר בפריים הראשון
}

function layout() {
  fitDrawingArea();
  const mobile = MOBILE_QUERY.matches;
  const frame = mobile ? FRAMES.mobile : FRAMES.desktop;

  // ב-Classic View בטלפון ההירו ארוך, אז שומרים את הגובה שלו כשהיה מסך אחד
  const longHero = view === 'classic' && mobile && heroScreen;
  heroScreen = {
    width: hero.clientWidth,
    height: longHero ? heroScreen.height : hero.clientHeight,
  };
  // במסך גדול הפריים גדל עד פי MAX_SCALE ולא יותר (כמו --page-max-scale ב-CSS), ומעבר לזה נשאר ממורכז
  scale = Math.min(heroScreen.width / frame.width, heroScreen.height / frame.height, mobile ? Infinity : MAX_SCALE);

  // במחשב, במסך רחב: כמה המרווחים של Classic View ו-About נפתחים לרוחב (כמו --spread ב-CSS)
  const spread = mobile ? scale : Math.min(Math.max(scale, heroScreen.width / frame.width), scale * IDLE.maxSpread);

  // גודל: האובייקט ממלא את המלבן בלי לחרוג ממנו
  const fit = (item, w, h, base = item.baseSize) => Math.min((w * scale) / base.x, (h * scale) / base.y);

  for (const item of OBJECTS) {
    // התצוגה המשחקית: מרכז המלבן מהפיגמה, ביחס להירו (בפיקסלים, y למטה)
    const [x, y, w, h] = mobile ? item.mobile : item.desktop;
    item.homeOnHero = new THREE.Vector2(
      heroScreen.width / 2 + (x + w / 2 - frame.width / 2) * scale,
      heroScreen.height / 2 + (y + h / 2 - frame.height / 2) * scale,
    );
    item.playfulSize = fit(item, w, h) * frame.objectSize;

    // Classic View. במחשב: ממורכז כמו הפריים. בטלפון: ממורכז לרוחב, ונמדד מלמעלה (גוללים)
    const [cx, cy, cw, ch] = mobile ? item.classicMobile : item.classicDesktop;
    item.calmPlaces = {};
    item.calmSizes = {};
    item.calmSizes.classic = fit(item, cw, ch, item.classicBaseSize) * frame.calmSize;  // בזווית הישרה של Classic View
    // במחשב, במסך גבוה מהפריים: יורדים שישית מהגובה הנוסף, יחד עם הטקסט (--hero-extra ב-CSS)
    const extraHeight = mobile ? 0 : Math.max(0, heroScreen.height - frame.height * scale);
    item.calmPlaces.classic = new THREE.Vector2(
      heroScreen.width / 2 + (cx + cw / 2 - frame.width / 2) * spread,
      heroScreen.height / 2 + (cy + ch / 2 - frame.height / 2) * scale + extraHeight / 6,
    );
    if (!mobile) {
      // במחשב: התחתית של כל האובייקטים בשורה אחת, צמודה לתחתית המלבן מהפיגמה (ממש מעל הטקסט).
      // מודדים כמה האובייקט יורד מתחת למרכז שלו בזווית ובגודל שלו, ומרימים אותו בהתאם
      const rest = restingBounds(item, item.calmSizes.classic, item.classicTilt);
      item.calmPlaces.classic.y = heroScreen.height / 2 + (cy + ch - frame.height / 2) * scale + extraHeight / 6 - rest.bottom;
    }
    if (mobile) {
      // בטלפון: מודדים כמה מקום האובייקט תופס על המסך (בזווית ובגודל שלו),
      // ושומרים לו בדיוק את המקום הזה מעל הטקסט שלו (classic-object-space)
      const rest = restingBounds(item, item.calmSizes.classic, item.classicTilt);
      item.restTop = rest.top;
      item.space.style.setProperty('--object-height', `${rest.bottom - rest.top}px`);
    }

    // About בטלפון: על המסוע בתחתית (conveyorPlace). הגודל לפי המלבן מהפיגמה
    if (mobile) {
      const [, , aw, ah] = item.aboutMobile;
      item.calmSizes.about = fit(item, aw, ah) * CONVEYOR.grow;
      continue;
    }

    // About במחשב: מחוץ למסך. כל אובייקט ממשיך בכיוון שלו מהמרכז (מהמקום שלו בתצוגה המשחקית),
    // עד שהוא כולו מחוץ למסך, בגודל של התצוגה המשחקית
    const center = new THREE.Vector2(heroScreen.width / 2, heroScreen.height / 2);
    const away = item.homeOnHero.clone().sub(center);
    if (away.lengthSq() < 1) away.set(0, -1);
    away.normalize();
    const radius = Math.hypot(w, h) / 2 * scale * frame.objectSize;        // חצי מהאובייקט, בערך
    const edge = Math.min(                                                // המרחק מהמרכז עד קצה המסך, בכיוון הזה
      away.x ? (heroScreen.width / 2) / Math.abs(away.x) : Infinity,
      away.y ? (heroScreen.height / 2) / Math.abs(away.y) : Infinity,
    );
    item.calmPlaces.about = center.clone().addScaledVector(away, edge + radius + ABOUT_EXIT.margin * scale);
    item.calmSizes.about = item.playfulSize;
  }

  // בטלפון גובה העמוד תלוי במקום ששמרנו לאובייקטים, אז מתאימים שוב את אזור הציור
  if (mobile) fitDrawingArea();
}

// המקום של אובייקט על המסוע. כשהוא יוצא משמאל (מחוץ למסך) הוא קופץ לסוף התור מימין
function conveyorPlace(item) {
  const frame = FRAMES.mobile;
  const loop = CONVEYOR.spacing * OBJECTS.length;  // אורך המסוע כולו, ארוך מהמסך
  const along = THREE.MathUtils.euclideanModulo((item.conveyorSlot + 0.5) * CONVEYOR.spacing - conveyorDistance, loop);
  const x = along - (loop - frame.width) / 2;  // המסוע ממורכז, והקצוות שלו מחוץ למסך
  return new THREE.Vector2(
    heroScreen.width / 2 + (x - frame.width / 2) * scale,
    heroScreen.height / 2 + (CONVEYOR.y - frame.height / 2) * scale,
  );
}

// איפה הקצה העליון והתחתון של אובייקט שעומד בזווית המנוחה, ביחס למרכז שלו (בפיקסלים)
function restingBounds(item, size, tilt = item.tilt) {
  item.object.position.set(0, 0, 0);
  item.object.rotation.set(...tilt);
  item.object.scale.setScalar(size);
  measure(item);
  return { top: item.bounds.top - screenHeight / 2, bottom: item.bounds.bottom - screenHeight / 2 };
}

// Classic View בטלפון: האובייקט ממלא את המקום ששמור לו מעל הטקסט
function classicSpacePlace(item) {
  const space = item.space.getBoundingClientRect();
  return new THREE.Vector2(
    space.left + space.width / 2 - heroRect.left,
    space.top - heroRect.top - item.restTop,
  );
}

// ממיר נקודה בהירו (בפיקסלים) לנקודה בעולם התלת-ממדי. ההירו זז כשגוללים
let heroRect = hero.getBoundingClientRect();
let containerRect = container.getBoundingClientRect();

function heroToWorld(point) {
  return new THREE.Vector2(
    heroRect.left - containerRect.left + point.x - screenWidth / 2,
    screenHeight / 2 - (heroRect.top - containerRect.top + point.y),
  );
}

layout();
window.addEventListener('resize', layout);

// ==========================================
// העכבר והמגע
// ==========================================
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();     // מיקום העכבר, מ-‎-1 עד 1 בכל כיוון
let held = null;                       // האובייקט שמחזיקים עכשיו
let turning = null;                    // ב-Classic View: האובייקט שמסובבים עכשיו
let turningByTouch = false;            // מסובבים באצבע (ולא בעכבר)
let suppressClick = false;             // לא להפעיל קישור שנמצא מתחת לאובייקט שלחצו עליו
let pointerInside = false;             // העכבר נמצא מעל ההירו (במחשב)
let lastHovered = null;                // האובייקט שהעכבר היה עליו בפריים הקודם (כדי שלא ירעד בתפר)
let lastClient = { x: 0, y: 0 };       // המיקום האחרון של העכבר במסך
let focusedItem = null;                // האובייקט שהקישור שלו בפוקוס מהמקלדת (Tab): נראה כמו הובר

// --- הטקסט שמופיע ליד אובייקט ---
// במחשב: כשהעכבר מעל האובייקט וכל עוד מחזיקים אותו. בטלפון: כל עוד האצבע עליו.
const label = document.querySelector('.hero-object-label');
const labelTexts = label.querySelectorAll('.hero-object-label-text');  // שתי השכבות: הרקעים השחורים, והאותיות מעליהם
let labelItem = null;      // האובייקט שהטקסט שלו מוצג עכשיו
let labelByTouch = false;  // הטקסט הופיע מנגיעה באצבע: אז הוא מעל האובייקט, כדי שהיד לא תסתיר אותו

function showLabel(item) {
  if (!item || !item.label) { hideLabel(); return; }
  if (labelItem !== item) labelTexts.forEach((text) => { text.textContent = item.label; });
  labelItem = item;
  label.classList.add('is-visible');
}

function hideLabel() {
  labelItem = null;
  label.classList.remove('is-visible');
}

// בנגיעה באצבע: המרחק בין הרקע השחור התחתון לקצה העליון של האובייקט (5px בפיגמה),
// והמרחק המינימלי מקצוות המסך
const LABEL_GAP_ABOVE = 5;
const LABEL_SCREEN_EDGE = 8;

// בעכבר (במחשב): הטקסט הוא הסמן. הפינה השמאלית-העליונה שלו בדיוק בנקודה של העכבר, והסמן הרגיל מוסתר.
// בנגיעה באצבע: הטקסט תמיד מעל האובייקט (לא עליו ולא מתחתיו), כדי שהאצבע והיד לא יסתירו אותו
function placeLabel() {
  if (!labelItem) return;

  if (!labelByTouch) {
    const width = label.offsetWidth;
    const height = label.offsetHeight;
    // נשאר בתוך המסך: ליד הקצה הימני או התחתון הוא עובר לצד השני של הסמן
    let x = lastClient.x - heroRect.left;
    let y = lastClient.y - heroRect.top;
    if (x + width > heroScreen.width) x -= width;
    if (y + height > heroScreen.height) y -= height;
    label.style.transform = `translate(${x}px, ${y}px)`;
    return;
  }

  // באצבע: הרקעים השחורים (מה שרואים) באמצע מעל האובייקט, 5px מעל הקצה העליון שלו.
  // מודדים את הרקעים ביחס לטקסט כולו, כי הם בולטים קצת למעלה ולמטה (הריפוד) ורוחבם לפי השורה הארוכה
  const { top, left, right, centerX } = labelItem.bounds;
  const box = label.getBoundingClientRect();
  const visible = labelTexts[0].getBoundingClientRect();
  const visibleLeft = visible.left - box.left;
  const visibleTop = visible.top - box.top;
  const visibleBottom = visible.bottom - box.top;

  let x = centerX - visibleLeft - visible.width / 2;
  x = THREE.MathUtils.clamp(x, LABEL_SCREEN_EDGE - visibleLeft, heroScreen.width - LABEL_SCREEN_EDGE - visibleLeft - visible.width);

  // תמיד מעל
  let y = top - LABEL_GAP_ABOVE - visibleBottom;

  // אם גררו את האובייקט לראש המסך ואין מקום מעליו: הטקסט עובר לצד שיש בו יותר מקום (שמאל או ימין),
  // בגובה הקצה העליון של האובייקט, כדי שלא יכסה אותו ולא יהיה מתחתיו.
  // אם הצד צר מדי, הטקסט נשאר בתוך המסך ומכסה רק קצת מהקצה של האובייקט
  const highest = LABEL_SCREEN_EDGE - visibleTop;
  if (y < highest) {
    const roomLeft = left - LABEL_SCREEN_EDGE;
    const roomRight = heroScreen.width - LABEL_SCREEN_EDGE - right;
    x = roomRight >= roomLeft
      ? right + LABEL_GAP_ABOVE - visibleLeft
      : left - LABEL_GAP_ABOVE - visibleLeft - visible.width;
    x = THREE.MathUtils.clamp(x, LABEL_SCREEN_EDGE - visibleLeft, heroScreen.width - LABEL_SCREEN_EDGE - visibleLeft - visible.width);
    y = Math.max(top - visibleTop, highest);
  }
  label.style.transform = `translate(${x}px, ${y}px)`;
}

// ממיר נקודה במסך לנקודה בעולם התלת-ממדי (בגובה האובייקטים)
function toWorld(clientX, clientY) {
  const rect = container.getBoundingClientRect();
  return new THREE.Vector2(
    clientX - rect.left - screenWidth / 2,
    screenHeight / 2 - (clientY - rect.top),
  );
}

// איזה אובייקט נמצא מתחת לנקודה הזאת (או null)
function objectAt(clientX, clientY) {
  const rect = container.getBoundingClientRect();
  const point = new THREE.Vector2(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1,
  );
  raycaster.setFromCamera(point, camera);
  const hits = raycaster.intersectObjects(OBJECTS.map((item) => item.object), true);
  if (hits.length === 0) return null;

  // עולים מהחלק שנפגע עד האובייקט השלם
  let part = hits[0].object;
  while (part && !part.userData.heroItem) part = part.parent;
  return part ? part.userData.heroItem : null;
}

// בטלפון: נגיעה באובייקט לא גוללת את העמוד
hero.addEventListener('touchstart', (event) => {
  if (view !== 'playful') return;  // ב-Classic View וב-About גוללים כרגיל
  const touch = event.touches[0];
  if (objectAt(touch.clientX, touch.clientY)) event.preventDefault();
}, { passive: false });

// לחיצה: אם יש אובייקט מתחת, תופסים אותו
hero.addEventListener('pointerdown', (event) => {
  if (view !== 'playful') { startTurning(event); return; }  // רק לסובב במקום
  const item = objectAt(event.clientX, event.clientY);
  if (!item || item.travel) return;  // אובייקט שעוד בדרך למקומו אי אפשר לתפוס

  event.preventDefault();
  hero.setPointerCapture(event.pointerId);
  held = item;
  suppressClick = true;

  const pointer = toWorld(event.clientX, event.clientY);
  item.grabOffset = item.object.position.clone();  // איפה תפסו אותו, ביחס לעכבר
  item.grabOffset.x -= pointer.x;
  item.grabOffset.y -= pointer.y;
  item.velocity.set(0, 0);
  item.lastPointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };
  item.pressStart = { x: event.clientX, y: event.clientY, time: event.timeStamp };
  // הטקסט של האובייקט מופיע ונשאר כל עוד מחזיקים אותו (גם בגרירה), במחשב ובטלפון.
  // בעכבר הטקסט הוא הסמן, אז הסמן הרגיל מוסתר
  labelByTouch = event.pointerType === 'touch';
  showLabel(item);
  hero.style.cursor = labelByTouch ? 'grabbing' : 'none';
});

// ב-Classic View וב-About: לחיצה על אובייקט מתחילה לסובב אותו במקום
function startTurning(event) {
  const item = objectAt(event.clientX, event.clientY);
  if (!item || item.travel) return;
  turning = item;
  item.pressStart = { x: event.clientX, y: event.clientY, time: event.timeStamp };
  item.lastPointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };

  // בטלפון לא תופסים את האצבע, כדי שעדיין אפשר יהיה לגלול למעלה ולמטה.
  // גרירה הצידה מסובבת את האובייקט במקום (touch-action: pan-y ב-styles.css),
  // וכשהדפדפן מתחיל לגלול הוא שולח pointercancel והאובייקט משתחרר
  turningByTouch = event.pointerType === 'touch';
  if (!turningByTouch) {
    event.preventDefault();
    hero.setPointerCapture(event.pointerId);
    hero.style.cursor = 'grabbing';
  }
}

hero.addEventListener('pointermove', (event) => {
  const rect = container.getBoundingClientRect();
  mouse.set(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    ((event.clientY - rect.top) / rect.height) * 2 - 1,
  );
  if (event.pointerType === 'mouse') pointerInside = true;
  lastClient = { x: event.clientX, y: event.clientY };

  // ב-Classic View וב-About: גרירה (עכבר, או אצבע הצידה) מסובבת את האובייקט, והוא נשאר במקום
  if (turning) {
    turning.spinVelocity.y += (event.clientX - turning.lastPointer.x) * IDLE.dragSpin / MOTION.weight;
    turning.spinVelocity.x += (event.clientY - turning.lastPointer.y) * IDLE.dragSpin / MOTION.weight;
    turning.lastPointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };
  }

  if (!held) return;


  // גרירה: האובייקט הולך אחרי העכבר
  const pointer = toWorld(event.clientX, event.clientY);
  held.offset.set(
    (pointer.x + held.grabOffset.x - held.home.x) / scale - held.extra.x,
    -(pointer.y + held.grabOffset.y - held.home.y) / scale - held.extra.y,
  );

  // המהירות של היד: כשמשחררים, האובייקט ממשיך בה (זריקה)
  const dt = Math.max((event.timeStamp - held.lastPointer.time) / 1000, 0.001);
  const moveX = (event.clientX - held.lastPointer.x) / scale;
  const moveY = (event.clientY - held.lastPointer.y) / scale;
  held.velocity.lerp(new THREE.Vector2(moveX / dt, moveY / dt), 0.3);

  // גרירה גם מסובבת אותו קצת, לפי המשקל
  held.spinVelocity.y += (moveX * MOTION.dragSpin) / MOTION.weight;
  held.spinVelocity.x += (moveY * MOTION.dragSpin) / MOTION.weight;

  held.lastPointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };
});

// נגיעה קצרה בלי תזוזה (לא גרירה)
function isTap(item, event) {
  const moved = Math.hypot(event.clientX - item.pressStart.x, event.clientY - item.pressStart.y);
  const time = event.timeStamp - item.pressStart.time;
  return event.type !== 'pointercancel' && moved < MOTION.tapMaxMove && time < MOTION.tapMaxTime;
}

// לחיצה על אובייקט (בלי לגרור): פותחת את עמוד הפרויקט שלו.
// שומרים מאיזו תצוגה באו, כדי שהאובייקט בעמוד הפרויקט יחזיר בדיוק לשם (project-object.js)
// לפני שהעמוד נפתח, האובייקט "שוקע" לרגע (pressDepth), כדי שירגישו שהלחיצה נקלטה
function openProject(item) {
  if (item.opening) return;
  item.opening = true;
  try {
    sessionStorage.setItem('heroView', view);
  } catch {
    // בלי שמירה (למשל בחלון פרטי): החזרה תהיה לתצוגה המשחקית
  }
  const go = () => { window.location.href = item.page; };
  if (REDUCE_MOTION) go();
  else setTimeout(go, MOTION.pressTime * 1000);
}

// חזרה לדף הבית עם "אחורה" בדפדפן: האובייקט שלחצו עליו לא נשאר שקוע
window.addEventListener('pageshow', () => {
  for (const item of OBJECTS) item.opening = false;
});

function release(event) {
  if (turning) {
    if (isTap(turning, event)) openProject(turning);
    turning = null;
    hero.style.cursor = '';
    return;
  }

  // באצבע אין "עכבר" שנשאר במקום, אז האובייקטים חוזרים להסתכל קדימה
  if (event.pointerType === 'touch') mouse.set(0, 0);
  if (!held) return;

  if (isTap(held, event)) openProject(held);

  held = null;
  hero.style.cursor = '';

  // בטלפון: כשהאצבע משתחררת הטקסט נעלם. במחשב הוא נשאר אם העכבר עדיין על האובייקט (הובר)
  if (event.pointerType === 'touch') hideLabel();
}

hero.addEventListener('pointerup', release);
hero.addEventListener('pointercancel', release);

// העכבר יצא מההירו: האובייקטים חוזרים להסתכל קדימה, והטקסט נעלם
hero.addEventListener('pointerleave', (event) => {
  mouse.set(0, 0);
  if (event.pointerType === 'mouse') {
    pointerInside = false;
    if (!held) hideLabel();
  }
});

// אם לחצו על אובייקט, הלחיצה לא עוברת לקישור שמתחתיו
hero.addEventListener('click', (event) => {
  if (suppressClick) {
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }
}, true);

// ==========================================
// מקלדת: קישור שקוף לכל אובייקט, כדי שאפשר יהיה להגיע אליו ב-Tab
// (האובייקטים מצוירים בתוך canvas, ובשביל הדפדפן הם לא כפתורים).
// בפוקוס האובייקט גדל כמו בהובר, ובתצוגה המשחקית הטקסט שלו מופיע מעליו. Enter פותח את הפרויקט
// ==========================================
const objectLinks = document.querySelector('.hero-object-links');

for (const item of OBJECTS) {
  const link = document.createElement('a');
  link.className = 'hero-object-link';
  link.href = item.page;
  link.textContent = `${item.name}: ${item.label}`;  // מה שקורא מסך מקריא
  objectLinks.appendChild(link);
  item.link = link;

  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) focusedItem = item;
  });
  link.addEventListener('blur', () => {
    if (focusedItem !== item) return;
    focusedItem = null;
    if (labelItem === item && !held) hideLabel();
  });
  // Enter: כמו לחיצה על האובייקט (שוקע לרגע ואז העמוד נפתח)
  link.addEventListener('click', (event) => {
    event.preventDefault();
    openProject(item);
  });
}

// ב-About במחשב האובייקטים מחוץ למסך, אז Tab מדלג עליהם
function updateObjectLinks() {
  const hidden = view === 'about' && !MOBILE_QUERY.matches;
  for (const item of OBJECTS) item.link.tabIndex = hidden ? -1 : 0;
}
updateObjectLinks();
MOBILE_QUERY.addEventListener('change', updateObjectLinks);

// ==========================================
// ניסוי: ב-Classic View (במחשב), בהובר על אובייקט או על הכותרת שלו,
// הסמן הופך לדימויים מהפרויקט (cursorImages ב-OBJECTS), שמתחלפים אחד אחרי השני. מרכז הדימוי בנקודה של העכבר
// ==========================================
const cursorImage = document.querySelector('.classic-cursor');
const classicItems = document.querySelectorAll('.classic-item');  // באותו סדר כמו OBJECTS
let cursorItem = null;    // האובייקט שהדימויים שלו מוצגים עכשיו
let cursorIndex = 0;      // איזה דימוי מהרשימה מוצג
let cursorSwitchAt = 0;   // מתי מחליפים לדימוי הבא (במילישניות)
const CURSOR_IMAGE_TIME = 700;  // כמה זמן כל דימוי מוצג לפני שמתחלף (במילישניות)
const objectBounds = new THREE.Box3();
const boundsCorner = new THREE.Vector3();

// טוענים את הדימויים מראש, כדי שיופיעו מיד כבר בהובר הראשון
for (const item of OBJECTS) for (const image of item.cursorImages) new Image().src = image.src;

// האזור של פרויקט על המסך: מלבן אחד שמכסה את האובייקט, הכותרת והמשפט שמתחתיה.
// כך המעבר בין האותיות, או מהאובייקט לכותרת, לא מעלים את הדימוי לרגע (וזה מה שגרם לריצוד)
function projectArea(item, index) {
  const area = classicItems[index].getBoundingClientRect();
  let left = area.left, right = area.right, top = area.top, bottom = area.bottom;
  objectBounds.setFromObject(item.object);
  for (let i = 0; i < 8; i++) {
    boundsCorner.set(
      i & 1 ? objectBounds.max.x : objectBounds.min.x,
      i & 2 ? objectBounds.max.y : objectBounds.min.y,
      i & 4 ? objectBounds.max.z : objectBounds.min.z,
    ).project(camera);
    const x = containerRect.left + (boundsCorner.x * 0.5 + 0.5) * containerRect.width;
    const y = containerRect.top + (-boundsCorner.y * 0.5 + 0.5) * containerRect.height;
    left = Math.min(left, x); right = Math.max(right, x);
    top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  return { left, right, top, bottom };
}

// על איזה פרויקט העכבר עומד (או null)
function projectUnderPointer() {
  for (let i = 0; i < OBJECTS.length; i++) {
    const area = projectArea(OBJECTS[i], i);
    if (lastClient.x >= area.left && lastClient.x <= area.right && lastClient.y >= area.top && lastClient.y <= area.bottom) return OBJECTS[i];
  }
  return null;
}

// הדימוי זז עם העכבר מיד (ולא רק בפריים הבא), כדי שלא ייגרר מאחוריו
function moveCursorImage() {
  cursorImage.style.transform = `translate(${lastClient.x}px, ${lastClient.y}px) translate(-50%, -50%)`;
}
window.addEventListener('pointermove', (event) => {
  if (cursorItem && event.pointerType === 'mouse') moveCursorImage();
});

// מציג דימוי מהרשימה, בגודל של המכשיר שבו
function showCursorImage(item, index) {
  const image = item.cursorImages[index];
  cursorIndex = index;
  cursorSwitchAt = performance.now() + CURSOR_IMAGE_TIME;
  cursorImage.src = image.src;
  cursorImage.dataset.device = image.device;
}

// בכל פריים: מציגים, מחליפים או מסתירים את הדימוי, ומזיזים אותו אחרי העכבר
function updateCursorImage() {
  // רק כשכל האובייקטים כבר יושבים במקום שלהם ב-Classic View (לא בזמן המעבר בין התצוגות).
  // גם כשמסובבים אובייקט הדימוי נשאר (של האובייקט שמסובבים)
  const arrived = OBJECTS.every((each) => !each.travel);
  const item = view !== 'classic' || !pointerInside || !arrived ? null : turning || projectUnderPointer();
  if (item !== cursorItem) {
    cursorItem = item;
    if (item) showCursorImage(item, 0);  // כל הובר מתחיל מהדימוי הראשון
    cursorImage.classList.toggle('is-visible', Boolean(item));
    hero.classList.toggle('has-cursor-image', Boolean(item));  // הסמן הרגיל מוסתר (styles.css)
  }
  if (item) {
    // הגיע הזמן: עוברים לדימוי הבא, ובסוף חוזרים לראשון
    if (item.cursorImages.length > 1 && performance.now() >= cursorSwitchAt) {
      showCursorImage(item, (cursorIndex + 1) % item.cursorImages.length);
    }
    hero.style.cursor = 'none';
    moveCursorImage();
  }
}

// ==========================================
// ניעור הטלפון: האובייקטים עפים לכיוון ההפוך לתנועה (כמו דברים בקופסה שמנערים)
// ==========================================
let lastShake = 0;
let lastGravity = null;  // הקריאה הקודמת של החיישן (עם כוח המשיכה), לטלפונים שלא נותנים תאוצה בלעדיו

// התאוצה של הטלפון (x, y) בלי כוח המשיכה. יש טלפונים שלא נותנים אותה,
// ואז משתמשים בשינוי בין שתי קריאות של החיישן הרגיל: ניעור = שינוי חד
function shakeOf(event) {
  const a = event.acceleration;
  if (a && a.x !== null) return { x: a.x, y: a.y };
  const g = event.accelerationIncludingGravity;
  if (!g || g.x === null) return null;
  const change = lastGravity ? { x: g.x - lastGravity.x, y: g.y - lastGravity.y } : { x: 0, y: 0 };
  lastGravity = { x: g.x, y: g.y };
  return change;
}

function onDeviceMotion(event) {
  const a = shakeOf(event);
  if (!a || view !== 'playful') return;
  const strength = Math.hypot(a.x, a.y);
  if (strength < MOTION.shakeThreshold || event.timeStamp - lastShake < 250) return;
  lastShake = event.timeStamp;

  // הכיוון: הפוך לתנועת הטלפון (במסך y למטה, ובחיישן y למעלה), ועוד קצת אקראיות לכל אובייקט
  const power = Math.min(strength / MOTION.shakeThreshold, 2.5);
  for (const item of OBJECTS) {
    if (item === held || item.travel) continue;
    const angle = Math.atan2(a.y, -a.x) + (Math.random() - 0.5) * 1.2;
    const push = MOTION.shakePush * power * (0.7 + Math.random() * 0.6) / MOTION.weight;
    item.velocity.x += Math.cos(angle) * push;
    item.velocity.y += Math.sin(angle) * push;
    item.spinVelocity.x += (Math.random() - 0.5) * 2 * MOTION.shakeSpin * power / MOTION.weight;
    item.spinVelocity.y += (Math.random() - 0.5) * 2 * MOTION.shakeSpin * power / MOTION.weight;
  }
}

// רק במכשירים עם מסך מגע. באייפון צריך לבקש רשות, וזה אפשרי רק אחרי לחיצה:
// בכל לחיצה מנסים, עד שמתקבלת תשובה (אישור או סירוב). גלילה לא נחשבת לחיצה, ואז מנסים בלחיצה הבאה
if (window.DeviceMotionEvent && window.matchMedia('(pointer: coarse)').matches) {
  if (typeof DeviceMotionEvent.requestPermission === 'function') {
    const askPermission = () => {
      DeviceMotionEvent.requestPermission()
        .then((answer) => {
          window.removeEventListener('touchend', askPermission);  // יש תשובה: לא שואלים שוב
          if (answer === 'granted') window.addEventListener('devicemotion', onDeviceMotion);
        })
        .catch(() => {});  // לא נחשב לחיצה: מנסים שוב בנגיעה הבאה
    };
    window.addEventListener('touchend', askPermission);
  } else {
    window.addEventListener('devicemotion', onDeviceMotion);  // אנדרואיד: בלי לשאול
  }
}

// ==========================================
// התנועה: מחושבת מחדש בכל פריים
// ==========================================

// --- הצורה של כל אובייקט על המסך ---
// בכל פריים מטילים את הנקודות של האובייקט על המסך ומחשבים את קו המתאר שלו
// (כמו גומייה שנמתחת סביבו). לפיו יודעים איפה הוא נוגע בקצוות ובאובייקטים האחרים.

function measure(item) {
  item.object.updateMatrixWorld(true);
  const points = [];
  for (const point of item.edgePoints) {
    screenPoint.copy(point).applyMatrix4(item.object.matrixWorld).project(camera);
    points.push({
      x: (screenPoint.x + 1) / 2 * screenWidth,
      y: (1 - screenPoint.y) / 2 * screenHeight,
    });
  }
  item.outline = outlineAround(points);
  updateBounds(item);
}

// האם נקודה (במסך) נמצאת בתוך קו המתאר של האובייקט, או לכל היותר margin פיקסלים מחוצה לו.
// לכל צלע בודקים כמה הנקודה רחוקה ממנה החוצה. מספיקה צלע אחת שהנקודה רחוקה ממנה יותר מ-margin
function nearOutline(item, x, y, margin) {
  const outline = item.outline;
  if (!outline || outline.length < 3) return false;
  // כיוון ההקפה של המצולע (עם או נגד השעון), כדי לדעת איזה צד של כל צלע הוא "החוצה"
  let area = 0;
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i], b = outline[(i + 1) % outline.length];
    area += a.x * b.y - b.x * a.y;
  }
  const side = Math.sign(area) || 1;
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i], b = outline[(i + 1) % outline.length];
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const outward = -side * ((b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x)) / length;
    if (outward > margin) return false;
  }
  return true;
}

// קו המתאר: המצולע הקטן ביותר שמקיף את כל הנקודות (convex hull)
function outlineAround(points) {
  points.sort((a, b) => a.x - b.x || a.y - b.y);
  const turn = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = [];
  for (const p of points) {
    while (lower.length >= 2 && turn(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (let i = points.length - 1; i >= 0; i--) {
    const p = points[i];
    while (upper.length >= 2 && turn(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

// המלבן שמקיף את קו המתאר, ומרכז האובייקט על המסך
function updateBounds(item) {
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  for (const p of item.outline) {
    left = Math.min(left, p.x); right = Math.max(right, p.x);
    top = Math.min(top, p.y); bottom = Math.max(bottom, p.y);
  }
  item.bounds = { left, right, top, bottom, centerX: (left + right) / 2, centerY: (top + bottom) / 2 };
}

// מזיז אובייקט בכמה פיקסלים במסך (dy חיובי = למטה)
function moveBy(item, dx, dy) {
  item.offset.x += dx / scale;
  item.offset.y += dy / scale;
  item.object.position.x += dx;
  item.object.position.y -= dy;
  for (const p of item.outline) { p.x += dx; p.y += dy; }
  updateBounds(item);
}

// --- הקצוות של המסך ---
// האובייקט כולו נשאר בתוך המסך: כשהוא מגיע לקצה הוא נעצר שם ולא עובר אותו.
// הנדידה שלו מתהפכת, כדי שירחף משם בחזרה פנימה.
function keepInside(item) {
  const { left, right, top, bottom } = item.bounds;
  const edgeLeft = heroRect.left;
  const edgeTop = heroRect.top;
  const edgeRight = edgeLeft + heroScreen.width;
  const edgeBottom = edgeTop + heroScreen.height;

  let pushX = 0;
  if (left < edgeLeft) pushX = edgeLeft - left;
  else if (right > edgeRight) pushX = edgeRight - right;
  let pushY = 0;
  if (top < edgeTop) pushY = edgeTop - top;
  else if (bottom > edgeBottom) pushY = edgeBottom - bottom;

  if (pushX === 0 && pushY === 0) return;
  moveBy(item, pushX, pushY);

  if (pushX !== 0) {
    item.velocity.x = 0;  // נתקע בקצה
    if (Math.sign(Math.cos(item.driftAngle)) === -Math.sign(pushX)) item.driftAngle = Math.PI - item.driftAngle;
  }
  if (pushY !== 0) {
    item.velocity.y = 0;
    if (Math.sign(Math.sin(item.driftAngle)) === -Math.sign(pushY)) item.driftAngle = -item.driftAngle;
  }
}

// --- התנגשויות בין אובייקטים ---
// בודקים אם שני קווי המתאר חופפים. אם כן: מרחיקים אותם בדיוק כמה שצריך,
// והם מעבירים תנופה אחד לשני, כמו שני גופים בעלי משקל.
function overlapOf(a, b) {
  let smallest = Infinity;
  let axis = null;
  for (const outline of [a.outline, b.outline]) {
    for (let i = 0; i < outline.length; i++) {
      const p1 = outline[i];
      const p2 = outline[(i + 1) % outline.length];
      const length = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      if (length === 0) continue;
      const nx = -(p2.y - p1.y) / length;
      const ny = (p2.x - p1.x) / length;

      // "הצל" של כל אובייקט על הכיוון הזה
      let minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
      for (const p of a.outline) { const d = p.x * nx + p.y * ny; minA = Math.min(minA, d); maxA = Math.max(maxA, d); }
      for (const p of b.outline) { const d = p.x * nx + p.y * ny; minB = Math.min(minB, d); maxB = Math.max(maxB, d); }

      const overlap = Math.min(maxA, maxB) - Math.max(minA, minB);
      if (overlap <= 0) return null;  // יש רווח ביניהם: לא נוגעים
      if (overlap < smallest) { smallest = overlap; axis = { x: nx, y: ny }; }
    }
  }
  // הכיוון צריך להצביע מ-a אל b
  const towardB = (b.bounds.centerX - a.bounds.centerX) * axis.x + (b.bounds.centerY - a.bounds.centerY) * axis.y;
  if (towardB < 0) { axis.x = -axis.x; axis.y = -axis.y; }
  return { depth: smallest, axis };
}

function collide(a, b) {
  // בדיקה מהירה: אם המלבנים לא נוגעים, גם האובייקטים לא
  if (a.bounds.right < b.bounds.left || b.bounds.right < a.bounds.left ||
      a.bounds.bottom < b.bounds.top || b.bounds.bottom < a.bounds.top) return;

  const hit = overlapOf(a, b);
  if (!hit) return;
  const { depth, axis } = hit;

  // מרחיקים אותם. את האובייקט שמחזיקים היד לא נותנת להזיז, אז השני זז את כל המרחק
  const shareA = a === held ? 0 : b === held ? 1 : 0.5;
  const shareB = 1 - shareA;
  moveBy(a, -axis.x * depth * shareA, -axis.y * depth * shareA);
  moveBy(b, axis.x * depth * shareB, axis.y * depth * shareB);

  // תנופה: אם הם נעים זה לכיוון זה, הם מעבירים מהירות אחד לשני
  const speedA = a.velocity.x * axis.x + a.velocity.y * axis.y;
  const speedB = b.velocity.x * axis.x + b.velocity.y * axis.y;
  const closing = speedA - speedB;
  if (closing > 0) {
    const push = (1 + MOTION.bounce) * closing;
    if (a !== held) a.velocity.addScaledVector(axis, -push * shareA);
    if (b !== held) b.velocity.addScaledVector(axis, push * shareB);

    // מכה מסובבת קצת את שניהם
    const spin = closing * MOTION.impactSpin / MOTION.weight;
    a.spinVelocity.x -= axis.y * spin; a.spinVelocity.y -= axis.x * spin;
    b.spinVelocity.x += axis.y * spin; b.spinVelocity.y += axis.x * spin;
  }

  // אחרי מגע, כל אחד נודד הלאה מהשני
  a.driftAngle = Math.atan2(-axis.y, -axis.x);
  b.driftAngle = Math.atan2(axis.y, axis.x);
}

// הסיבוב נמשך חזרה לזווית המנוחה, כמו קפיץ.
// אחרי סיבוב שלם הוא משלים לסיבוב הקרוב, ולא מסתובב אחורה.
function springBack(spin, spinVelocity, dt, axis) {
  const fullTurn = Math.PI * 2;
  const rest = Math.round(spin[axis] / fullTurn) * fullTurn;
  const stiffness = MOTION.returnSpring;
  const friction = 1.2 * Math.sqrt(stiffness) * MOTION.weight;  // כבד = נרגע מהר יותר
  spinVelocity[axis] += (-(spin[axis] - rest) * stiffness - spinVelocity[axis] * friction) * dt;
  spin[axis] += spinVelocity[axis] * dt;
}

// ==========================================
// מעבר בין התצוגות: המשחקית, Classic View ו-About me
// ==========================================
const viewButtons = document.querySelectorAll('[data-view-toggle]');
const aboutButtons = document.querySelectorAll('[data-about-toggle]');
const title = document.querySelector('.hero-title');
let mainView = 'playful';    // התצוגה שחוזרים אליה מ-About ([Go Back])
let aboutPushed = false;     // נכנסנו ל-About בכפתור, אז "חזרה" = אחורה בדפדפן

// זווית בין ‎-π ל-π, כדי שאחרי סיבובים שלמים האובייקט לא יסתובב אחורה בדרך
function shortestAngle(angle) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function setView(nextView, animate = true) {
  if (nextView === view) return;

  // איפה אזור הציור לפני המעבר (בטלפון הוא משתנה בין מסך אחד לכל העמוד)
  const areaBefore = { rect: container.getBoundingClientRect(), width: screenWidth, height: screenHeight };

  // בטלפון הכותרת משנה צורה ב-About (שורה אחת במקום שתיים), אז היא מופיעה מחדש ברכות
  if (animate && MOBILE_QUERY.matches && (view === 'about' || nextView === 'about') && !REDUCE_MOTION) {
    title.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 150, easing: 'ease', fill: 'backwards' });
  }

  view = nextView;
  if (view !== 'about') mainView = view;
  conveyorDistance = 0;  // המסוע מתחיל מההתחלה
  hero.classList.toggle('is-classic', view === 'classic');
  hero.classList.toggle('is-about', view === 'about');
  updateObjectLinks();
  for (const button of viewButtons) {
    button.textContent = mainView === 'classic' ? '[PLAYFUL VIEW]' : '[CLASSIC VIEW]';
  }
  for (const button of aboutButtons) {
    // ב-About: הכפתור מחזיר אחורה ([GO BACK])
    button.textContent = view === 'about' ? (button.dataset.backLabel || '[GO BACK]') : button.dataset.label;
  }

  // משחררים את מה שמחזיקים ומסתירים את הטקסט
  held = null;
  turning = null;
  hero.style.cursor = '';
  hideLabel();
  layout();
  const areaAfter = container.getBoundingClientRect();

  OBJECTS.forEach((item, index) => {
    // בתצוגה המשחקית מתחילים מחדש מהמקום מהפיגמה
    item.offset.set(0, 0);
    item.velocity.set(0, 0);
    item.spin.set(0, 0);
    item.spinVelocity.set(0, 0);
    item.lift = 0;

    if (!animate || REDUCE_MOTION || !item.pose) { item.travel = null; return; }

    // יוצאים מהמקום שבו האובייקט נמצא עכשיו (גם אם הוא באמצע מעבר קודם)
    const from = { ...item.pose };
    // אותה נקודה על המסך, באזור הציור החדש
    const screenX = from.x + areaBefore.width / 2 + areaBefore.rect.left;
    const screenY = areaBefore.height / 2 - from.y + areaBefore.rect.top;
    from.x = screenX - areaAfter.left - screenWidth / 2;
    from.y = screenHeight / 2 - (screenY - areaAfter.top);
    from.rx = item.tilt[0] + shortestAngle(from.rx - item.tilt[0]);
    from.ry = item.tilt[1] + shortestAngle(from.ry - item.tilt[1]);
    from.rz = item.tilt[2] + shortestAngle(from.rz - item.tilt[2]);
    item.travel = { from, time: -index * VIEW_CHANGE.stagger };
  });
}

// לכל תצוגה כתובת משלה (‎#classic, ‎#about), כך שאפשר לשתף אותה,
// וכפתור "אחורה" בדפדפן מחזיר לתצוגה הקודמת
function viewFromAddress() {
  if (location.hash === '#classic') return 'classic';
  if (location.hash === '#about') return 'about';
  return 'playful';
}

function goTo(nextView) {
  history.pushState(null, '', nextView === 'playful' ? location.pathname + location.search : '#' + nextView);
  setView(nextView);
}

// [Classic View] / [Playful View]
for (const button of viewButtons) {
  button.addEventListener('click', () => {
    aboutPushed = false;
    goTo(view === 'classic' ? 'playful' : 'classic');
  });
}

// [About me] / [Go Back]
for (const button of aboutButtons) {
  button.dataset.label = button.textContent;  // הטקסט המקורי, לחזרה מ-About
  button.addEventListener('click', () => {
    if (view !== 'about') {
      goTo('about');
      aboutPushed = true;
    } else if (aboutPushed) {
      history.back();  // חוזרים לתצוגה שממנה הגענו
    } else {
      goTo(mainView);  // נכנסו ישר ל-‎#about: חוזרים לתצוגה המשחקית
    }
  });
}

window.addEventListener('popstate', () => {
  aboutPushed = false;
  setView(viewFromAddress());
});

// נכנסים ישר לתצוגה שבכתובת (בלי מעבר)
setView(viewFromAddress(), false);

// אובייקט בדרך: מתקדם מהמקום שממנו יצא אל המקום החדש, ברכות ובקשת קטנה לכיוון המסך
function travel(item, target, dt) {
  const trip = item.travel;
  trip.time += dt;
  const progress = THREE.MathUtils.clamp(trip.time / VIEW_CHANGE.duration, 0, 1);
  const eased = easeInOut(progress);

  const pose = {};
  for (const key in target) pose[key] = THREE.MathUtils.lerp(trip.from[key], target[key], eased);
  pose.z += Math.sin(Math.PI * eased) * VIEW_CHANGE.arc * scale;

  if (progress >= 1) item.travel = null;  // הגיע
  return pose;
}

// כמה האובייקט "מתקרב" למסך (גדל): כשהעכבר עליו וכשמחזיקים אותו (או מסובבים אותו) הוא גדול.
// לחיצה קצרה שפותחת את הפרויקט מקטינה אותו קצת מהגודל הגדול, כדי שירגישו ש"נלחץ"
function liftFor(item, hovered, bigLift) {
  if (item.opening) return bigLift - MOTION.pressDepth;
  if (item === held || item === turning || item === hovered) return bigLift;
  return 0;
}

// כמה מהר הוא מגיע לשם: גדל בבת אחת, וההקטנה בלחיצה מהירה (כדי שתסתיים לפני שהעמוד מתחלף).
// כשהעכבר עוזב, הוא חוזר לגודל הרגיל לאט יותר
function liftSpeed(item, target, normalSpeed) {
  if (item.opening) return 40;
  if (target > item.lift) return MOTION.growSpeed;
  return normalSpeed;
}

const clock = new THREE.Clock();

function update() {
  const dt = Math.min(clock.getDelta(), 0.05);  // אם הלשונית הייתה ברקע, לא לקפוץ קדימה
  const time = clock.elapsedTime;
  heroRect = hero.getBoundingClientRect();
  containerRect = container.getBoundingClientRect();
  const playful = view === 'playful';
  const onConveyor = view === 'about' && MOBILE_QUERY.matches;
  if (onConveyor && !REDUCE_MOTION) conveyorDistance += CONVEYOR.speed * dt;

  // העכבר (במחשב): על איזה אובייקט הוא עומד. בודקים בכל פריים, כי האובייקטים זזים גם כשהעכבר לא
  let hovered = null;
  if (pointerInside && !held && !turning) {
    hovered = objectAt(lastClient.x, lastClient.y);
    // עזיבה: האובייקט נשאר "תחת העכבר" עד שהעכבר מתרחק קצת מקו המתאר שלו (hoverKeep),
    // כדי שבתפר הוא לא ירעד בין גדול לרגיל. הכניסה להובר לא משתנה
    if (!hovered && lastHovered && nearOutline(lastHovered, lastClient.x - containerRect.left, lastClient.y - containerRect.top, MOTION.hoverKeep * scale)) {
      hovered = lastHovered;
    }
    // בתצוגה המשחקית הטקסט הוא הסמן (הסמן הרגיל מוסתר). ב-Classic View וב-About: יד פתוחה
    hero.style.cursor = !hovered ? '' : playful ? 'none' : 'grab';
  }
  lastHovered = hovered;
  const mouseHovered = hovered;
  // פוקוס מהמקלדת: האובייקט גדל כמו בהובר (אם העכבר לא על אובייקט אחר)
  if (!hovered && focusedItem) hovered = focusedItem;

  if (playful && !held) {
    if (pointerInside && mouseHovered) {
      labelByTouch = false;  // העכבר: הטקסט בנקודה של הסמן
      showLabel(mouseHovered);
    } else if (focusedItem) {
      labelByTouch = true;   // מקלדת: הטקסט מעל האובייקט (כמו בנגיעה באצבע)
      showLabel(focusedItem);
    } else if (pointerInside) {
      hideLabel();
    }
  }
  updateCursorImage();

  for (const item of OBJECTS) {
    const object = item.object;
    item.home.copy(heroToWorld(item.homeOnHero));

    // 1. ריחוף ועכבר (לא כשמבקשים פחות תנועה)
    let wave = 0;
    let sway = 0;
    if (!REDUCE_MOTION) {
      wave = Math.sin(time * MOTION.floatSpeed * Math.PI * 2 * 0.5 + item.floatPhase);
      sway = Math.sin(time * 0.37 + item.floatPhase * 2);

      const smooth = 1 - Math.exp(-MOTION.mouseSmooth * dt);
      item.mouseTilt.lerp(mouse.clone().multiplyScalar(1 / MOTION.weight), smooth);
    }

    let target;
    if (playful) {
      const mouseX = item.mouseTilt.x * MOTION.mouseShift;
      const mouseY = item.mouseTilt.y * MOTION.mouseShift;
      item.extra.set(mouseX, wave * MOTION.floatHeight + mouseY);

      // 2. תנועה: זריקה (מאטה בהדרגה) + נדידה איטית בחלל, שלא נעצרת אף פעם.
      // בזמן מעבר בין תצוגות האובייקט בדרך הביתה, אז עוד לא נודד
      if (item !== held && !item.travel) {
        item.offset.addScaledVector(item.velocity, dt);
        item.velocity.multiplyScalar(Math.exp(-MOTION.throwSlowdown * dt));

        if (!REDUCE_MOTION) {
          item.driftAngle += Math.sin(time * 0.3 + item.floatPhase) * MOTION.driftWander * dt;
          item.offset.x += Math.cos(item.driftAngle) * MOTION.driftSpeed * dt;
          item.offset.y += Math.sin(item.driftAngle) * MOTION.driftSpeed * dt;
        }
      }
      // 3. סיבוב: חוזר לזווית המנוחה
      springBack(item.spin, item.spinVelocity, dt, 'x');
      springBack(item.spin, item.spinVelocity, dt, 'y');

      // 4. "הרמה": האובייקט שהעכבר עליו או שמחזיקים מתקרב למסך (גדל).
      // ולחיצה קצרה שפותחת פרויקט: קטן קצת לרגע
      const liftTarget = liftFor(item, hovered, MOTION.liftWhenHeld);
      item.lift += (liftTarget - item.lift) * (1 - Math.exp(-liftSpeed(item, liftTarget, 10) * dt));

      // מחברים הכול למיקום ולזווית הסופיים
      target = {
        x: item.home.x + (item.offset.x + item.extra.x) * scale,
        y: item.home.y - (item.offset.y + item.extra.y) * scale,
        z: item.lift * scale,
        rx: item.tilt[0] + item.spin.x + item.mouseTilt.y * MOTION.mouseTilt,
        ry: item.tilt[1] + item.spin.y + item.mouseTilt.x * MOTION.mouseTilt + sway * MOTION.floatSway,
        rz: item.tilt[2] + wave * MOTION.floatTurn,
        size: item.playfulSize,
      };
    } else {
      // Classic View ו-About: במקום שלו, מרחף קלות. מסתובב כשנוגעים בו, ומתקרב כשהעכבר עליו
      springBack(item.spin, item.spinVelocity, dt, 'x');
      springBack(item.spin, item.spinVelocity, dt, 'y');
      const liftTarget = liftFor(item, hovered, IDLE.hoverLift);
      item.lift += (liftTarget - item.lift) * (1 - Math.exp(-liftSpeed(item, liftTarget, 8) * dt));

      let placeOnHero = item.calmPlaces[view];
      if (onConveyor) placeOnHero = conveyorPlace(item);
      else if (view === 'classic' && MOBILE_QUERY.matches) placeOnHero = classicSpacePlace(item);
      const place = heroToWorld(placeOnHero);
      const tilt = view === 'classic' ? item.classicTilt : item.tilt;  // ב-Classic View: ישר יותר
      target = {
        x: place.x,
        y: place.y + wave * IDLE.floatHeight * scale,
        z: item.lift * scale,
        rx: tilt[0] + item.spin.x + item.mouseTilt.y * IDLE.mouseTilt,
        ry: tilt[1] + item.spin.y + item.mouseTilt.x * IDLE.mouseTilt + sway * IDLE.floatSway,
        rz: tilt[2] + wave * IDLE.floatTurn,
        size: item.calmSizes[view],
      };
    }

    // בזמן מעבר בין תצוגות: בדרך מהמקום הקודם למקום החדש
    const pose = item.travel ? travel(item, target, dt) : target;
    item.pose = pose;
    object.position.set(pose.x, pose.y, pose.z);
    object.rotation.set(pose.rx, pose.ry, pose.rz);
    object.scale.setScalar(pose.size);
    measure(item);
  }

  // התנגשויות וקצוות (רק בתצוגה המשחקית, ורק לאובייקטים שכבר הגיעו).
  // חוזרים על זה כמה פעמים, כי הזזה של אחד יכולה לדחוף אחר
  if (playful) {
    const settled = OBJECTS.filter((item) => !item.travel);
    for (let round = 0; round < 3; round++) {
      for (let i = 0; i < settled.length; i++) {
        for (let j = i + 1; j < settled.length; j++) collide(settled[i], settled[j]);
      }
      for (const item of settled) keepInside(item);  // גם האובייקט שמחזיקים לא יוצא מהמסך
    }
  }

  placeLabel();  // הטקסט זז יחד עם האובייקט שלו

  // ה-euka tea צריך לדעת כמה זמן עבר, כדי להזיז את התה שבתוכו
  for (const item of OBJECTS) {
    if (item.object.userData.tick) item.object.userData.tick(dt);
  }

  renderer.render(scene, camera);

  // אחרי הציור הראשון: מודיעים שהאובייקטים מוכנים (page-ready.js מחכה לזה לפני שהוא מציג את הדף)
  if (!window.objectsReady) {
    window.objectsReady = true;
    window.dispatchEvent(new Event('objects-ready'));
  }

  requestAnimationFrame(update);
}

update();

// לוח הכיוונון לתנועה: כלי עבודה, לא חלק מהאתר.
// מוסתר. נפתח רק בכתובת שמסתיימת ב-?tune (למשל localhost:8000/?tune)
if (new URLSearchParams(location.search).has('tune')) {
  import('./motion-tuner.js').then(({ openTuner }) => openTuner(MOTION));
}
