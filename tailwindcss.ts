// function Y(n = {}) {
//   let s = [],
//     e = null,
//     t = new x((r) => new Map()),
//     d = !1,
//     c = !0,
//     u = !0;
//   function g(r, l) {
//     let i, o;
//     if (r) {
//       let a = function (v, y) {
//         let R = v.createResolver(y),
//           O;
//         return async (w, z, G, U) =>
//           w.name === "client" || w.name === "ssr"
//             ? R(z, G, U, w.name === "ssr")
//             : ((O ??= A.createIdResolver(v, y)), O(w, z, G, U));
//       };
//       var f = a;
//       let m = a(r.config, {
//           ...r.config.resolve,
//           extensions: [".css"],
//           mainFields: ["style"],
//           conditions: ["style", "development|production"],
//           tryIndex: !1,
//           preferRelative: !0,
//         }),
//         h = a(r.config, r.config.resolve);
//       ((i = (v, y) => m(r, v, y, !0)), (o = (v, y) => h(r, v, y, !0)));
//     } else {
//       let a = e.createResolver({
//           ...e.resolve,
//           extensions: [".css"],
//           mainFields: ["style"],
//           conditions: ["style", "development|production"],
//           tryIndex: !1,
//           preferRelative: !0,
//         }),
//         m = e.createResolver(e.resolve);
//       ((i = (h, v) => a(h, v, !0, d)), (o = (h, v) => m(h, v, !0, d)));
//     }
//     return new B(l, e.root, e?.css.devSourcemap ?? !1, i, o);
//   }
//   return [
//     {
//       name: "@tailwindcss/vite:scan",
//       enforce: "pre",
//       configureServer(r) {
//         s.push(r);
//       },
//       async configResolved(r) {
//         ((e = r),
//           (d = e.build.ssr !== !1 && e.build.ssr !== void 0),
//           n.optimize !== void 0 && (c = n.optimize !== !1),
//           (u = c && e.build.cssMinify !== !1),
//           typeof n.optimize == "object" && (u = n.optimize.minify !== !1));
//       },
//     },
//     {
//       name: "@tailwindcss/vite:generate:serve",
//       apply: "serve",
//       enforce: "pre",
//       transform: {
//         filter: {
//           id: {
//             exclude: [/\/\.vite\//, M, D],
//             include: [/\.css(?:\?.*)?$/, /&lang\.css/, E],
//           },
//         },
//         async handler(r, l) {
//           var m = [];
//           try {
//             if (!$(l)) return;
//             let i = P(m, new V());
//             p && i.start("[@tailwindcss/vite] Generate CSS (serve)");
//             let o = t.get(this.environment?.name ?? "default");
//             let f = o.get(l);
//             f || ((f ??= g(this.environment ?? null, l)), o.set(l, f));
//             let a = await f.generate(r, (R) => this.addWatchFile(R), i);
//             if (!a) return (o.delete(l), r);
//             p && i.end("[@tailwindcss/vite] Generate CSS (serve)");
//             return a;
//           } catch (h) {
//             var v = h,
//               y = !0;
//           } finally {
//             F(m, v, y);
//           }
//         },
//       },
//       hotUpdate({ file: r, modules: l, timestamp: i, server: o }) {
//         {
//           if (
//             !(
//               l.length > 0 &&
//               l.every((a) => a.type === "asset" || a.id === void 0)
//             )
//           )
//             return;
//           for (let a of Object.values(o.environments)) {
//             if (a.name === this.environment.name) continue;
//             let m = a.moduleGraph.getModulesByFile(r);
//             if (m) {
//               for (let h of m) if (h.type !== "asset") return;
//             }
//           }
//           for (let a of new Set([this.environment.name, "client"])) {
//             let m = t.get(a);
//             if (m.size === 0 || !X(r, l, m)) continue;
//             let h = new Set();
//             for (let v of l)
//               this.environment.moduleGraph.invalidateModule(v, h, i, !0);
//             return (
//               a === this.environment.name
//                 ? this.environment.hot.send({ type: "full-reload" })
//                 : o.hot.send
//                   ? o.hot.send({ type: "full-reload" })
//                   : o.ws.send && o.ws.send({ type: "full-reload" }),
//               []
//             );
//           }
//         }
//       },
//     },
//     {
//       name: "@tailwindcss/vite:generate:build",
//       apply: "build",
//       enforce: "pre",
//       transform: {
//         filter: {
//           id: {
//             exclude: [/\/\.vite\//, M, D],
//             include: [/\.css(?:\?.*)?$/, /&lang\.css/, E],
//           },
//         },
//         async handler(r, l) {
//           var m = [];
//           try {
//             if (!$(l)) return;
//             let i = P(m, new V());
//             p && i.start("[@tailwindcss/vite] Generate CSS (build)");
//             let o = t.get(this.environment?.name ?? "default");
//             let f = o.get(l);
//             f || ((f ??= g(this.environment ?? null, l)), o.set(l, f));
//             let a = await f.generate(r, (R) => this.addWatchFile(R), i);
//             if (!a) return (o.delete(l), r);
//             p && i.end("[@tailwindcss/vite] Generate CSS (build)");
//             c &&
//               (p && i.start("[@tailwindcss/vite] Optimize CSS"),
//               (a = N(a.code, { minify: u, map: a.map })),
//               p && i.end("[@tailwindcss/vite] Optimize CSS"));
//             return a;
//           } catch (h) {
//             var v = h,
//               y = !0;
//           } finally {
//             F(m, v, y);
//           }
//         },
//       },
//     },
//   ];
// }
