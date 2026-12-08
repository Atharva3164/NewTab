# Aurora New Tab
![Alt text description](/NewTab.png)

Install: chrome://extensions → turn on Developer mode → Load unpacked → pick the `aurora-newtab` folder.

Shortcuts: Tab / Shift+Tab cycles search engines · Enter in bookmark search opens the top match · mouse wheel over the bookmark strip scrolls it.

Rebuilding the WASM core (optional, `core.wasm` is prebuilt):
  cd rust-core && rustup target add wasm32-unknown-unknown
  cargo build --release --target wasm32-unknown-unknown
  cp target/wasm32-unknown-unknown/release/core_wasm.wasm ../aurora-newtab/core.wasm
(`linker-wrapper.sh` is only needed for the apt-installed toolchain used to build it here.)
