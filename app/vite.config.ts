import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Actions supplies /hala/; local development works at the root.
  base: process.env.SITE_BASE_PATH || "/",
  plugins: [react(), {
    name: "language-entry-pages",
    apply: "build",
    closeBundle() {
      const output = resolve("dist");
      const source = readFileSync(resolve(output, "index.html"), "utf8");
      const locales = {
        zh: {"title":"HALA. 在塔特拉山成为牧羊人","description":"让群山的节奏取代日常的匆忙。探索塔特拉山的牧羊生活、传统与高山牧场。","locale":"zh_CN","noscript":"请启用 JavaScript，了解塔特拉山的牧羊生活。"},
        es: {"title":"HALA. Hazte pastor en los Tatras","description":"Cambia las prisas por el ritmo de la montaña. Descubre el pastoreo, la tradición y la vida en los pastos de los Tatras.","locale":"es_ES","noscript":"Activa JavaScript para descubrir el pastoreo en los Tatras."},
        hr: {"title":"HALA. Postani pastir u Tatrama","description":"Zamijeni svakodnevnu žurbu ritmom planina. Otkrij pastirstvo, tradiciju i život na planinskim pašnjacima Tatra.","locale":"hr_HR","noscript":"Uključi JavaScript kako bi upoznao pastirski život u Tatrama."},
        ro: {"title":"HALA. Devino cioban în Munții Tatra","description":"Schimbă graba de zi cu zi cu ritmul munților. Descoperă păstoritul, tradițiile și viața pe pășunile din Munții Tatra.","locale":"ro_RO","noscript":"Activează JavaScript ca să descoperi păstoritul în Munții Tatra."},
        cs: {"title":"HALA. Staň se pastýřem v Tatrách","description":"Vyměň každodenní spěch za rytmus hor. Objev pastevectví, tradice a život na tatranských horských pastvinách.","locale":"cs_CZ","noscript":"Zapni JavaScript a objev pastevectví v Tatrách."},
        hu: {"title":"HALA. Legyél pásztor a Tátrában","description":"Cseréld a hétköznapok rohanását a hegyek ritmusára. Fedezd fel a pásztoréletet, a hagyományokat és a tátrai hegyi legelők mindennapjait.","locale":"hu_HU","noscript":"Kapcsold be a JavaScriptet, hogy megismerhesd a tátrai pásztoréletet."},
        lt: {"title":"HALA. Tapk piemeniu Tatruose","description":"Iškeisk kasdienį skubėjimą į kalnų ritmą. Atrask piemenavimo amatą, tradicijas ir gyvenimą Tatrų kalnų ganyklose.","locale":"lt_LT","noscript":"Įjunk „JavaScript“, kad susipažintum su piemenų gyvenimu Tatruose."},
        fi: {"title":"HALA. Ryhdy paimeneksi Tatravuorilla","description":"Vaihda arjen kiire vuorten rytmiin. Tutustu paimenen työhön, perinteisiin ja elämään Tatran vuoristolaitumilla.","locale":"fi_FI","noscript":"Tutustu paimenen työhön Tatravuorilla ottamalla JavaScript käyttöön."},
        sv: {"title":"HALA. Bli herde i Tatrabergen","description":"Byt vardagens stress mot bergens rytm. Upptäck herdelivet, traditionerna och vardagen på Tatrabergens betesmarker.","locale":"sv_SE","noscript":"Aktivera JavaScript för att upptäcka herdelivet i Tatrabergen."},
        da: {"title":"HALA. Bliv hyrde i Tatrabjergene","description":"Byt hverdagens hastværk ud med bjergenes rytme. Oplev hyrdelivet, traditionerne og hverdagen på Tatrabjergenes græsgange.","locale":"da_DK","noscript":"Aktivér JavaScript for at opleve hyrdelivet i Tatrabjergene."},
        de: {"title":"HALA. Werde Schäfer in der Tatra","description":"Tausch die Hektik gegen den Rhythmus der Berge. Entdecke die Schäferei, ihre Traditionen und das Leben auf den Bergweiden der Tatra.","locale":"de_DE","noscript":"Aktiviere JavaScript, um die Schäferei in der Tatra zu entdecken."},
        ru: {"title":"HALA. Станьте пастухом в Татрах","description":"Смените спешку на ритм гор. Откройте для себя пастушье ремесло, традиции и жизнь на горных пастбищах Татр.","locale":"ru_RU","noscript":"Включите JavaScript, чтобы узнать о пастушьем ремесле в Татрах."},
        pt: {"title":"HALA. Torne-se pastor nos Tatras","description":"Troque a pressa pelo ritmo das montanhas. Descubra o pastoreio, a tradição e a vida nas pastagens dos Tatras.","locale":"pt_PT","noscript":"Ative o JavaScript para descobrir o pastoreio nos Tatras."},
        en: {title: "HALA. Become a shepherd in the Tatras", description: "Trade the daily rush for the rhythm of the mountains. Discover shepherding, tradition and life in the Tatra pastures.", locale: "en_GB", noscript: "Enable JavaScript to discover shepherding in the Tatras."},
        fr: {title: "HALA. Devenez berger dans les Tatras", description: "Remplacez l’agitation du quotidien par le rythme des montagnes. Découvrez le pastoralisme, les traditions et la vie dans les alpages des Tatras.", locale: "fr_FR", noscript: "Activez JavaScript pour découvrir le pastoralisme dans les Tatras."}
      };
      for (const [language, meta] of Object.entries(locales)) {
        const document = source.replace('<html lang="pl">', `<html lang="${language === "zh" ? "zh-Hans" : language === "pt" ? "pt-PT" : language}">`)
          .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
          .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*"/g, `$1${meta.title}"`)
          .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g, `$1${meta.description}"`)
          .replace('content="pl_PL"', `content="${meta.locale}"`)
          .replace(/(rel="canonical" href="|property="og:url" content=")https:\/\/tomaszjader.github.io\/hala\//g, `$1https://tomaszjader.github.io/hala/${language}/`)
          .replace(/<noscript>.*?<\/noscript>/, `<noscript>${meta.noscript}</noscript>`);
        mkdirSync(resolve(output, language), {recursive: true});
        writeFileSync(resolve(output, language, "index.html"), document);
      }
    }
  }],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
