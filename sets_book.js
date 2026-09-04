/* sets/ 의 회차 파일을 모아 하나로 — 이 파일만 커밋한다(내용은 없다).
   평문 회차는 sets/ 안에 있고 .gitignore 대상이다.
   배포되는 것은 build_lock.py 가 굽는 sets.enc / enc/*.enc 뿐이다. */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, 'sets');
if (!fs.existsSync(D)) { module.exports = []; }
else {
  // 모의고사(m01~) 를 앞, 기출문제(g01~) 를 뒤로 — 화면에 나오는 차례와 같게.
  const files = fs.readdirSync(D).filter(f => f.endsWith('.js'));
  const rank = f => (f[0] === 'm' ? 0 : 1) + '' + f;
  module.exports = files.sort((a, b) => rank(a) < rank(b) ? -1 : 1)
                        .map(f => require(path.join(D, f)));
}
