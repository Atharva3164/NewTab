//! Tiny no_std WASM core: bookmark HTML parser, fuzzy search, spring physics, colour math.
#![no_std]
use core::ptr::addr_of_mut;

#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! { core::arch::wasm32::unreachable() }

const N: usize = 1 << 20;
const MAX_ITEMS: usize = 16384;
static mut INP: [u8; N] = [0; N];
static mut OUT: [u8; N] = [0; N];
static mut ITEMS: [u8; N] = [0; N];
static mut STARTS: [u32; MAX_ITEMS + 1] = [0; MAX_ITEMS + 1];
static mut COUNT: usize = 0;
static mut SP_POS: f32 = 0.0;
static mut SP_VEL: f32 = 0.0;

#[no_mangle] pub extern "C" fn inp_ptr() -> usize { unsafe { addr_of_mut!(INP) as usize } }
#[no_mangle] pub extern "C" fn out_ptr() -> usize { unsafe { addr_of_mut!(OUT) as usize } }
#[no_mangle] pub extern "C" fn buf_size() -> usize { N }

fn lc(b: u8) -> u8 { if b.is_ascii_uppercase() { b + 32 } else { b } }
fn starts_ci(h: &[u8], i: usize, p: &[u8]) -> bool {
    i + p.len() <= h.len() && p.iter().enumerate().all(|(k, &c)| lc(h[i + k]) == c)
}

/// Parse a Netscape bookmark export in INP[..len]; writes "title\turl\n" lines to OUT. Returns bytes written.
#[no_mangle]
pub extern "C" fn parse_bookmarks(len: usize) -> usize {
    let (h, o) = unsafe { (&(*addr_of_mut!(INP))[..len.min(N)], &mut *addr_of_mut!(OUT)) };
    let (mut i, mut w) = (0, 0);
    while i + 3 < h.len() {
        if !(h[i] == b'<' && lc(h[i + 1]) == b'a' && h[i + 2].is_ascii_whitespace()) { i += 1; continue; }
        let mut j = i;
        while j < h.len() && h[j] != b'>' { j += 1; }
        let tag = &h[i..j];
        let mut url = (0, 0);
        for k in 0..tag.len() {
            if starts_ci(tag, k, b"href=\"") {
                let s = k + 6; let mut e = s;
                while e < tag.len() && tag[e] != b'"' { e += 1; }
                url = (s, e); break;
            }
        }
        let mut te = j + 1;
        while te < h.len() && !starts_ci(h, te, b"</a") { te += 1; }
        let u = &tag[url.0..url.1];
        if (starts_ci(u, 0, b"http://") || starts_ci(u, 0, b"https://")) && w + u.len() + (te - j) + 4 < N {
            let t = &h[(j + 1).min(te)..te];
            let mut k = 0;
            let start = w;
            while k < t.len() {
                let c = t[k];
                if c == b'&' {
                    let (rep, n) = if starts_ci(t, k, b"&amp;") { (b'&', 5) } else if starts_ci(t, k, b"&lt;") { (b'<', 4) }
                        else if starts_ci(t, k, b"&gt;") { (b'>', 4) } else if starts_ci(t, k, b"&quot;") { (b'"', 6) }
                        else if starts_ci(t, k, b"&#39;") { (b'\'', 5) } else { (b'&', 1) };
                    o[w] = rep; w += 1; k += n; continue;
                }
                o[w] = if c < 32 { b' ' } else { c }; w += 1; k += 1;
            }
            if w == start { for &c in u.iter().take(40) { o[w] = c; w += 1; } }
            o[w] = b'\t'; w += 1;
            for &c in u { o[w] = if c < 32 { b' ' } else { c }; w += 1; }
            o[w] = b'\n'; w += 1;
        }
        i = te;
    }
    w
}

/// Load "title\turl\n" lines from INP[..len] into the searchable index. Returns item count.
#[no_mangle]
pub extern "C" fn set_items(len: usize) -> usize {
    unsafe {
        let (inp, items, st) = (&*addr_of_mut!(INP), &mut *addr_of_mut!(ITEMS), &mut *addr_of_mut!(STARTS));
        let len = len.min(N);
        items[..len].copy_from_slice(&inp[..len]);
        let (mut n, mut s) = (0, 0usize);
        for i in 0..len {
            if items[i] == b'\n' && n < MAX_ITEMS { st[n] = s as u32; n += 1; s = i + 1; }
        }
        st[n] = s as u32; COUNT = n; n
    }
}

