const OPENING_SIGNATURES = [
  {id:"scotch-gambit",name:"스카치 갬빗",family:"오픈 게임",moves:["e4","e5","Nf3","Nc6","d4","exd4","Bc4"],detail:"중앙을 열고 빠른 전개와 공격 기회를 얻으려는 스카치 갬빗입니다."},
  {id:"fried-liver",name:"프라이드 리버 어택",family:"이탈리안 계열",moves:["e4","e5","Nf3","Nc6","Bc4","Nf6","Ng5","d5","exd5"],detail:"나이트의 f7 공격을 중심으로 전술을 노리는 투 나이츠 디펜스의 변형입니다."},
  {id:"evans-gambit",name:"에반스 갬빗",family:"이탈리안 계열",moves:["e4","e5","Nf3","Nc6","Bc4","Bc5","b4"],detail:"폰을 내주고 중앙 장악과 빠른 기물 전개를 얻는 갬빗입니다."},
  {id:"giuoco-piano",name:"이탈리안 게임 · 지우오코 피아노",family:"이탈리안 계열",moves:["e4","e5","Nf3","Nc6","Bc4","Bc5"],detail:"양쪽 비숍이 중앙을 겨누는 지우오코 피아노 전개입니다."},
  {id:"two-knights",name:"투 나이츠 디펜스",family:"이탈리안 계열",moves:["e4","e5","Nf3","Nc6","Bc4","Nf6"],detail:"흑이 나이트를 전개해 중앙을 압박하며 적극적으로 맞서는 변형입니다."},
  {id:"italian",name:"이탈리안 게임",family:"오픈 게임",moves:["e4","e5","Nf3","Nc6","Bc4"],detail:"비숍을 c4에 전개해 f7을 겨누는 대표적인 오픈 게임입니다."},
  {id:"ruy-lopez",name:"루이 로페즈",family:"오픈 게임",moves:["e4","e5","Nf3","Nc6","Bb5"],detail:"비숍으로 c6 나이트를 압박하며 중앙에 장기적인 부담을 줍니다."},
  {id:"scotch",name:"스카치 게임",family:"오픈 게임",moves:["e4","e5","Nf3","Nc6","d4"],detail:"d4로 중앙을 빠르게 열어 기물 활동성을 추구하는 오프닝입니다."},
  {id:"kings-gambit-accepted",name:"킹스 갬빗 · 수락",family:"오픈 게임",moves:["e4","e5","f4","exf4"],detail:"흑이 f4 폰을 받아들이는 킹스 갬빗 수순입니다."},
  {id:"kings-gambit-declined",name:"킹스 갬빗 · 거절",family:"오픈 게임",moves:["e4","e5","f4","Bc5"],detail:"흑이 폰을 받지 않고 전개를 우선하는 킹스 갬빗 거절형입니다."},
  {id:"kings-gambit",name:"킹스 갬빗",family:"오픈 게임",moves:["e4","e5","f4"],detail:"백이 f 폰을 내주고 중앙과 빠른 공격 기회를 노리는 갬빗입니다."},
  {id:"petrov",name:"페트로프 디펜스",family:"오픈 게임",moves:["e4","e5","Nf3","Nf6"],detail:"흑이 같은 방식으로 e4 폰을 공격해 균형을 맞추는 방어입니다."},
  {id:"philidor",name:"필리도르 디펜스",family:"오픈 게임",moves:["e4","e5","Nf3","d6"],detail:"d6로 e5를 지키며 단단한 폰 구조를 만드는 방어입니다."},
  {id:"four-knights",name:"포 나이츠 게임",family:"오픈 게임",moves:["e4","e5","Nf3","Nc6","Nc3","Nf6"],detail:"양쪽이 나이트를 자연스럽게 전개하는 균형형 오프닝입니다."},
  {id:"vienna",name:"비엔나 게임",family:"오픈 게임",moves:["e4","e5","Nc3"],detail:"백이 나이트를 c3에 전개하며 다양한 중앙 전개를 준비합니다."},
  {id:"bishops-opening",name:"비숍 오프닝",family:"오픈 게임",moves:["e4","e5","Bc4"],detail:"백이 비숍을 먼저 전개해 f7을 압박하는 오프닝입니다."},
  {id:"center-game",name:"센터 게임",family:"오픈 게임",moves:["e4","e5","d4","exd4"],detail:"d 폰을 즉시 전진시켜 중앙을 개방하는 오프닝입니다."},
  {id:"sicilian-najdorf",name:"시실리안 디펜스 · 나이도프",family:"시실리안 계열",moves:["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","a6"],detail:"a6로 b5를 통제하고 유연한 반격을 준비하는 나이도프 변형입니다."},
  {id:"sicilian-dragon",name:"시실리안 디펜스 · 드래곤",family:"시실리안 계열",moves:["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","g6"],detail:"g6와 ...Bg7의 피앙케토를 중심으로 반격하는 드래곤 변형입니다."},
  {id:"sicilian-sveshnikov",name:"시실리안 디펜스 · 스베시니코프",family:"시실리안 계열",moves:["e4","c5","Nf3","Nc6","d4","cxd4","Nxd4","Nf6","Nc3","e5"],detail:"중앙의 ...e5 전진으로 공간과 기물 활동성을 추구하는 변형입니다."},
  {id:"sicilian",name:"시실리안 디펜스",family:"시실리안 계열",moves:["e4","c5"],detail:"흑이 c 폰으로 중앙에 비대칭 구조를 만들고 반격을 준비합니다."},
  {id:"french-advance",name:"프렌치 디펜스 · 어드밴스",family:"프렌치 계열",moves:["e4","e6","d4","d5","e5"],detail:"백이 e5로 공간을 확보하는 프렌치 디펜스 어드밴스 변형입니다."},
  {id:"french",name:"프렌치 디펜스",family:"킹스 폰 디펜스",moves:["e4","e6"],detail:"흑이 e6로 중앙을 준비하고 d5로 반격하는 방어입니다."},
  {id:"caro-kann-advance",name:"카로-칸 디펜스 · 어드밴스",family:"킹스 폰 디펜스",moves:["e4","c6","d4","d5","e5"],detail:"백이 공간을 확보하는 카로-칸 어드밴스 변형입니다."},
  {id:"caro-kann",name:"카로-칸 디펜스",family:"킹스 폰 디펜스",moves:["e4","c6","d4","d5"],detail:"c6와 d5로 안정적인 중앙 구조를 만드는 견고한 방어입니다."},
  {id:"scandinavian",name:"스칸디나비안 디펜스",family:"킹스 폰 디펜스",moves:["e4","d5"],detail:"흑이 첫 수부터 중앙의 e4 폰을 직접 공격하는 방어입니다."},
  {id:"alekhine",name:"알레킨 디펜스",family:"킹스 폰 디펜스",moves:["e4","Nf6"],detail:"흑이 나이트로 e4 폰을 공격해 백의 전진을 유도하는 방어입니다."},
  {id:"pirc",name:"피르크 디펜스",family:"킹스 폰 디펜스",moves:["e4","d6","d4","Nf6","Nc3","g6"],detail:"중앙을 당장 점유하기보다 피앙케토와 유연한 반격을 준비합니다."},
  {id:"modern",name:"모던 디펜스",family:"킹스 폰 디펜스",moves:["e4","g6"],detail:"흑이 g6로 비숍 피앙케토를 준비하는 유연한 방어입니다."},
  {id:"queens-gambit-accepted",name:"퀸즈 갬빗 · 수락",family:"퀸즈 폰 게임",moves:["d4","d5","c4","dxc4"],detail:"흑이 c4 폰을 받아들이는 퀸즈 갬빗 수순입니다."},
  {id:"queens-gambit-declined",name:"퀸즈 갬빗 · 거절",family:"퀸즈 폰 게임",moves:["d4","d5","c4","e6"],detail:"흑이 d5 폰을 지키며 퀸즈 갬빗을 거절하는 전개입니다."},
  {id:"queens-gambit",name:"퀸즈 갬빗",family:"퀸즈 폰 게임",moves:["d4","d5","c4"],detail:"c 폰으로 d5를 압박해 중앙의 주도권을 다투는 오프닝입니다."},
  {id:"semi-slav",name:"세미 슬라브 디펜스",family:"퀸즈 폰 게임",moves:["d4","d5","c4","c6","Nf3","Nf6","Nc3","e6"],detail:"슬라브 구조에 ...e6를 더해 중앙을 단단히 지키는 변형입니다."},
  {id:"slav",name:"슬라브 디펜스",family:"퀸즈 폰 게임",moves:["d4","d5","c4","c6"],detail:"c6로 d5 폰을 지키며 견고한 퀸즈 폰 구조를 만듭니다."},
  {id:"nimzo-indian",name:"님조-인디언 디펜스",family:"인디언 디펜스",moves:["d4","Nf6","c4","e6","Nc3","Bb4"],detail:"비숍으로 c3 나이트를 핀해 중앙 통제와 구조적 압박을 노립니다."},
  {id:"queens-indian",name:"퀸즈 인디언 디펜스",family:"인디언 디펜스",moves:["d4","Nf6","c4","e6","Nf3","b6"],detail:"b6와 비숍 피앙케토로 긴 대각선을 장악하는 방어입니다."},
  {id:"grunfeld",name:"그륀펠트 디펜스",family:"인디언 디펜스",moves:["d4","Nf6","c4","g6","Nc3","d5"],detail:"중앙을 백에게 내주는 대신 기물로 중앙 폰을 공격하는 방어입니다."},
  {id:"kings-indian",name:"킹스 인디언 디펜스",family:"인디언 디펜스",moves:["d4","Nf6","c4","g6","Nc3","Bg7","e4","d6"],detail:"흑이 킹사이드 피앙케토를 완성하고 중앙과 킹사이드 반격을 준비합니다."},
  {id:"catalan",name:"카탈란 오프닝",family:"퀸즈 폰 게임",moves:["d4","Nf6","c4","e6","g3"],detail:"g3와 Bg2로 긴 대각선을 장악하는 퀸즈 폰 오프닝입니다."},
  {id:"benoni",name:"모던 베노니",family:"인디언 디펜스",moves:["d4","Nf6","c4","c5"],detail:"비대칭 폰 구조를 만들고 흑의 적극적인 반격을 준비합니다."},
  {id:"dutch",name:"더치 디펜스",family:"퀸즈 폰 게임",moves:["d4","f5"],detail:"흑이 f5로 킹사이드 공간과 공격 기회를 노리는 방어입니다."},
  {id:"london",name:"런던 시스템",family:"퀸즈 폰 시스템",moves:["d4","d5","Bf4"],detail:"비숍을 f4에 전개해 안정적인 퀸즈 폰 배치를 만드는 시스템입니다."},
  {id:"trompowsky",name:"트롬포프스키 어택",family:"퀸즈 폰 시스템",moves:["d4","Nf6","Bg5"],detail:"비숍을 g5에 전개해 흑의 나이트와 중앙 구조에 압박을 가합니다."},
  {id:"colle",name:"콜레 시스템",family:"퀸즈 폰 시스템",moves:["d4","d5","Nf3","Nf6","e3"],detail:"e3와 Bd3를 준비해 안정적으로 중앙을 구축하는 시스템입니다."},
  {id:"reti",name:"레티 오프닝",family:"플랭크 오프닝",moves:["Nf3","d5","c4"],detail:"나이트 전개로 중앙을 간접 통제하고 c 폰으로 압박합니다."},
  {id:"kings-indian-attack",name:"킹스 인디언 어택",family:"플랭크 오프닝",moves:["Nf3","d5","g3"],detail:"나이트와 비숍 피앙케토로 유연한 킹사이드 배치를 준비합니다."},
  {id:"english",name:"잉글리시 오프닝",family:"플랭크 오프닝",moves:["c4"],detail:"c 폰으로 중앙을 간접 통제하는 대표적인 플랭크 오프닝입니다."},
  {id:"bird",name:"버드 오프닝",family:"플랭크 오프닝",moves:["f4"],detail:"f 폰을 전진시켜 킹사이드 공간과 중앙 통제를 추구합니다."},
  {id:"polish",name:"폴리시 오프닝",family:"플랭크 오프닝",moves:["b4"],detail:"b 폰을 전진시켜 퀸사이드 공간을 확보하는 오프닝입니다."},
  {id:"larsen",name:"라르센 어택",family:"플랭크 오프닝",moves:["b3"],detail:"b3와 Bb2로 긴 대각선을 장악하는 비정형 오프닝입니다."}
];

