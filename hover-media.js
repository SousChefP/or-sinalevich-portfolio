// ==========================================
// ניסוי: הובר על אובייקט ב-Classic View מראה בתוכו את הדימוי הראשון מעמוד הפרויקט
// (סרטון או תמונה), בצורה של האובייקט, כמו מאסק.
// איך: מעל כל חלק של האובייקט מצוירת "שכבה" באותה צורה בדיוק, שבמקום הצבע שלה יש את הדימוי.
// הדימוי ממלא את המלבן של האובייקט על המסך (כמו object-fit: cover), כך שהוא נראה שטוח בתוך הצורה.
// השכבה מופיעה ונעלמת בהדרגה. הדימוי נטען רק בהובר הראשון
// ==========================================

import * as THREE from 'three';

const FADE_SPEED = 10;  // כמה מהר המאסק מופיע ונעלם (יותר = מהר יותר)

// השכבה: מציירת את הדימוי לפי המקום על המסך (gl_FragCoord), ולא לפי פני האובייקט
const VERTEX_SHADER = `
  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D map;
  uniform vec4 box;            // המלבן של האובייקט על המסך: x, y, רוחב, גובה (בפיקסלים של הציור)
  uniform float imageAspect;   // רוחב חלקי גובה של הדימוי
  uniform float opacity;

  void main() {
    vec2 uv = (gl_FragCoord.xy - box.xy) / box.zw;
    // cover: הדימוי ממלא את המלבן, והעודף נחתך באמצע
    float boxAspect = box.z / box.w;
    vec2 fit = boxAspect > imageAspect ? vec2(1.0, imageAspect / boxAspect) : vec2(boxAspect / imageAspect, 1.0);
    uv = (uv - 0.5) * fit + 0.5;
    gl_FragColor = vec4(texture2D(map, uv).rgb, opacity);
    #include <colorspace_fragment>
  }
`;

// טוען את הדימוי: סרטון (mp4) או תמונה. מחזיר טקסטורה ואת היחס שלה, כשהם מוכנים
function loadMedia(url, onReady) {
  if (url.endsWith('.mp4')) {
    const video = document.createElement('video');
    video.src = url;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.addEventListener('loadeddata', () => {
      const texture = new THREE.VideoTexture(video);
      texture.colorSpace = THREE.SRGBColorSpace;
      onReady(texture, video.videoWidth / video.videoHeight, video);
    }, { once: true });
    video.load();
  } else {
    new THREE.TextureLoader().load(url, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      onReady(texture, texture.image.width / texture.image.height, null);
    });
  }
}

// מוסיף לאובייקט את השכבה של הדימוי. מחזיר update(shouldShow, dt, camera, renderer) לכל פריים
export function addHoverMedia(object, mediaUrl) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      map: { value: null },
      box: { value: new THREE.Vector4(0, 0, 1, 1) },
      imageAspect: { value: 1 },
      opacity: { value: 0 },
    },
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    // השכבה באותו מקום בדיוק כמו האובייקט: דוחפים אותה טיפה קדימה כדי שתמיד תצויר מעליו
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  // שכבה מעל כל חלק של האובייקט (אותה צורה, אותו מקום)
  const parts = [];
  object.traverse((child) => { if (child.isMesh) parts.push(child); });
  const layers = parts.map((part) => {
    const layer = new THREE.Mesh(part.geometry, material);
    layer.visible = false;
    layer.raycast = () => {};  // לא משפיע על "על איזה אובייקט העכבר"
    part.add(layer);
    return layer;
  });

  let amount = 0;          // 0: מוסתר, 1: הדימוי מלא
  let state = 'idle';      // idle → loading → ready
  let video = null;
  const bounds = new THREE.Box3();
  const corner = new THREE.Vector3();
  const bufferSize = new THREE.Vector2();

  // המלבן של האובייקט על המסך, בפיקסלים של הציור (מלמטה למעלה, כמו gl_FragCoord)
  function measureBox(camera, renderer) {
    object.updateMatrixWorld(true);
    bounds.makeEmpty();
    for (const part of parts) bounds.expandByObject(part);
    renderer.getDrawingBufferSize(bufferSize);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (let i = 0; i < 8; i++) {
      corner.set(i & 1 ? bounds.max.x : bounds.min.x, i & 2 ? bounds.max.y : bounds.min.y, i & 4 ? bounds.max.z : bounds.min.z);
      corner.project(camera);
      const x = (corner.x * 0.5 + 0.5) * bufferSize.x;
      const y = (corner.y * 0.5 + 0.5) * bufferSize.y;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    material.uniforms.box.value.set(minX, minY, Math.max(1, maxX - minX), Math.max(1, maxY - minY));
  }

  return function update(shouldShow, dt, camera, renderer) {
    // הובר ראשון: מתחילים לטעון
    if (shouldShow && state === 'idle') {
      state = 'loading';
      loadMedia(mediaUrl, (texture, aspect, loadedVideo) => {
        material.uniforms.map.value = texture;
        material.uniforms.imageAspect.value = aspect;
        video = loadedVideo;
        state = 'ready';
      });
    }

    const target = shouldShow && state === 'ready' ? 1 : 0;
    amount += (target - amount) * (1 - Math.exp(-FADE_SPEED * dt));
    if (target === 0 && amount < 0.01) amount = 0;

    // סרטון: מתנגן רק כשרואים אותו
    if (video) {
      if (amount > 0 && video.paused) video.play().catch(() => {});
      if (amount === 0 && !video.paused) video.pause();
    }

    const visible = amount > 0;
    for (const layer of layers) layer.visible = visible;
    if (!visible) return;
    material.uniforms.opacity.value = amount;
    measureBox(camera, renderer);
  };
}
