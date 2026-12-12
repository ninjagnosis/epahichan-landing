/* tslint:disable */
/* eslint-disable */

/**
 * Result of `prepare`: `{ documentDigest, toBeSignedDigest, state }`, all `Uint8Array`.
 */
export class Prepared {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    readonly documentDigest: Uint8Array;
    readonly state: Uint8Array;
    readonly toBeSignedDigest: Uint8Array;
}

export function assemble(state: Uint8Array, signature: Uint8Array, timestamp_token?: Uint8Array | null): Uint8Array;

export function decryptBlob(blob: Uint8Array, session_key: Uint8Array): Uint8Array;

export function documentDigest(pdf: Uint8Array): Uint8Array;

export function encryptBlob(pdf: Uint8Array, session_key: Uint8Array): Uint8Array;

export function fingerprint(digest: Uint8Array): string;

export function openKey(sealed: Uint8Array, recipient_secret_key: Uint8Array): Uint8Array;

/**
 * Returns `{ width, height }` in points of page `page` (1-based).
 */
export function pageSize(pdf: Uint8Array, page: number): any;

/**
 * `chain` is an array of `Uint8Array` (DER, signer first). `placement` is `{page,x,y,w,h}` or undefined.
 */
export function prepare(pdf: Uint8Array, placement: any, chain: Array<any>, signing_time_unix: number, reason?: string | null): Prepared;

export function sealKey(session_key: Uint8Array, recipient_public_key: Uint8Array): Uint8Array;

/**
 * Returns `{ signatures: [{ index, valid, signer?, failure? }] }`.
 */
export function verify(pdf: Uint8Array): any;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_prepared_free: (a: number, b: number) => void;
    readonly assemble: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
    readonly decryptBlob: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly documentDigest: (a: number, b: number) => [number, number];
    readonly encryptBlob: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly fingerprint: (a: number, b: number) => [number, number, number, number];
    readonly openKey: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly pageSize: (a: number, b: number, c: number) => [number, number, number];
    readonly prepare: (a: number, b: number, c: any, d: any, e: number, f: number, g: number) => [number, number, number];
    readonly prepared_document_digest: (a: number) => any;
    readonly prepared_state: (a: number) => any;
    readonly prepared_to_be_signed_digest: (a: number) => any;
    readonly sealKey: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly verify: (a: number, b: number) => [number, number, number];
    readonly ring_core_0_17_14__bn_mul_mont: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
