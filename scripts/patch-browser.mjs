// patch-browser.mjs — npm ci 뒤에 저절로 실행됨(package.json 의 postinstall)
// (2026-12-26) 구글·카카오 로그인 창이 안 뜨던 것(버튼을 누르면 "진행 중…"에서 멈춤 → 다시 누르면 "로그인하지 못했어요")
//   Browser 플러그인의 전체 화면은 Capacitor 7 의 bridge.presentVC 가 새 UIWindow 를 만들어 거기에 띄우는데,
//   이 앱은 UIScene 방식(SceneDelegate · Xcode 27 필수)이라 씬에 붙지 않은 창은 화면에 나오지 않음
//   → 새 창을 만들지 않고 앱 화면(bridge.viewController) 위에 바로 띄움. 닫기(dismissVC)는 원래 코드가 그대로 처리
// Capacitor 8 로 올리면 이 파일과 postinstall 을 지워도 되는지 확인할 것
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const F = path.join(ROOT, 'node_modules/@capacitor/browser/ios/Sources/BrowserPlugin/BrowserPlugin.swift');
const FROM = 'self?.bridge?.presentVC(viewController, animated: true';
const TO = 'self?.bridge?.viewController?.present(viewController, animated: true';

const s = fs.readFileSync(F, 'utf8');
if (s.includes(TO)) {
  console.log('[patch-browser] 이미 고쳐져 있음');
} else if (s.split(FROM).length === 2) {
  fs.writeFileSync(F, s.replace(FROM, TO));
  console.log('[patch-browser] 로그인 창을 앱 화면 위에 바로 띄우도록 고침');
} else {
  // 플러그인 코드가 바뀜 — 로그인이 안 되는 앱이 조용히 만들어지지 않게 빌드를 멈춤
  console.error('[patch-browser] ❌ BrowserPlugin.swift 에서 고칠 곳을 못 찾음 — @capacitor/browser 버전을 확인하세요');
  process.exit(1);
}
