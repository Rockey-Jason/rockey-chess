import { useEffect, useRef } from "react";
import "./Chess3DLayer.css";

const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
const INITIAL_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";

export function parseFenPieceLayout(fen = "") {
    const placement = String(fen || INITIAL_FEN).trim().split(/\s+/)[0] || INITIAL_FEN;
    const rows = placement.split("/");
    if (rows.length !== 8) return [];
    const pieces = [];
    for (let row = 0; row < 8; row += 1) {
        let file = 0;
        for (const symbol of rows[row]) {
            if (/\d/.test(symbol)) {
                file += Number(symbol);
                continue;
            }
            const type = symbol.toLowerCase();
            if (!"kqrbnp".includes(type) || file > 7) return [];
            pieces.push({
                side: symbol === symbol.toUpperCase() ? "w" : "b",
                type,
                file,
                row
            });
            file += 1;
        }
        if (file !== 8) return [];
    }
    return pieces;
}

function paletteFor(theme, side) {
    const schemes = {
        default: {
            w: { body: 0xf2e9d8, trim: 0xc49b58, dark: 0x79613e, gem: 0x63b9c8 },
            b: { body: 0x25364b, trim: 0x91a9c5, dark: 0x0e1726, gem: 0x67c8df }
        },
        theme_midnight: {
            w: { body: 0xdde8f7, trim: 0x7cbbe8, dark: 0x5c7899, gem: 0x8ce7f4 },
            b: { body: 0x1b2c45, trim: 0x547da9, dark: 0x091321, gem: 0x55c7ec }
        },
        theme_gold: {
            w: { body: 0xffe6a1, trim: 0xfff0c7, dark: 0x9d6d25, gem: 0xfff2b4 },
            b: { body: 0x6d4b1e, trim: 0xe4bb5d, dark: 0x24180b, gem: 0xffd76b }
        },
        piece_classic: {
            w: { body: 0xf7f0e2, trim: 0xb7a17c, dark: 0x8c7d68, gem: 0xc6d6de },
            b: { body: 0x252525, trim: 0x818181, dark: 0x080808, gem: 0xb6c8cf }
        },
        piece_neo: {
            w: { body: 0xe9f5fa, trim: 0x6ccce5, dark: 0x5e8ea6, gem: 0x9df4ff },
            b: { body: 0x182a42, trim: 0x57b3e0, dark: 0x071320, gem: 0x72e2fa }
        }
    };
    return (schemes[theme] || schemes.default)[side];
}

function physical(THREE, color, metalness = 0.38, roughness = 0.28, extra = {}) {
    return new THREE.MeshPhysicalMaterial({
        color,
        metalness,
        roughness,
        clearcoat: 0.82,
        clearcoatRoughness: 0.18,
        ...extra
    });
}

function addGeometry(THREE, parent, geometry, material, position = [0, 0, 0], rotation = [0, 0, 0]) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
}

function lathe(THREE, parent, material, profile, position = [0, 0, 0]) {
    const points = profile.map(([radius, height]) => new THREE.Vector2(radius, height));
    return addGeometry(THREE, parent, new THREE.LatheGeometry(points, 48), material, position);
}

function buildBase(THREE, root, body, trim) {
    lathe(THREE, root, body, [
        [0, 0], [0.19, 0], [0.26, 0.025], [0.30, 0.075],
        [0.29, 0.12], [0.24, 0.16], [0.18, 0.18], [0.15, 0.21]
    ]);
    const ring = addGeometry(THREE, root, new THREE.TorusGeometry(0.245, 0.027, 12, 48), trim, [0, 0.105, 0]);
    ring.scale.set(1, 1, 0.72);
    lathe(THREE, root, body, [
        [0, 0.18], [0.15, 0.19], [0.19, 0.235], [0.145, 0.29], [0.105, 0.34]
    ]);
}

function buildPawn(THREE, root, palette, body, trim) {
    lathe(THREE, root, body, [
        [0, 0.30], [0.10, 0.31], [0.12, 0.36], [0.10, 0.43],
        [0.135, 0.50], [0.19, 0.53], [0.18, 0.56], [0, 0.56]
    ]);
    addGeometry(THREE, root, new THREE.SphereGeometry(0.155, 32, 24), body, [0, 0.69, 0]);
    addGeometry(THREE, root, new THREE.TorusGeometry(0.09, 0.018, 10, 32), trim, [0, 0.57, 0]);
    addGeometry(THREE, root, new THREE.SphereGeometry(0.026, 12, 8),
        physical(THREE, palette.gem, 0.5, 0.16, { emissive: palette.gem, emissiveIntensity: 0.12 }),
        [0, 0.72, 0.151]);
}