/// Fuzzy-rank items against the query in INP[..qlen]; writes up to 64 u32 indices to OUT. Returns count.
#[no_mangle]
pub extern "C" fn search(qlen: usize) -> usize {
    unsafe {
        let (inp, items, st, out) = (&*addr_of_mut!(INP), &*addr_of_mut!(ITEMS), &*addr_of_mut!(STARTS), &mut *addr_of_mut!(OUT));
        let q = &inp[..qlen.min(256)];
        let mut top: [(i32, u32); 64] = [(i32::MIN, 0); 64];
        let mut n = 0usize;
        for idx in 0..COUNT {
            let line = &items[st[idx] as usize..st[idx + 1].max(st[idx]) as usize];
            let line = if idx + 1 < COUNT { &items[st[idx] as usize..st[idx + 1] as usize] } else { line };
            let mut sc = 0i32;
            if !q.is_empty() {
                let (mut qi, mut prev) = (0, false);
                for (j, &c) in line.iter().enumerate() {
                    let c = lc(c);
                    if qi < q.len() && c == lc(q[qi]) {
                        sc += 10;
                        if prev { sc += 15 }
                        if j == 0 || matches!(line[j - 1], b' ' | b'\t' | b'.' | b'/' | b'-') { sc += 20 }
                        prev = true; qi += 1;
                    } else { prev = false; if j < 80 { sc -= 1 } }
                }
                if qi < q.len() { continue; }
            } else { sc = -(idx as i32); }
            // insert into top-64 (stable: earlier items win ties)
            let mut p = n.min(64);
            if p == 64 && sc <= top[63].0 { continue; }
            if p < 64 { n += 1 } else { p = 63 }
            while p > 0 && top[p - 1].0 < sc { top[p] = top[p - 1]; p -= 1; }
            top[p] = (sc, idx as u32);
        }
        for k in 0..n { out[k * 4..k * 4 + 4].copy_from_slice(&top[k].1.to_le_bytes()); }
        n
    }
}

/// Critically-damped spring (k=170, c=26). Call once per frame; returns new position.
#[no_mangle]
pub extern "C" fn spring_step(target: f32, dt: f32) -> f32 {
    unsafe {
        let dt = if dt > 0.05 { 0.05 } else { dt };
        let steps = 4; let h = dt / steps as f32;
        for _ in 0..steps {
            let a = 170.0 * (target - SP_POS) - 26.0 * SP_VEL;
            SP_VEL += a * h; SP_POS += SP_VEL * h;
        }
        SP_POS
    }
}
#[no_mangle] pub extern "C" fn spring_reset(p: f32) { unsafe { SP_POS = p; SP_VEL = 0.0; } }

fn fabs(x: f32) -> f32 { if x < 0.0 { -x } else { x } }
/// HSL (h 0-360, s/l 0-1) -> "#rrggbb" written to OUT. Returns 7.
#[no_mangle]
pub extern "C" fn hsl_hex(h: f32, s: f32, l: f32) -> usize {
    let c = (1.0 - fabs(2.0 * l - 1.0)) * s;
    let hp = h / 60.0;
    let x = c * (1.0 - fabs(hp - 2.0 * ((hp / 2.0) as i32 as f32) - 1.0));
    let (r, g, b) = match hp as i32 { 0 => (c, x, 0.0), 1 => (x, c, 0.0), 2 => (0.0, c, x), 3 => (0.0, x, c), 4 => (x, 0.0, c), _ => (c, 0.0, x) };
    let m = l - c / 2.0;
    let hex = b"0123456789abcdef";
    let o = unsafe { &mut *addr_of_mut!(OUT) };
    o[0] = b'#';
    for (k, v) in [r, g, b].iter().enumerate() {
        let n = ((v + m) * 255.0 + 0.5) as u32;
        o[1 + k * 2] = hex[(n >> 4) as usize & 15]; o[2 + k * 2] = hex[n as usize & 15];
    }
    7
}
