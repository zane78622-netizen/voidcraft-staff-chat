// Text copied from the "VoidCraft RULES 2026" spreadsheet; regenerate rather than hand-editing rule wording.
export type RuleLine = { text: string; sanction: boolean };
export type RuleBlock =
  | { kind: "heading"; text: string }
  | { kind: "note"; text: string }
  | { kind: "rule"; num: string; lines: RuleLine[] };
export type RuleCategory = {
  slug: string;
  name: string;
  description: string;
  audience: "jucatori" | "staff";
  ruleCount: number;
  blocks: RuleBlock[];
};

export const ruleCategories: RuleCategory[] = [
  {
    "slug": "global",
    "name": "Global",
    "description": "Regulile de bază, valabile pe toate secțiunile serverului.",
    "audience": "jucatori",
    "ruleCount": 39,
    "blocks": [
      {
        "kind": "heading",
        "text": "I. Comportament"
      },
      {
        "kind": "rule",
        "num": "1",
        "lines": [
          {
            "text": "Este strict interzisă impersonarea tuturor membrilor, atât a jucătorilor, cât și a STAFF-ului.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN PERMANENT GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "2",
        "lines": [
          {
            "text": "Este strict interzisă deținerea unui skin / nume obscen și refuzul de a le schimba.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN PERMANENT GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "3",
        "lines": [
          {
            "text": "Este strict interzisă partajarea de informații despre alți jucători, în special a celor personale.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN PERMANENT GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "4",
        "lines": [
          {
            "text": "Trebuie să respectați STAFF-ul la fel cum și STAFF-ul vă respectă pe voi, nu se tolerează toxicitatea și lipsa de bun simț.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [ MUTE 3 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "5",
        "lines": [
          {
            "text": "Afacerile cu bani sau alte bunuri reale pe server sunt strict interzise.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN PERMANENT GLOBAL ], cat a comerciatorului, cat si a cumparatorului.",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6",
        "lines": [
          {
            "text": "Sunt strict interzise orice tip de Hacked Clients, distribuirea directă a Hacked Clients-urilor, refuzul unui PC-Check cerut de catre o persoana cu functia de PC-Checker sau stergerea fisierelor inainte de control.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN 14 ZILE GLOBAL / BAN PERMANENT GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6.1",
        "lines": [
          {
            "text": "Hack găsit la control în primele 7 zile de la utilizare.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN 7 ZILE GLOBAL / BAN PERMANENT GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6.2",
        "lines": [
          {
            "text": "Recunoasterea utilizarii oricarui hacked client va fii sanctionata cu [ BAN 3 ZILE GLOBAL ] la prima abatere, [ BAN 7 ZILE GLOBAL ] la a 2-a abatere, [ BAN PERMANENT GLOBAL ] la a 3-a abatere.. In cazul in care se suspecteaza abuzarea acestei reguli, fiecare PC-Checker are dreptul sa continue PC Checking-ul, indiferent daca recunoasteti utilizarea hacked client-ului.",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6.3",
        "lines": [
          {
            "text": "Dacă aveți ban pentru activ pe minim 2 conturi și încercați să intrați pe al 3-lea, acesta va primi ban permanent pe motiv de ban avoid.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN PERMANENT GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6.4",
        "lines": [
          {
            "text": "Refuzul de a te prezenta la cererea unui PC-Checker la un control de tip PCC prin diferite metode de a amâna sau anula controlul, se sancționează cu [Ban Global 14d] la prima abatere, [Ban Global 32d] la a 2-a abatere și [Ban Global Permanent] la a 3-a abatere.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN GLOBAL PROGRESIV ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "7",
        "lines": [
          {
            "text": "Sunt interzise clientele modificate de genul X-Ray / FreeCam, Auto-Clicker / Macro, etc.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ BAN 7 ZILE SECȚIONAL / BAN PERMANENT SECȚIONAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "8",
        "lines": [
          {
            "text": "Abuzul de exploit-uri sau bug-uri este STRICT INTERZIS.",
            "sanction": false
          },
          {
            "text": "– Dacă exploit-ul sau bug-ul nu oferă niciun avantaj concret, se aplică [ BAN 7 ZILE]",
            "sanction": false
          },
          {
            "text": "– Dacă acesta oferă un avantaj sau beneficiu (ex: iteme, bani, rank etc.), se aplică [ BAN PERMANENT SECTIONAL + WIPE COMPLET AL CONTULUI ] (inventar, case, bani, grade, permisiuni etc.).",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "9",
        "lines": [
          {
            "text": "Tentativele de SCAM sunt STRICT INTERZISE.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ BAN 3 ZILE GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "10",
        "lines": [
          {
            "text": "TROLLING-ul este STRICT INTERZIS.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ BAN SECȚIONAL 1 ZI ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "11",
        "lines": [
          {
            "text": "Reclama de orice tip este STRICT INTERZISĂ.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ AV / BAN 14 ZILE SECTIONAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "12",
        "lines": [
          {
            "text": "Dovezile pentru reclamații au valabilitate de maxim 48h, dacă se depășește acest termen, acestea nu vor fi luate în considerare. Dovada trebuie să cuprindă o poză Full Screen în care să se vadă: chat-ul și scoreboard-ul pentru a se vedea ziua și ora.",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "13",
        "lines": [
          {
            "text": "Folosirea comenzilor [ /helpop ] într-un mod inutil, înafară de a raporta jucătorii care folosesc hack-uri sau încalcă regulamentul este strict interzisă.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ AV / WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "14",
        "lines": [
          {
            "text": "În cazul în care nu există STAFF pe secțiune și se încalcă regulamentul sau în cazul în care se depune o reclamație, sancțiunile vor fii DUBLE.",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "15",
        "lines": [
          {
            "text": "Șantajul este STRICT INTERZIS.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ BAN PERMANENT SECȚIONAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "16",
        "lines": [
          {
            "text": "Nu este permis să aveți mai mult de 3 conturi conectate simultan (per IP, dispozitiv). Același lucru se aplică și pentru conturile conectate de pe un alt IP.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN 7 ZILE GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "17",
        "lines": [
          {
            "text": "În cazul în care deschideți tickete pentru a sesiza faptul că ați pierdut anumite bunuri din cauza serverului și în urma verificărilor se constată faptul că aceste bunuri au fost pierdute din cauza voastră, veți fi sancționați.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ BAN 3 ZILE SECȚIONAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "18",
        "lines": [
          {
            "text": "Limbajul vulgar la adresa serverului este strict interzis.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [ MUTE 24 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "19",
        "lines": [
          {
            "text": "Folosirea comenzii /nick într-un mod abuziv, pentru a impersona alți jucători sau membri ai staff-ului, ori utilizarea unor nickname-uri indecente (ex: rasism, homofobie, ideologii extremiste) este strict interzisă.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🔍 [ AV / MODIFICARE FORȚATĂ / WARN / RESTRICȚIONAREA ACCESULUI ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "20",
        "lines": [
          {
            "text": "Este strict interzisă falsificarea, modificarea, ascunderea sau fabricarea de dovezi (imagini, videoclipuri, mesaje, loguri etc.) cu scopul de a induce în eroare staff-ul sau de a obține avantaje nejustificate.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ BAN PERMANENT SECȚIONAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "21",
        "lines": [
          {
            "text": "Regulile încălcate în mod repetitiv (la latitudinea Managerului / Administrației) pot duce la sancțiuni precum MUTE PERMANENT / BAN TEMPORAR SECTIONAL / BAN PERMANENT SECTIONAL sau chiar BAN PERMANENT GLOBAL, în funcție de gravitatea situației.",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "22",
        "lines": [
          {
            "text": "Staff-ul nu răspunde pentru conturile / itemele furate sau pierdute. Este responsabilitatea fiecărui utilizator să își protejeze contul & itemele!",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "23",
        "lines": [
          {
            "text": "Tranzacționarea de conturi este STRICT INTERZISĂ.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN PERMANENT GLOBAL PENTRU COMERCIATOR ȘI COMERCIANT ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "heading",
        "text": "II. Regulament Chat"
      },
      {
        "kind": "rule",
        "num": "1",
        "lines": [
          {
            "text": "Este interzis să cerșiți iteme sau favoruri de orice fel membrilor STAFF.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [ AV / MUTE 10 MINUTE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "2",
        "lines": [
          {
            "text": "Este strict interzis să divulgați membrii STAFF aflați pe vanish.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "3",
        "lines": [
          {
            "text": "Este strict interzisă orice forma de limbaj obscen / jignire pentru itemele puse pe chat, sign-uri, fiind incluse numele, conținutul sau orice alta metoda.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "4",
        "lines": [
          {
            "text": "Orice formă de lipsă de respect precum jignirile, insultele sau înjurăturile vor fi sancționate.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [ MUTE 30 MINUTE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "5",
        "lines": [
          {
            "text": "Orice formă de discriminare, inclusiv homofobia, rasismul și ideologiile extremiste precum nazismul, este strict interzisă.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [ MUTE 60 MINUTE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6",
        "lines": [
          {
            "text": "Este interzisă ocuparea abuzivă a chat-ului, cunoscută și sub numele de SPAM, prelungirile și / sau scrierea a doua sau mai multe cuvinte cu CAPS este STRICT INTERZISĂ! Prelungirea sau folosirea a mai multor caractere (SPAM sau CAPS), care duc la ocuparea a mai multor rânduri în chat, duce la dublarea sanctiunii.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [AV / MUTE 15 MINUTE / MUTE 30 MINUTE]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "7",
        "lines": [
          {
            "text": "Limbajul cenzurat este STRICT INTERZIS.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [MUTE 30 MINUTE]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "8",
        "lines": [
          {
            "text": "Toxicitatea este STRICT INTERZISĂ! (exemplu: ez, noob, slab, run, weak, dog, etc).",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [AV / MUTE 30 MINUTE]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "9",
        "lines": [
          {
            "text": "Nu este permisă instigarea la ceartă, amenințări sau abuzul verbal. (Instigarea la ură sau violență împotriva unei persoane, atacuri împotriva altor jucători, amenințări cu violență fizică, hărțuire sau intimidare.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [ AV / MUTE 45 MIN]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "10",
        "lines": [
          {
            "text": "Nu este permis să folosiți comanda [ /dc ] în mod abuziv, totodată aveți OBLIGAȚIA de a respecta toate punctele ulterioare atâta timp cât folosiți Donor Chat-ul.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🔍 [AV / RESTRICTIONARE ACCES DONOR CHAT]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "11",
        "lines": [
          {
            "text": "Pe acest server comunicarea este permisă exclusiv doar în limba română și limba engleză.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 💬 [ AV / MUTE 48 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "12",
        "lines": [
          {
            "text": "Îndemnarea jucătorilor cu privire la încălcarea regulamentului este STRICT INTERZISĂ.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "heading",
        "text": "Termeni"
      },
      {
        "kind": "note",
        "text": "[ SPAM ] - În contextul jocului Minecraft, spam-ul pe chat se referă la trimiterea excesivă, repetitivă sau deranjantă de mesaje în fereastra de chat a jocului.  Exemple de spam pe chat în Minecraft:  Repetarea aceluiași mesaj de mai multe ori la rând (cine da iteme?, cine da iteme?, cine da iteme?...), trimiterea rapidă a multor mesaje fără rost (asdfasdf, 123456, lololol etc.);"
      },
      {
        "kind": "note",
        "text": "[ BAN PERMANENT ] - Îți interzice permanent accesul pe server/secțiune;"
      },
      {
        "kind": "note",
        "text": "[ BAN TEMPORAR ] - Îți este restricționat accesul pe o anumită perioadă de timp"
      },
      {
        "kind": "note",
        "text": "[ MUTE ] - Îți este restricționat accesul de a mai vorbi pe chat-ul serverului pe o anumită perioadă de timp;"
      },
      {
        "kind": "note",
        "text": "[ WARN ] - Dacă acumulezi 3 avertismente, accesul pe secțiune îți va fi restricționat pe o perioadă de 7 zile, un warn expiră în termen 7 de zile;"
      },
      {
        "kind": "note",
        "text": "[ RESTRICTIONARE ACCES ] - Accesul la o anumită comandă îți va fii revocat pe o perioadă determinată sau nedeterminată, în funcție de decizia membrului STAFF și de gravitatea situației."
      },
      {
        "kind": "note",
        "text": "➡️ La 3 WARN-URI = 🔒 BAN 3 ZILE !"
      },
      {
        "kind": "heading",
        "text": "⚠️ ATENȚIE!"
      },
      {
        "kind": "note",
        "text": "📜 Regulamentul este obligatoriu pentru toți jucătorii."
      },
      {
        "kind": "note",
        "text": "🛡️ STAFF-ul își rezervă dreptul de a modifica regulile în funcție de situațiile de pe server."
      }
    ]
  },
  {
    "slug": "boxpvp",
    "name": "BoxPvP",
    "description": "Teaming, kill-farming, clanuri și restul regulilor din arenă.",
    "audience": "jucatori",
    "ruleCount": 10,
    "blocks": [
      {
        "kind": "rule",
        "num": "1",
        "lines": [
          {
            "text": "🤝  Teaming",
            "sanction": false
          },
          {
            "text": "În arenă cat si la arena KOTH, team-ul este de maxim 4 persoane si o alianta, trecerea limitei duce la sancționarea tuturor vinovaților.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ WARN 7 ZILE / BAN 3 ZILE/ BAN PERMANENT]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "2",
        "lines": [
          {
            "text": "❌️ Farming de Kill-uri & Boost de statistici",
            "sanction": false
          },
          {
            "text": "Este INTERZIS Kill-farming-ul & Boost-ul de statistici, omorârea repetitivă și convenită a unui alt jucător sau a propriilor conturi secundare pentru a-ți crește artificial rata K/D, punctele de PvP, banii, nivelul în BattlePass sau poziția în topurile serverului.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN 31 ZILE + CLEAR TOP, QUESTS / BAN 7 ZILE + CLEAR INVENTORY + CLEAR TOP, QUESTS ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "3",
        "lines": [
          {
            "text": "📗  La intrebarea ,,Ai citit regulamentul?'' din aplicația staff, raspunsul corect este ,,VCBOXPVP''.",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "4",
        "lines": [
          {
            "text": "🔍 CLANURI CU NUME OBSCENE",
            "sanction": false
          },
          {
            "text": "Este STRICT INTERZIS să creați si sa detiniti clan-uri cu nume obscene sau să impersonati alte clan-uri.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ BAN 3 ZILE al owner-ului + DELETE CLAN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "5",
        "lines": [
          {
            "text": "🔴  Este STRICT INTERZISĂ crearea unor expresii / nume jignitoare de orice natura pe /ah , chat, armura/unelte, etc.",
            "sanction": false
          },
          {
            "text": "Sanctiune: 💀 [ WARN 7 ZILE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6",
        "lines": [
          {
            "text": "💡  Folosirea a oricaror avantaje față de alți jucatori precum minimap de tip unde poți vedea jucătorii, x-ray, auto clicker, hacks, etc este STRICT INTERZIS!",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ BAN 24 ORE / BAN 7 ZILE / BAN PERMANENT ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "7",
        "lines": [
          {
            "text": "📑 Transferul de iteme de pe un cont pe altul înainte de BAN este INTERZIS.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚷 [ BAN 14 ZILE + CLEAR inventory pe ambele conturi ] atat pe contul principal, cat si pe cel unde urmeaza sa se transfere itemele.",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "8",
        "lines": [
          {
            "text": "Este INTERZIS să campezi kill-uri la mine, cât și la spawn sau de a da target pe un anumit jucator din diferite motive.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 📛 [ BAN 24 ORE / BAN 3 ZILE / BAN 7 ZILE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "9",
        "lines": [
          {
            "text": "🏴‍☠️ Este INTERZIS sa platiti \"taxa de protectie\" sau sa aveti TARGET permanent pe un jucator sau membru staff.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 📛 [ WARN 31 ZILE / BAN 48 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "10",
        "lines": [
          {
            "text": "🌀 Orice tip de HATE la adresa sectiunii nu este permisa.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⚡ [ MUTE 12 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "note",
        "text": "➡️ La 3 WARN-URI = 🔒 BAN 7 ZILE !"
      },
      {
        "kind": "heading",
        "text": "Termeni"
      },
      {
        "kind": "note",
        "text": "AV - Atenționare scrisă/verbală."
      },
      {
        "kind": "note",
        "text": "WARN - Avertizare sub forma de sanctiune, un warn dureaza in medie 7 zile."
      },
      {
        "kind": "note",
        "text": "BAN - Interzicerea accesului pe server pe un anumit termen."
      },
      {
        "kind": "note",
        "text": "MUTE - Interzicerea accesului de a scrie sau trimite mesaje pe chat."
      },
      {
        "kind": "heading",
        "text": "⚠️ ATENȚIE!"
      },
      {
        "kind": "note",
        "text": "📜 Regulamentul este obligatoriu pentru toți membrii comunitatii."
      },
      {
        "kind": "note",
        "text": "🛡️ Administratia sectiunii își rezervă dreptul de a modifica regulile în funcție de situațiile de pe server."
      }
    ]
  },
  {
    "slug": "survival-earth",
    "name": "Survival Earth",
    "description": "Grief, trap kill, protecții și TPA pe Survival Earth.",
    "audience": "jucatori",
    "ruleCount": 11,
    "blocks": [
      {
        "kind": "rule",
        "num": "1",
        "lines": [
          {
            "text": "🌍 GRIEF ÎN AFARA PROTECȚIILOR",
            "sanction": false
          },
          {
            "text": "Este interzis să faci orice fel de GRIEF pe protecția unui jucător sau în apropierea acesteia (30 block-uri distanță). Exemple: lavă, apă, TNT, Endemite etc.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "2",
        "lines": [
          {
            "text": "⚠️ TRAP KILL",
            "sanction": false
          },
          {
            "text": "Este interzis să faci TRAP KILL (să atragi jucători într-o zonă fără ieșire, cu sau fără /tpahere). Dacă jucătorul teleportat provoacă alți jucători, ambii vor primi jail. (L)",
            "sanction": false
          },
          {
            "text": "Excepție: /warp PvPArena (IN CAZUL IN CARE NU EXISTA PE DOVADA MOMENTUL TPA ULUI, PLAYER-UL CARE FACE TRAP KILL VA FI SANCTIONAT CU WARN)",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ BAN 3 ZILE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "3",
        "lines": [
          {
            "text": "🏠 SETARE HOME ABUZIV",
            "sanction": false
          },
          {
            "text": "Este interzis să setezi /sethome lângă casa altui jucător fără permisiunea acestuia sau să construiești cu scopul de a-l campa.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ WARN  ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "4",
        "lines": [
          {
            "text": "🎣 ABUZ UNDIȚĂ",
            "sanction": false
          },
          {
            "text": "Este strict interzis să trageți jucători din zona de protecție cu undița pentru a le lua loot-ul.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ BAN – 3 ZILE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "5",
        "lines": [
          {
            "text": "🛑 CAMPING",
            "sanction": false
          },
          {
            "text": "Dacă un jucător îți cere să pleci, trebuie să te îndepărtezi la 50 block-uri distanță. Dacă te întorci după ce ai fost teleportat la spawn, primești WARN.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6",
        "lines": [
          {
            "text": "🔒 TPA KILL",
            "sanction": false
          },
          {
            "text": "Este interzis să faci TPA KILL (să abuzezi de /tpa sau /tpahere pentru a omorî jucători). Dacă jucătorul teleportat provoacă alți jucători, ambii primesc ban.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ BAN 3 ZILE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "7",
        "lines": [
          {
            "text": "🎯 CONFIRMAREA CITIRII RECULAMENTULUI",
            "sanction": false
          },
          {
            "text": "La întrebarea „Ai citit regulamentul?”, trebuie să răspunzi cu \"SARPILII\".",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "8",
        "lines": [
          {
            "text": "🏠 CONSTRUCTII INDECENTE",
            "sanction": false
          },
          {
            "text": "Este interzis să construiești orice construcție indecentă.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "9",
        "lines": [
          {
            "text": "🔒 CLANURI CU NUME OBSCENE",
            "sanction": false
          },
          {
            "text": "Este interzis să creezi clanuri cu nume obscene sau să faci impersonare clan.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "10",
        "lines": [
          {
            "text": "🌍 TENTATIVE DE TPA/TRAP KILL",
            "sanction": false
          },
          {
            "text": "Orice tentativă de TPA/TRAP Kill va fi sancționată, iar toți participanții vor fi pedepsiți.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "11",
        "lines": [
          {
            "text": "🏠 PROTECTII APROPIATE",
            "sanction": false
          },
          {
            "text": "Nu ai voie să pui protecții lângă ale altor jucători fără permisiune (minim 30 block-uri distanță).",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "note",
        "text": "➡️ La 3 WARN-URI = 🔒 BAN 7 ZILE !"
      },
      {
        "kind": "heading",
        "text": "Termeni"
      },
      {
        "kind": "note",
        "text": "AV - Atenționare scrisă/verbală."
      },
      {
        "kind": "note",
        "text": "WARN - Avertizare sub forma de sanctiune, un warn dureaza 7 zile."
      },
      {
        "kind": "note",
        "text": "BAN - Interzicerea accesului pe server pe un termen."
      },
      {
        "kind": "note",
        "text": "MUTE - Interzicerea accesului de a scrie/vorbi sau trimite mesaje pe chat sau voice."
      },
      {
        "kind": "heading",
        "text": "⚠️ ATENȚIE!"
      },
      {
        "kind": "note",
        "text": "📜 Regulamentul este obligatoriu pentru toți membrii."
      },
      {
        "kind": "note",
        "text": "🛡️ STAFF-ul își rezervă dreptul de a modifica regulile în funcție de situațiile de pe server."
      }
    ]
  },
  {
    "slug": "discord",
    "name": "Discord",
    "description": "Limbaj, spam, voice și comportament pe serverul de Discord.",
    "audience": "jucatori",
    "ruleCount": 17,
    "blocks": [
      {
        "kind": "rule",
        "num": "1",
        "lines": [
          {
            "text": "🗣️ LIMBAJ",
            "sanction": false
          },
          {
            "text": "Orice limbaj licențios care nu-și are locul va fi sancționat. Sunt incluse înjurăturile, jignirile și glumele care au scopul de a înjosi pe cineva. Regula se aplică și glumelor adresate prietenilor, în cazul în care acestea încalcă măsura. Mesajele respective vor fi sancționate în baza gravității acestora.",
            "sanction": false
          },
          {
            "text": "Comentariile rasiste, homofobe, discriminatorii, ideologii interzise/ extremiste sunt strict interzise și vor fi sancționate fără drept la contestare.",
            "sanction": false
          },
          {
            "text": "Sancțiune limbaj: ⛔ [ AV / MUTE 30m - 1h ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "2",
        "lines": [
          {
            "text": "🗣️ TOXICITATE",
            "sanction": false
          },
          {
            "text": "Mesajele și comportamentul toxic cu scopul de a radiculiza sau a lua în derâdere alți membri sunt strict interzise. Serverul nu acceptă persoane cu comportament superior și hărțuirea de orice formă in format text sau poze.",
            "sanction": false
          },
          {
            "text": "Construim un spațiu sigur și prietenos pentru toată lumea.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ AV / MUTE 90m - 2h ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "3",
        "lines": [
          {
            "text": "😂 TROLLING",
            "sanction": false
          },
          {
            "text": "Mesajele cu glume sau replici care au scopul intenționat de a deranja, lua în derâdere sau ridiculiza membrii și staff-ul comunității vor fi sancționate, pentru a păstra un mediu respectuos și plăcut pentru toți.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ AV / MUTE 30m - 1 ORĂ ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "4",
        "lines": [
          {
            "text": "💬 PRELUNGIRI & ABUZ DE CAPS LOCK",
            "sanction": false
          },
          {
            "text": "Folosirea excesivă a caracterelor pentru a atrage atenția cuiva sau a încurca descifrarea mesajelor este deranjantă și interzisă.",
            "sanction": false
          },
          {
            "text": "(Ex: ,,CEEEEE MAI faceeeețiiiii????!\")",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ AV / MUTE 20m ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "5",
        "lines": [
          {
            "text": "🚨 NERESPECTARE STAFF",
            "sanction": false
          },
          {
            "text": "Respectul față de staff nu este aleatoriu, ci face parte din regulile serverului. Atât timp cât aceștia monitorizează lipsa de respect în cazul membrilor, sunteți și voi obligați la randul vostru să vă adresați cu respect în discuțiile cu ei atât pe tickete cât și pe canelele generale.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ AV / MUTE 2 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6",
        "lines": [
          {
            "text": "💬 OFF-TOPIC ȘI PROPUNERI AIUREA",
            "sanction": false
          },
          {
            "text": "Regula are scopul de a monitoriza mai eficient canalele de poze și cele cu propuneri. Fiecare canal are un scop bine definit și rugăm ca acestea să fie respectate.",
            "sanction": false
          },
          {
            "text": "Nu acceptăm off-topic-ul și free-chat-ul pe canalul cu poze. Canalul respectiv e folosit strict pentru trimiterea pozelor & videoclipurilor.",
            "sanction": false
          },
          {
            "text": "De asemenea nu acceptam glumele de prost gust sau mesajele scrise la mișto pe canalul de propuneri. Mesajele respective vor fi șterse și sancționate conform regulamentului.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ AV / MUTE 15 - 30m ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "7",
        "lines": [
          {
            "text": "🔇 CEARTĂ ȘI INSTIGARE",
            "sanction": false
          },
          {
            "text": "Nu sunt permise certurile, provocările sau instigările între membri. Păstrați discuțiile respectuoase și constructive.",
            "sanction": false
          },
          {
            "text": "Mesajele instigatorii la ceartă sau ură vor fi șterse și sancționate. Toți participanții unei cerți vor fi sancționați conform regulamentului.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ MUTE 30m - 1 ORĂ ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "8",
        "lines": [
          {
            "text": "📘 La întrebarea „Ai citit regulamentul?” răspunsul corect este:",
            "sanction": false
          },
          {
            "text": "„Toate canalele de pe discord”.",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "9",
        "lines": [
          {
            "text": "📵 RECLAMĂ ȘI LINK-URI EXTERNE",
            "sanction": false
          },
          {
            "text": "Promovările sau trimiterea link-urilor suspicioase este strict interzisă. (Sancțiunea va fi acordată și în cazul Scam-ului). Regula are scopul de a proteja membrii serverului de conținut nedorit și riscuri externe.",
            "sanction": false
          },
          {
            "text": "De asemenea, staff-ul va sancționa aspru caracterele obscene, pozele, mesajele NSFW și conținutul explicit.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🔒 [ JAIL 1-7 ZILE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "10",
        "lines": [
          {
            "text": "⚠️ PROFILE NEADECVATE",
            "sanction": false
          },
          {
            "text": "Profilurile cu conținut neadecvat (nume, pvp sau statusuri) care sunt ofensatoare, jignitoare sau vulgare vor fi sancționate conform regulamentului.",
            "sanction": false
          },
          {
            "text": "Fiecărui membru i se va oferi un avertisment urmat de o perioadă de timp în cadrul căruia e obligat să-și schimbe numele/poza.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🔒 [ AV + JAIL 1 ORA pentru a schimba profilul in caz de nu va primi BAN PERMANENT ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "11",
        "lines": [
          {
            "text": "🏠 DOXXING",
            "sanction": false
          },
          {
            "text": "Publicarea informațiilor personale a altor membri (ex: parole, poze, adresă, număr de telefon) sunt strict interzise și vor fi sancționate conform regulamentului.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🔒 [ BAN PERMANENT ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "12",
        "lines": [
          {
            "text": "🔇 SOUNDPAD ȘI EARRAPE",
            "sanction": false
          },
          {
            "text": "Folosește soundpad-ul moderat. Utilizarea abuzivă a acestuia cu scopul de a deranja sau trolla participanții la voice va fi sancționată pentru a menține o atmosfera plăcută pentru toți participanții.",
            "sanction": false
          },
          {
            "text": "Earrape-ul (sunetele extrem de puternice) sunt strict interzise, fiind considerate o formă de comportament abuziv și lipsit de respect față de ceilalți membri. Earrape-ul poate provoca disconfort fizic și auditiv.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ MUTE 1 - 3 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "13",
        "lines": [
          {
            "text": "🚫 SPAM",
            "sanction": false
          },
          {
            "text": "Trimiterea repetată de mesaje, flood, caps excesiv sau conținut inutil este interzisă pentru a menține chat-ul lizibil și organizat.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ MUTE 20 MIN – 1 ORĂ ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "14",
        "lines": [
          {
            "text": "🔞 FĂRĂ NSFW",
            "sanction": false
          },
          {
            "text": "Este strict interzis conținutul NSFW (imagini, video-uri, mesaje explicite sau sugestive).",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ JAIL 3 ZILE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "15",
        "lines": [
          {
            "text": "⚠️ AMENINȚĂRI ÎNTRE MEMBRI",
            "sanction": false
          },
          {
            "text": "Amenințările sau comportamentul agresiv față de alți membri nu sunt tolerate.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ MUTE 1 – 3 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "16",
        "lines": [
          {
            "text": "🚨 AMENINȚĂRI LA ADRESA STAFF-ULUI",
            "sanction": false
          },
          {
            "text": "Orice formă de amenințare sau lipsă gravă de respect față de staff va fi sancționată mai sever.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ MUTE 2 – 4 ORE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "17",
        "lines": [
          {
            "text": "🔁 EVITAREA SANCȚIUNILOR (ALT ACCOUNT)",
            "sanction": false
          },
          {
            "text": "Dacă un membru primește mute și încearcă să îl evite folosind un cont secundar (alt account), sancțiunea va fi aplicată dublu pe contul principal și pe orice alt cont asociat.",
            "sanction": false
          },
          {
            "text": "Dacă comportamentul continuă, se va aplica o sancțiune suplimentară.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ⛔ [ Sanctiune DUBLA pe MAIN + Sanctiunea pe conturile secundare ]",
            "sanction": true
          },
          {
            "text": "Continuare: ⚠️ [ WARN + JAIL 1 ZI ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "heading",
        "text": "Termeni"
      },
      {
        "kind": "note",
        "text": "AV - Atenționare scrisă/verbală."
      },
      {
        "kind": "note",
        "text": "BAN - Interzicerea accesului pe server pe un termen."
      },
      {
        "kind": "note",
        "text": "MUTE - Interzicerea accesului de a scrie/vorbi sau trimite mesaje pe chat sau voice."
      },
      {
        "kind": "heading",
        "text": "⚠️ ATENȚIE!"
      },
      {
        "kind": "note",
        "text": "🛡️  Regulamentul poate fi modificat oricând de către membrii staff pentru a menține o comunitate sănătoasă și prietenoasă."
      },
      {
        "kind": "note",
        "text": "•Comportamentul toxic și instigator repetitiv, cu acumularea de sancțiuni, poate duce la un avertisment (care vor apărea pe profilul vostru). Două avertismente acumulate vor duce la ban permanent."
      },
      {
        "kind": "note",
        "text": "•Pe server se comunică doar în română și engleză. Mesajele în alte limbi vor fi șterse, iar repetarea acestora va fi sancționată."
      }
    ]
  },
  {
    "slug": "staff",
    "name": "Staff",
    "description": "Obligațiile și sancțiunile pentru membrii echipei Staff.",
    "audience": "staff",
    "ruleCount": 31,
    "blocks": [
      {
        "kind": "rule",
        "num": "1",
        "lines": [
          {
            "text": "Este STRICT INTERZIS să înjurați / jigniți jucătorii, indiferent de situație. Această regulă se aplică inclusiv în cazul membrilor staff-ului care insultă jucători pe alte platforme de comunicare asociate serverului (ex: Discord, tickete, site).",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "2",
        "lines": [
          {
            "text": "Donațiile vor fi efectuate doar pe /store și niciunde altundeva, nu încercați să cereți bani comunității.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ BAN PERMANENT GLOBAL ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "3",
        "lines": [
          {
            "text": "Nu abuzați de itemele/comenzile pe care le aveți pentru favoruri personale.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN / REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "4",
        "lines": [
          {
            "text": "Nu sancționați aiurea, verificați de două ori regulamentul general dacă considerați că cineva a greșit sau consultați un rank mai mare conform organigramei.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "5",
        "lines": [
          {
            "text": "Scandalurile în incinta serverului, atât cu jucătorii cât și cu alți membrii STAFF sunt STRICT INTERZISE.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6",
        "lines": [
          {
            "text": "Favorizările jucătorilor cât și membrilor STAFF sunt STRICT INTERZISE, deasemenea și încălcarea drepturilor staff se sancționează.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN / REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "7",
        "lines": [
          {
            "text": "Distribuirea de informații confidențiale este STRICT INTERZISĂ.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN / BAN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "8",
        "lines": [
          {
            "text": "Funcția de STAFF pe 2 sau mai multe secțiuni nu este permisă.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚷 [ REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "9",
        "lines": [
          {
            "text": "Anunțurile aiurea făcute sunt STRICT INTERZISE.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "10",
        "lines": [
          {
            "text": "Dacă ești STAFF pe o secțiune, mergi pe o alta secțiune diferită de a ta și încalci regulamentul pe acea secțiune, vei fi sancționat. Toți membrii STAFF trebuie să respecte regulamentul, indiferent de secțiune.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "11",
        "lines": [
          {
            "text": "Farming-ul de tickete este STRICT INTERZIS. Nu aveți voie să faceți & rezolva tickete începând cu funcția de Moderator+, dacă aveți vreo problemă de rezolvat, dați tag pe staff-chat sau apelați la Managerul/Supervizorul vostru.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "12",
        "lines": [
          {
            "text": "Este strict interzis să dețineți orice tip de promovare pe discord în ''Personal Status'' sau în ''About Me'' înafară de serverul nostru.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "13",
        "lines": [
          {
            "text": "Este strict interzis să stați AFK când sunteți conectat pe un cont de STAFF, dacă vă doriți să faceți acest lucru din diverse motive de gameplay, aveți acces la +1 cont față de cele 3 disponibile pentru a face acest lucru.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ AV / WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "14",
        "lines": [
          {
            "text": "Controalele pentru CHEATING pot fi efectuate doar de către o persoana cu funcția de PC-CHECKER, care trece atât printr-o probă teoretica, cât si printr-o probă practică.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ AV / WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "15",
        "lines": [
          {
            "text": "Scutirile pot fi acordate pe o durată maximă de 14 zile pe lună, cu un interval de cel puțin 2 săptămâni între ele. Învoirile mai lungi de o lună duc la remove din funcție. Cazurile excepționale (deces, probleme grave) pot fi aprobate doar cu acordul Team Managerilor.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN / REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "16",
        "lines": [
          {
            "text": "Organigrama serverului trebuie să fie respectată.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "17",
        "lines": [
          {
            "text": "Canalele de pe discord STAFF Voice și High Management sunt canale strict rezervate pentru STAFF. Dacă doriți să vă jucați cu prietenii voștrii, folosiți camerele private, nu camerele dedicate STAFF-ului acestui server.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ AV / WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "18",
        "lines": [
          {
            "text": "Funcția de STAFF pe alte servere de Minecraft nu este permisă.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚷 [ REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "19",
        "lines": [
          {
            "text": "STAFF-ul care decide să se mute de pe o secțiune pe o altă secțiune va pleca cu WARN-urile după el.",
            "sanction": false
          }
        ]
      },
      {
        "kind": "rule",
        "num": "20",
        "lines": [
          {
            "text": "Este strict interzis să vă închideti propriile reclamații.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "21",
        "lines": [
          {
            "text": "Mutările de pe o secțiune pe alta sunt STRICT INTERZISE. Odată ce luați remove de pe o secțiune, mai puteți reaplica la alta decât peste 2 săptămâni dacă este caz de remove sau o săptămână dacă e caz de renunțare.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN MANAGER / SUPERVIZOR ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "22",
        "lines": [
          {
            "text": "Aveți la dispoziție 48h de a oferi un răspuns la o reclamație. Dacă nu veți atașa o dovadă în care să vă demonstrați nevinovăția, veți fi sanctionați iar jucătorului sancționat i se va retrage sancțiunea.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "23",
        "lines": [
          {
            "text": "Reclamațiile vor fi acceptate doar pe panel, nu în DM pe discord.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ AV / WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "24",
        "lines": [
          {
            "text": "De la funcția de Administrator+ aveți OBLIGAȚIA, dacă nu aveți cont premium, să vă setați 2FA.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚷 [ REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "25",
        "lines": [
          {
            "text": "Inactivitatea mai mare de 3 ZILE fără învoire este STRICT INTERZISĂ.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "26",
        "lines": [
          {
            "text": "Este interzis să fraudați raportul de activitate.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "27",
        "lines": [
          {
            "text": "Post-Hunt-ul sau orice altă metodă prin care încerci să sabotezi ori să sancționezi în mod intenționat un membru STAFF sau un jucător este strict interzisă.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN / REMOVE ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "28",
        "lines": [
          {
            "text": "Este strict interzis ca STAFF-ul să acorde ban-uri temporare sau permanente unui jucător aflat în combat. STAFF-ul are obligația să se asigure că jucătorul nu este în combat și să îl anunțe cu 30 de secunde înainte pentru a ieși. Dacă jucătorul nu iese din combat după cele 30 de secunde și primește ban, sancțiunea se aplică pe propria răspundere a jucatorului.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "29",
        "lines": [
          {
            "text": "Este interzisă întreruperea conversațiilor din canalele voice prin glume, bășcălii sau alte forme de troll. Canalele voice pot fi folosite și pentru socializare, însă este interzisă perturbarea discuțiilor sau adăugarea persoanelor care nu aparțin staff-ului pe canalele destinate strict pentru staff. De asemenea, accesarea canalelor private este permisă doar cu acordul persoanelor prezente, intrarea fără a cere voie este sancționată, Canalele de voice sunt folosite exclusiv pentru discutii in incinta staff, nu pentru jocuri cu colegii/prietenii din staff.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "30",
        "lines": [
          {
            "text": "Reclamațiile trebuie rezolvate în maximum 48 de ore. Dacă staff-ul sau managerul nu soluționează reclamația în acest interval, iar dovezile expiră din vina acestora, vor fi sancționați. Excepție fac cazurile în care reclamația necesită mai mult timp pentru investigare sau sancționare.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ AV / WARN MANAGER/STAFF ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "31",
        "lines": [
          {
            "text": "Este strict interzis să vă setați nickname-uri care nu au legatura cu numele vostru din minecraft, fiind permise doar cele care păstrează rădăcina numelui original sau sunt folosite temporar pentru evenimente.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "heading",
        "text": "Termeni"
      },
      {
        "kind": "note",
        "text": "[AV] - Avertisment verbal, acesta se aplică și pe logs pentru evidență, la 2 avertismente = Warn."
      },
      {
        "kind": "note",
        "text": "[WARN] - Avertisment, la 3 WARN-uri se ajunge la RANK DOWN sau REMOVE în funcție de gravitate, un warn durează 31 zile."
      },
      {
        "kind": "note",
        "text": "[RANK DOWN] - Cobori o scară la nivel ierarhic. (Ex: Administrator -> Moderator)."
      },
      {
        "kind": "note",
        "text": "[REMOVE] - Scoaterea din funcție, aceasta decizie este luată strict de Manager/Secretar și este definitivă."
      },
      {
        "kind": "heading",
        "text": "⚠️ ATENȚIE!"
      },
      {
        "kind": "note",
        "text": "📜 Regulamentul este obligatoriu pentru toata echipa Staff."
      },
      {
        "kind": "note",
        "text": "🛡️ Administrația GLOBALA își rezervă dreptul de a modifica regulile în funcție de situațiile din administratie & echipa."
      }
    ]
  },
  {
    "slug": "tickete",
    "name": "Tickete",
    "description": "Cum se preiau și se rezolvă ticketele de către Staff.",
    "audience": "staff",
    "ruleCount": 6,
    "blocks": [
      {
        "kind": "rule",
        "num": "1",
        "lines": [
          {
            "text": "Nu închideți tickete de capul vostru, respectați regulamentul de pe camera de tickete.",
            "sanction": false
          },
          {
            "text": "Sancțiune:❗️[ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "2",
        "lines": [
          {
            "text": "Dacă nu vă ocupați de ticket nu îi dați claim ca după să îl transferați altcuiva.",
            "sanction": false
          },
          {
            "text": "Sancțiune: ❌️ [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "3",
        "lines": [
          {
            "text": "Nu preluați și transferați ticketul la cine credeți voi că ar trebui sa îl rezolve. Așteptați până persoana respectivă va răspunde, eventual îi puteți da un tag în ticket-ul respectiv.",
            "sanction": false
          },
          {
            "text": "Ssncțiune: 🚸 [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "4",
        "lines": [
          {
            "text": "Vorbiți respectuos, aveți o atitudine calmă și nu fiți aroganți în tickete.",
            "sanction": false
          },
          {
            "text": "Sacțiune: 💬 [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "5",
        "lines": [
          {
            "text": "Dacă dintr-un oarecare motiv nu puteți continua ticketul în decursul a 24 de ore, transferați-l cuiva care poate.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🔍 [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "rule",
        "num": "6",
        "lines": [
          {
            "text": "Dacă un coleg din STAFF a preluat o problemă / ticket, nu interveniți peste acesta, decât dacă se solicită acest lucru.",
            "sanction": false
          },
          {
            "text": "Sancțiune: 🚫 [ WARN ]",
            "sanction": true
          }
        ]
      },
      {
        "kind": "note",
        "text": "➡️ La 3 WARN-URI = 🔒 REMOVE!"
      },
      {
        "kind": "heading",
        "text": "Termeni"
      },
      {
        "kind": "note",
        "text": "WARN - Avertizare sub forma de sanctiune."
      },
      {
        "kind": "heading",
        "text": "⚠️ ATENȚIE!"
      },
      {
        "kind": "note",
        "text": "📜 Regulamentul este obligatoriu pentru toți membrii staff."
      },
      {
        "kind": "note",
        "text": "🛡️ Administratia își rezervă dreptul de a modifica regulile în funcție de situațiile de pe server."
      }
    ]
  }
];

export function findRuleCategory(slug: string): RuleCategory | undefined {
  return ruleCategories.find((c) => c.slug === slug);
}