function buildRook(THREE, root, body, trim, dark) {
    lathe(THREE, root, body, [
        [0, 0.29], [0.13, 0.30], [0.19, 0.36], [0.22, 0.44],
        [0.24, 0.49], [0.24, 0.72], [0, 0.72]
    ]);
    addGeometry(THREE, root, new THREE.CylinderGeometry(0.245, 0.245, 0.09, 48), trim, [0, 0.70, 0]);
    addGeometry(THREE, root, new THREE.CylinderGeometry(0.205, 0.235, 0.08, 12), body, [0, 0.785, 0]);
    for (let i = 0; i < 8; i += 1) {
        const angle = i * Math.PI / 4;
        const x = Math.cos(angle) * 0.17;
        const z = Math.sin(angle) * 0.17;
        addGeometry(THREE, root, new THREE.BoxGeometry(0.075, 0.12, 0.075), trim,
            [x, 0.87, z], [0, -angle, 0]);
    }
    addGeometry(THREE, root, new THREE.CylinderGeometry(0.08, 0.10, 0.035, 32), dark, [0, 0.83, 0]);
}

function buildBishop(THREE, root, palette, body, trim, dark) {
    lathe(THREE, root, body, [
        [0, 0.29], [0.13, 0.31], [0.20, 0.39], [0.175, 0.48],
        [0.12, 0.58], [0.09, 0.68], [0.12, 0.75], [0, 0.79]
    ]);
    addGeometry(THREE, root, new THREE.SphereGeometry(0.085, 28, 20), trim, [0, 0.75, 0]);
    const cut = addGeometry(THREE, root, new THREE.BoxGeometry(0.035, 0.22, 0.026), dark, [0.04, 0.57, 0.19]);
    cut.rotation.z = 0.48;
    addGeometry(THREE, root, new THREE.SphereGeometry(0.035, 16, 12),
        physical(THREE, palette.gem, 0.55, 0.16, { emissive: palette.gem, emissiveIntensity: 0.18 }),
        [0.07, 0.79, 0.07]);
}

function buildKnight(THREE, root, palette, body, trim, dark) {
    lathe(THREE, root, body, [
        [0, 0.29], [0.14, 0.31], [0.21, 0.39], [0.18, 0.47],
        [0.12, 0.54], [0.08, 0.59], [0, 0.60]
    ]);
    const horse = new THREE.Shape();
    horse.moveTo(-0.17, 0.34);
    horse.quadraticCurveTo(-0.22, 0.52, -0.10, 0.72);
    horse.lineTo(-0.11, 0.90);
    horse.lineTo(0.01, 0.82);
    horse.quadraticCurveTo(0.14, 0.82, 0.20, 0.65);
    horse.lineTo(0.29, 0.58);
    horse.lineTo(0.15, 0.54);
    horse.quadraticCurveTo(0.08, 0.41, -0.02, 0.34);
    horse.closePath();
    const head = new THREE.ExtrudeGeometry(horse, {
        depth: 0.14, bevelEnabled: true, bevelThickness: 0.035,
        bevelSize: 0.025, bevelSegments: 3, steps: 1
    });
    addGeometry(THREE, root, head, body, [0, 0, 0.04]);
    addGeometry(THREE, root, new THREE.ConeGeometry(0.075, 0.20, 8), trim,
        [-0.105, 0.91, 0.105], [0, 0, -0.12]);
    addGeometry(THREE, root, new THREE.SphereGeometry(0.027, 16, 12), dark,
        [0.17, 0.63, 0.19]);
    addGeometry(THREE, root, new THREE.TorusGeometry(0.09, 0.025, 10, 24), trim,
        [-0.03, 0.42, 0.12], [0, 0, 0]);
    for (let i = 0; i < 3; i += 1) {
        addGeometry(THREE, root, new THREE.ConeGeometry(0.045, 0.14, 7), trim,
            [-0.18 + i * 0.08, 0.76 - i * 0.035, -0.03], [0, 0, -0.2]);
    }
}

