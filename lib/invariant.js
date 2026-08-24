//#region lib/types/invariant.js
/**
* Package-owned invariant companion for `dsh-vanish`.
* @module dsh-vanish/invariant
*/
const PACKAGE_NAME = "dsh-vanish";
/** Cordis companion plugin name. */
const name = "host-vanish-invariant";
/** Service required before the companion can reserve package ownership. */
const inject = ["invariants"];
/** No runtime invariant: every operation is an isolated MCP or summary request and the cache is response-only. */
const install = () => {};
/** Register this package's invariant companion. */
const apply = (ctx) => Promise.resolve(ctx.invariants.register(PACKAGE_NAME, install));
//#endregion
export { apply, inject, name };
