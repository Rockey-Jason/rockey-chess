import { describe, expect, it } from "vitest";
import { detectOpening } from "./openingRecognition";

describe("live chess opening detection", () => {
  it("recognizes the Italian Game", () => {
    expect(detectOpening(["e4", "e5", "Nf3", "Nc6", "Bc4"]))
      .toMatchObject({id:"italian",name:"이탈리안 게임",recognized:true});
  });

  it("recognizes the Sicilian Defence from its defining first reply", () => {
    expect(detectOpening(["e4", "c5"]))
      .toMatchObject({id:"sicilian",name:"시실리안 디펜스",recognized:true});
  });

  it("recognizes the Scotch Gambit rather than only the Scotch Game", () => {
    expect(detectOpening(["e4","e5","Nf3","Nc6","d4","exd4","Bc4"]))
      .toMatchObject({id:"scotch-gambit",name:"스카치 갬빗",recognized:true});
  });

  it("recognizes the King's Gambit and its accepted branch", () => {
    expect(detectOpening(["e4","e5","f4"]))
      .toMatchObject({id:"kings-gambit",name:"킹스 갬빗",recognized:true});
    expect(detectOpening(["e4","e5","f4","exf4"]))
      .toMatchObject({id:"kings-gambit-accepted",name:"킹스 갬빗 · 수락",recognized:true});
  });

  it("upgrades a general opening to its more specific named variation", () => {
    expect(detectOpening(["e4","e5","Nf3","Nc6","Bc4","Bc5"]))
      .toMatchObject({id:"giuoco-piano",recognized:true});
  });

  it("keeps an unbranched open-game position provisional", () => {
    expect(detectOpening(["e4","e5"]))
      .toMatchObject({id:"open-game",name:"오픈 게임",recognized:false});
  });

  it("normalizes check and annotation suffixes in SAN", () => {
    expect(detectOpening(["e4+","e5","Nf3!","Nc6","Bc4+"]))
      .toMatchObject({id:"italian",recognized:true});
  });

  it("shows a waiting state before the first move", () => {
    expect(detectOpening([]))
      .toMatchObject({id:"start",name:"오프닝 대기",recognized:false});
  });
});