function buildQueen(THREE, root, palette, body, trim) {
    lathe(THREE, root, body, [
        [0, 0.29], [0.14, 0.31], [0.20, 0.39], [0.17, 0.50],
        [0.12, 0.61], [0.15, 0.67], [0.22, 0.70], [0.20, 0.75], [0, 0.75]
    ]);
    addGeometry(THREE, root, new THREE.TorusGeometry(0.19, 0.035, 12, 48), trim, [0, 0.74, 0]);
    for (let i = 0; i < 7; i += 1) {
        const angle = i * Math.PI * 2 / 7;
        const x = Math.cos(angle) * 0.17;
        const z = Math.sin(angle) * 0.17;
        addGeometry(THREE, root, new THREE.ConeGeometry(0.055, 0.19, 8), trim,
            [x, 0.87, z], [0, 0, angle + Math.PI / 2]);
        addGeometry(THREE, root, new THREE.SphereGeometry(0.042, 16, 12),
            physical(THREE, palette.gem, 0.42, 0.14, { emissive: palette.gem, emissiveIntensity: 0.16 }),
            [x, 0.98, z]);
    }
    addGeometry(THREE, root, new THREE.SphereGeometry(0.08, 24, 18), body, [0, 0.80, 0]);
}

function buildKing(THREE, root, palette, body, trim) {
    lathe(THREE, root, body, [
        [0, 0.29], [0.14, 0.31], [0.20, 0.39], [0.17, 0.50],
        [0.12, 0.61], [0.15, 0.68], [0.22, 0.72], [0.19, 0.77], [0, 0.77]
    ]);
    addGeometry(THREE, root, new THREE.SphereGeometry(0.07, 24, 18), trim, [0, 0.82, 0]);
    addGeometry(THREE, root, new THREE.BoxGeometry(0.075, 0.30, 0.075), trim, [0, 1.01, 0]);
    addGeometry(THREE, root, new THREE.BoxGeometry(0.24, 0.075, 0.075), trim, [0, 1.035, 0]);
    addGeometry(THREE, root, new THREE.SphereGeometry(0.045, 20, 16),
        physical(THREE, palette.gem, 0.48, 0.14, { emissive: palette.gem, emissiveIntensity: 0.14 }),
        [0, 1.19, 0]);
}

function createChessPiece(THREE, piece, theme) {
    const root = new THREE.Group();
    const palette = paletteFor(theme, piece.side);
    const body = physical(THREE, palette.body, piece.side === "w" ? 0.34 : 0.68, piece.side === "w" ? 0.26 : 0.23);
    const trim = physical(THREE, palette.trim, 0.76, 0.2, { clearcoat: 1 });
    const dark = physical(THREE, palette.dark, 0.32, 0.35);
    buildBase(THREE, root, body, trim);
    switch (piece.type) {
        case "p": buildPawn(THREE, root, palette, body, trim); break;
        case "r": buildRook(THREE, root, body, trim, dark); break;
        case "n": buildKnight(THREE, root, palette, body, trim, dark); break;
        case "b": buildBishop(THREE, root, palette, body, trim, dark); break;
        case "q": buildQueen(THREE, root, palette, body, trim); break;
        case "k": buildKing(THREE, root, palette, body, trim); break;
        default: return null;
    }
    root.userData.pieceType = piece.type;
    root.userData.pieceSide = piece.side;
    return root;
}

function disposeObject(object) {
    object.traverse(child => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
            const materials = Array.isArray(child.material) ? child.material : [child.material];
            for (const material of materials) material.dispose();
        }
    });
}

function renderBoard(runtime, layout, theme) {
    const { THREE, renderer, scene, camera, pieceGroup, container } = runtime;
    if (!container?.isConnected) return;
    for (const child of [...pieceGroup.children]) pieceGroup.remove(child);
    for (const piece of layout) {
        const key = theme + ":" + piece.side + piece.type;
        let template = runtime.pieceTemplates.get(key);
        if (!template) {
            template = createChessPiece(THREE, piece, theme);
            if (!template) continue;
            runtime.pieceTemplates.set(key, template);
        }
        const model = template.clone(true);
        model.position.set(piece.file - 3.5, 3.5 - piece.row - 0.28, 0);
        model.scale.setScalar(0.91);
        pieceGroup.add(model);
    }
    const rect = container.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    renderer.setSize(width, height, false);
    camera.left = -4;
    camera.right = 4;
    camera.top = 4;
    camera.bottom = -4;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    runtime.boardElementRef?.current?.classList.add("chess-3d-ready");
    renderer.domElement.style.display = "block";
}

