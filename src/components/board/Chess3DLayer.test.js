import { describe, expect, it } from "vitest";
import { parseFenPieceLayout } from "./Chess3DLayer";

describe("3D chess piece layout", () => {
    it("maps the initial board into 32 correctly oriented models", () => {
        const pieces = parseFenPieceLayout("");
        expect(pieces).toHaveLength(32);
        expect(pieces.filter(piece => piece.side === "w")).toHaveLength(16);
        expect(pieces.filter(piece => piece.side === "b")).toHaveLength(16);
        expect(pieces.find(piece => piece.type === "k" && piece.side === "w")).toMatchObject({ file: 4, row: 7 });
        expect(pieces.find(piece => piece.type === "k" && piece.side === "b")).toMatchObject({ file: 4, row: 0 });
    });

    it("handles promotions and empty squares in a valid FEN placement", () => {
        const pieces = parseFenPieceLayout("4k3/8/8/3Q4/8/8/4P3/4K3");
        expect(pieces).toHaveLength(4);
        expect(pieces).toEqual(expect.arrayContaining([
            expect.objectContaining({ type: "k", side: "b", file: 4, row: 0 }),
            expect.objectContaining({ type: "q", side: "w", file: 3, row: 3 }),
            expect.objectContaining({ type: "p", side: "w", file: 4, row: 6 }),
            expect.objectContaining({ type: "k", side: "w", file: 4, row: 7 })
        ]));
    });

    it("rejects malformed board layouts instead of drawing misplaced pieces", () => {
        expect(parseFenPieceLayout("invalid")).toEqual([]);
        expect(parseFenPieceLayout("9/8/8/8/8/8/8/8")).toEqual([]);
        expect(parseFenPieceLayout("4k3/8/8/8/8/8/8/4X3")).toEqual([]);
    });
});