const normalizeSan = san => String(san || "")
  .trim()
  .replace(/0-0-0/g, "O-O-O")
  .replace(/0-0/g, "O-O")
  .replace(/[+#?!]+$/g, "");

const normalizeHistory = history => (Array.isArray(history) ? history : [])
  .map(normalizeSan)
  .filter(Boolean);

export function detectOpening(history = []) {
  const played = normalizeHistory(history);
  if (!played.length) {
    return {id:"start",name:"오프닝 대기",family:"",detail:"첫 수를 두면 현재 오프닝을 자동으로 판별합니다.",recognized:false,matchedMoves:0};
  }

  const match = OPENING_SIGNATURES
    .filter(opening => opening.moves.length <= played.length &&
      opening.moves.every((san,index) => san === played[index]))
    .sort((a,b) => b.moves.length - a.moves.length)[0];

  if (match) {
    return {id:match.id,name:match.name,family:match.family,detail:match.detail,recognized:true,matchedMoves:match.moves.length,playedMoves:played.length};
  }

  if (played[0] === "e4") {
    if (played.length >= 2 && played[1] === "e5") {
      return {id:"open-game",name:"오픈 게임",family:"킹스 폰 오프닝",detail:"3수에서 이탈리안 게임, 루이 로페즈, 스카치 게임 등으로 갈라집니다.",recognized:false,matchedMoves:2};
    }
    return {id:"kings-pawn",name:"킹스 폰 오프닝 계열",family:"킹스 폰 오프닝",detail:"백이 e 폰으로 중앙을 차지했습니다. 흑의 응수에 따라 오프닝이 결정됩니다.",recognized:false,matchedMoves:1};
  }

  if (played[0] === "d4") {
    if (played[1] === "Nf6") {
      return {id:"indian-defence-family",name:"인디언 디펜스 계열",family:"퀸즈 폰 오프닝",detail:"흑의 나이트 전개에 따라 킹스 인디언, 그륀펠트 등으로 갈라집니다.",recognized:false,matchedMoves:2};
    }
    return {id:"queens-pawn",name:"퀸즈 폰 오프닝 계열",family:"퀸즈 폰 오프닝",detail:"d 폰으로 중앙을 차지했습니다. 다음 수순에 따라 세부 오프닝을 식별합니다.",recognized:false,matchedMoves:1};
  }

  if (played[0] === "Nf3") {
    return {id:"reti-family",name:"레티 계열 오프닝",family:"플랭크 오프닝",detail:"중앙을 간접 통제하며 상대의 전개에 따라 시스템이 달라집니다.",recognized:false,matchedMoves:1};
  }

  return {id:"unclassified",name:"자유 오프닝",family:"비정형 오프닝",detail:"대표 오프닝 수순과 일치하지 않습니다. 현재 기보를 기준으로 계속 판별합니다.",recognized:false,matchedMoves:0};
}