export default function Chess3DLayer({
    position = "",
    pieceTheme = "default",
    boardElementRef,
    suspend = false
}) {
    const containerRef = useRef(null);
    const runtimeRef = useRef(null);
    const stateRef = useRef({ position, pieceTheme, suspend, boardElementRef });
    stateRef.current = { position, pieceTheme, suspend, boardElementRef };

    useEffect(() => {
        let cancelled = false;
        let resizeObserver = null;
        let resizeHandler = null;
        const container = containerRef.current;
        if (!container) return undefined;

        const initialize = async () => {
            try {
                const THREE = await import(/* @vite-ignore */ THREE_URL);
                if (cancelled) return;
                const scene = new THREE.Scene();
                const camera = new THREE.OrthographicCamera(-4, 4, 4, -4, 0.1, 100);
                camera.position.set(0, 0, 42);
                camera.lookAt(0, 0, 0);
                camera.up.set(0, 1, 0);
                const renderer = new THREE.WebGLRenderer({
                    alpha: true,
                    antialias: true,
                    powerPreference: "low-power",
                    stencil: false,
                    depth: true
                });
                renderer.setPixelRatio(Math.min(Number(window.devicePixelRatio) || 1, 1.5));
                renderer.setClearColor(0x000000, 0);
                renderer.outputColorSpace = THREE.SRGBColorSpace;
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.12;
                renderer.domElement.className = "chess3dCanvas";
                renderer.domElement.setAttribute("aria-hidden", "true");
                container.appendChild(renderer.domElement);

                const hemi = new THREE.HemisphereLight(0xf5f7ff, 0x252b39, 2.1);
                scene.add(hemi);
                const key = new THREE.DirectionalLight(0xffe6ba, 3.2);
                key.position.set(-3, 5, 12);
                scene.add(key);
                const fill = new THREE.DirectionalLight(0x77c8ee, 1.55);
                fill.position.set(4, -2, 8);
                scene.add(fill);
                const rim = new THREE.PointLight(0xe9c879, 1.05, 28, 2);
                rim.position.set(0, 2, -4);
                scene.add(rim);
                const pieceGroup = new THREE.Group();
                pieceGroup.name = "chess-pieces-3d";
                scene.add(pieceGroup);

                const runtime = {
                    THREE, renderer, scene, camera, pieceGroup, container, boardElementRef,
                    pieceTemplates: new Map()
                };
                runtimeRef.current = runtime;
                if (typeof ResizeObserver !== "undefined") {
                    resizeObserver = new ResizeObserver(() => {
                        const state = stateRef.current;
                        if (!state.suspend) renderBoard(runtime, parseFenPieceLayout(state.position), state.pieceTheme);
                    });
                    resizeObserver.observe(container);
                } else {
                    resizeHandler = () => {
                        const state = stateRef.current;
                        if (!state.suspend) renderBoard(runtime, parseFenPieceLayout(state.position), state.pieceTheme);
                    };
                    window.addEventListener("resize", resizeHandler);
                }
                const state = stateRef.current;
                if (!state.suspend) renderBoard(runtime, parseFenPieceLayout(state.position), state.pieceTheme);
            } catch (error) {
                console.warn("[Rockey Chess 3D] Renderer unavailable; keeping the original chess sprites.", error);
                container?.classList.add("chess3dFallback");
                boardElementRef?.current?.classList.remove("chess-3d-ready");
            }
        };
        initialize();

        return () => {
            cancelled = true;
            resizeObserver?.disconnect();
            if (resizeHandler) window.removeEventListener("resize", resizeHandler);
            const runtime = runtimeRef.current;
            if (runtime) {
                for (const child of [...runtime.pieceGroup.children]) runtime.pieceGroup.remove(child);
                for (const template of runtime.pieceTemplates.values()) disposeObject(template);
                runtime.pieceTemplates.clear();
                runtime.renderer.dispose();
                runtime.renderer.domElement.remove();
            }
            runtimeRef.current = null;
            boardElementRef?.current?.classList.remove("chess-3d-ready");
        };
    }, [boardElementRef]);

    useEffect(() => {
        const runtime = runtimeRef.current;
        const container = containerRef.current;
        if (suspend) {
            boardElementRef?.current?.classList.remove("chess-3d-ready");
            if (runtime?.renderer.domElement) runtime.renderer.domElement.style.display = "none";
            return;
        }
        container?.classList.remove("chess3dFallback");
        if (runtime) renderBoard(runtime, parseFenPieceLayout(position), pieceTheme);
    }, [position, pieceTheme, suspend, boardElementRef]);

    return <div className="chess3dLayer" ref={containerRef} aria-hidden="true" />;
}
