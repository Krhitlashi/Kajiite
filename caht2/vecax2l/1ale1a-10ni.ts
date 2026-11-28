// ≺⧼ ſᶘᴜ j͐ʃɔ ſᶘᴜ ʌ ſᶘɔⅎ }ʃꞇ 📃 ⧽≻

import { gkAlIpa, ipaAlGawe } from "../../kanta/gawe/bole-s2kanta.js";

const HAK6H6: [ string, string ][] = [
  [ "vepaqNomo0", "ꞁȷ̀ᴜƣ̋ ꞁȷ̀ꞇ ŋᷠᴜ }ʃɹ" ],
  [ "vepaqNomo1", "ſɭᴜ ſןɹ" ],
  [ "vepaqNomo15", "j͐ʃᴜ ŋᷠɹⰱ" ],
  [ "vepaqNomo22", "ſɟᴜ ſᶘɔ ɭl̀ɹȝ" ],
  [ "vepaqHunaqTuro", "ſןᴜȝ ᶅſw ſɭɹ" ],
  [ "vepaqNomo33", "ſɭᴜ ſɭˬᴜ j͑ʃɔ ı],ᴜƴ" ],
];

for ( const [ ksaka, gawekiif ] of HAK6H6 ) {
  const ipa = gkAlIpa(gawekiif);
  console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ${ksaka} gk="${gawekiif}" ipa="${ipa}"`);
  for ( const s2t2bakano of [ "eo", "en", "ja", "km" ] )
    console.log(`   ( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ${s2t2bakano} ${ipaAlGawe(ipa, s2t2bakano)}`);
}
