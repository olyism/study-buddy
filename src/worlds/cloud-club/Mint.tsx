"use client";
import { useEffect, useRef, useState } from "react";
import { Rotate } from "../../components/ui/icons";
import styles from "./club.module.css";

import { useText } from "../../i18n/Language";
export function Mint() {
  const tr = useText();
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const target = useRef(0);
  useEffect(() => {
    const box = host.current!;
    let closed = false;
    let dispose = () => {};
    async function mount() {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
      });
      if (!context || closed) return;
      const [T, { GLTFLoader }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
      ]);
      if (closed) return;
      const { scene } = await new GLTFLoader().loadAsync(
        "/cloud-club/mint.glb",
      );
      function release() {
        scene.traverse((o) => {
          if (o instanceof T.Mesh) {
            o.geometry.dispose();
            for (const m of [o.material].flat()) m.dispose();
          }
        });
      }
      dispose = release;
      const figure = scene.getObjectByName("Mint"),
        head = scene.getObjectByName("Head"),
        arm = scene.getObjectByName("Wave");
      if (closed || !figure || !head || !arm) {
        release();
        return;
      }
      const renderer = new T.WebGLRenderer({
        canvas,
        context,
        alpha: true,
        antialias: true,
      });
      dispose = () => {
        release();
        renderer.dispose();
      };
      const camera = new T.OrthographicCamera(-3.8, 3.8, 5.35, -5.35, 0.1, 50);
      camera.position.set(0, 5, 20);
      const light = new T.DirectionalLight(0xfff4ec, 1.95);
      light.position.set(-4, 6, 7);
      const rim = new T.DirectionalLight(0xf1f3ff, 2.5);
      rim.position.set(3, 4, -4);
      scene.add(light, rim, new T.HemisphereLight(0xffffff, 0xffeef0, 1.85));
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      let frame = 0,
        last = -100,
        visible = true;
      const start = performance.now();
      const draw = (now: number) => {
        frame = requestAnimationFrame(draw);
        if (!visible || now - last < 33) return;
        const still = reduced.matches;
        if (
          still &&
          last > 0 &&
          figure.rotation.y === target.current &&
          arm.rotation.z === 0
        )
          return;
        last = now;
        const t = (now - start) / 1000;
        const wave = still ? 0 : Math.max(0, Math.min(1, (3 - t) * 2));
        figure.rotation.y = still
          ? target.current
          : figure.rotation.y + (target.current - figure.rotation.y) * 0.13;
        head.rotation.z = still ? 0 : 0.055 * Math.sin(t * 1.5) + 0.07 * wave;
        arm.rotation.z = -wave * (1.92 + 0.18 * Math.sin(t * 7));
        figure.position.y = still ? 0 : 0.047 * Math.sin(t * 2);
        renderer.render(scene, camera);
      };
      const resize = new ResizeObserver(() => {
        const w = box.clientWidth,
          h = box.clientHeight;
        if (!w || !h) return;
        renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
        renderer.setSize(w, h, false);
        camera.right = (5.35 * w) / h;
        camera.left = -camera.right;
        camera.updateProjectionMatrix();
        last = -100;
      });
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      dispose = () => {
        dispose = () => {};
        cancelAnimationFrame(frame);
        resize.disconnect();
        observer.disconnect();
        release();
        renderer.dispose();
        canvas.remove();
      };
      canvas.addEventListener(
        "webglcontextlost",
        () => {
          if (!closed) {
            dispose();
            setReady(false);
          }
        },
        { once: true },
      );
      box.append(canvas);
      resize.observe(box);
      observer.observe(box);
      draw(start);
      setReady(true);
    }
    void mount().catch(() => {
      dispose();
      if (!closed) setReady(false);
    });
    return () => {
      closed = true;
      dispose();
    };
  }, []);
  return (
    <div className={styles.figure}>
      <div
        className={styles.model}
        data-ready={ready}
        ref={host}
        role="img"
        aria-label={tr(
          "Mint in her green Cloud Club jacket and silver headphones",
        )}
      />
      {ready && (
        <button
          type="button"
          aria-label={tr("Rotate Mint")}
          className={styles.spin}
          onClick={() => (target.current += Math.PI / 2)}
        >
          <Rotate width={20} />
        </button>
      )}
    </div>
  );
}
