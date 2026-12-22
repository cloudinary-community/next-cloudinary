## [7.1.2](https://github.com/cloudinary-community/next-cloudinary/compare/v7.1.1...v7.1.2) (2026-12-22)


### Bug Fixes

* add cropMode and cropPadColor to the CldVideoPlayer prop types ([5c9fd94](https://github.com/cloudinary-community/next-cloudinary/commit/5c9fd94fb3260cde3606377b0a76a31b59ba5519))

## [7.1.1](https://github.com/cloudinary-community/next-cloudinary/compare/v7.1.0...v7.1.1) (2026-11-17)


### Bug Fixes

* keep 7.0.0 CldVideoPlayer URLs when aspectRatio is used with a transformation or cropMode ([83c7cf7](https://github.com/cloudinary-community/next-cloudinary/commit/83c7cf7f9ee7d8b6af0044e280d51d4956600bc4))

# [7.1.0](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0...v7.1.0) (2026-11-12)


### Features

* load CldVideoPlayer posters when aspectRatio is set ([4a69d6e](https://github.com/cloudinary-community/next-cloudinary/commit/4a69d6e7da71c0bf4fb8d62f5c7c5d39f804074e))

# [7.0.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.19.3...v7.0.0) (2026-10-26)


* feat!: remove deprecated onUpload callback from CldUploadWidget ([0d08df9](https://github.com/cloudinary-community/next-cloudinary/commit/0d08df9c191e694e3e839534829539c1d12bab43)), closes [#424](https://github.com/cloudinary-community/next-cloudinary/issues/424)


### Bug Fixes

* add src type to CloudinaryLoaderCldOptions interface ([#552](https://github.com/cloudinary-community/next-cloudinary/issues/552)) ([74e1b96](https://github.com/cloudinary-community/next-cloudinary/commit/74e1b96e8d6f81135628c90a61ac6ac2584c3d4b)), closes [#425](https://github.com/cloudinary-community/next-cloudinary/issues/425)
* make sure to publish types ([#528](https://github.com/cloudinary-community/next-cloudinary/issues/528)) ([b1d1f61](https://github.com/cloudinary-community/next-cloudinary/commit/b1d1f61ba086959f05d0d3bcd08747c7e2b33abc))
* oops, pnpm lock ([d2e115e](https://github.com/cloudinary-community/next-cloudinary/commit/d2e115ea51b7ab689c9e730e76a0ff66a5b48c5c))
* qualify JSX.Element as React.JSX.Element, typecheck against React 19 ([ecc103d](https://github.com/cloudinary-community/next-cloudinary/commit/ecc103d7ab1213816bdeeacdba8d90d390cd92c6))
* re-initialize CldVideoPlayer after unmount and remount ([4b37a24](https://github.com/cloudinary-community/next-cloudinary/commit/4b37a24ef786ed68cbea0eccb57747913c6666fa))
* remove missing video player icon assets and fail build on download errors ([9eb75a3](https://github.com/cloudinary-community/next-cloudinary/commit/9eb75a36a216a7efe27826c0bed40cfb167421c3))
* updating util packages ([56910f1](https://github.com/cloudinary-community/next-cloudinary/commit/56910f17df76f1b061210d1c44d1d32a65679819))
* upgrading to stable releases for url-loader and util packages ([1b9c160](https://github.com/cloudinary-community/next-cloudinary/commit/1b9c160dca04601d133b83d7dc15b34acccfa54f))
* upgrading url-loader to new beta ([edeee00](https://github.com/cloudinary-community/next-cloudinary/commit/edeee003fd5d1169fe20ccf54e646bf35467c7a3))
* upgrading util packages to beta which refactors type system and how props are exported ([08a60de](https://github.com/cloudinary-community/next-cloudinary/commit/08a60de07288a9594efd3f9b4d20a6234dc89446))
* upgrading util packages, fixing prop definitions ([94e9e87](https://github.com/cloudinary-community/next-cloudinary/commit/94e9e87d69565dccf1c2a7c62617b26ef1c7c6f3))


### chore

* raise minimum supported Next.js, React and Node.js versions ([bc96fc6](https://github.com/cloudinary-community/next-cloudinary/commit/bc96fc63295a4c47ee3a3276a667c2717709a979))


### Features

* Switch to Preconstruct for library building ([#520](https://github.com/cloudinary-community/next-cloudinary/issues/520)) ([a35a928](https://github.com/cloudinary-community/next-cloudinary/commit/a35a92872dc2e78626060e977b2bf7b1b60856dd))
* upgrade Cloudinary video player from v1 to v4 ([8c2e700](https://github.com/cloudinary-community/next-cloudinary/commit/8c2e7009264024e1c19e6ed9e05251f8e205f1f0)), closes [cloudinary/cloudinary-video-player#1087](https://github.com/cloudinary/cloudinary-video-player/issues/1087)


### BREAKING CHANGES

* next-cloudinary now requires Next.js 16, React 18.2 or
19, and Node.js 22 or later. Projects on older versions can stay on v6.
* The `onUpload` prop has been removed from
CldUploadWidget and CldUploadButton. Use `onSuccess` instead. Note that
the second argument is now an options object:
`onUpload={(result, widget) => ...}` becomes
`onSuccess={(result, { widget }) => ...}`.
* the video player's default appearance changes.
* New build tool, no longer requires `use client` directive, marking as breaking for safety

# [7.0.0-beta.17](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.16...v7.0.0-beta.17) (2026-10-12)


### chore

* raise minimum supported Next.js, React and Node.js versions ([bc96fc6](https://github.com/cloudinary-community/next-cloudinary/commit/bc96fc63295a4c47ee3a3276a667c2717709a979))


### BREAKING CHANGES

* next-cloudinary now requires Next.js 16, React 18.2 or
19, and Node.js 22 or later. Projects on older versions can stay on v6.

# [7.0.0-beta.16](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.15...v7.0.0-beta.16) (2026-10-12)


### Bug Fixes

* re-initialize CldVideoPlayer after unmount and remount ([4b37a24](https://github.com/cloudinary-community/next-cloudinary/commit/4b37a24ef786ed68cbea0eccb57747913c6666fa))

# [7.0.0-beta.15](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.14...v7.0.0-beta.15) (2026-10-03)


* feat!: remove deprecated onUpload callback from CldUploadWidget ([0d08df9](https://github.com/cloudinary-community/next-cloudinary/commit/0d08df9c191e694e3e839534829539c1d12bab43)), closes [#424](https://github.com/cloudinary-community/next-cloudinary/issues/424)


### BREAKING CHANGES

* The `onUpload` prop has been removed from
CldUploadWidget and CldUploadButton. Use `onSuccess` instead. Note that
the second argument is now an options object:
`onUpload={(result, widget) => ...}` becomes
`onSuccess={(result, { widget }) => ...}`.

# [7.0.0-beta.14](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.13...v7.0.0-beta.14) (2026-10-03)


### Bug Fixes

* remove missing video player icon assets and fail build on download errors ([9eb75a3](https://github.com/cloudinary-community/next-cloudinary/commit/9eb75a36a216a7efe27826c0bed40cfb167421c3))

# [7.0.0-beta.13](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.12...v7.0.0-beta.13) (2026-10-02)


### Features

* upgrade Cloudinary video player from v1 to v4 ([8c2e700](https://github.com/cloudinary-community/next-cloudinary/commit/8c2e7009264024e1c19e6ed9e05251f8e205f1f0)), closes [cloudinary/cloudinary-video-player#1087](https://github.com/cloudinary/cloudinary-video-player/issues/1087)


### BREAKING CHANGES

* the video player's default appearance changes.

# [7.0.0-beta.12](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.11...v7.0.0-beta.12) (2026-09-25)


### Bug Fixes

* add explicit npm install back ([cddc254](https://github.com/cloudinary-community/next-cloudinary/commit/cddc254587f2c2ec5f27a567c23e3fdc9f84d21c))
* add missing alt text to What's Inside section for accessibility ([8559cdc](https://github.com/cloudinary-community/next-cloudinary/commit/8559cdcdb85a518e9e8051cbbff938fb3ec6a7a8))
* Add missing repository URL field ([554e2a0](https://github.com/cloudinary-community/next-cloudinary/commit/554e2a0c70baa0d7aa1c4ee258ba281c6db77592))
* bump action versions ([bf4544b](https://github.com/cloudinary-community/next-cloudinary/commit/bf4544b31560e020aca0eee6b5dfd02ad7b1fbe0))
* bump action-setup version ([52c8e95](https://github.com/cloudinary-community/next-cloudinary/commit/52c8e9554c2f006ce92d6834d0aa162733a9bda9))
* CI environment variable collision blocked Trusted Publishers ([c334b0f](https://github.com/cloudinary-community/next-cloudinary/commit/c334b0f1ccab4538471f949c32f6c6b9973125fa))
* correct undefined variable reference in error handler ([d48fb7c](https://github.com/cloudinary-community/next-cloudinary/commit/d48fb7c82c722c8ecb4de4896cbedd4cb655d8b8))
* **docs:** enable muted autoplay for YouTube video in “Watch & Learn” ([5ae810a](https://github.com/cloudinary-community/next-cloudinary/commit/5ae810a82c1c13ca991805c2ac0049af19aae380))
* **docs:** use Tailwind italic for HeaderImage caption ([b4417f5](https://github.com/cloudinary-community/next-cloudinary/commit/b4417f5d2ce6cf67e562990685e3f5cc1f4f55e2))
* implement useUploadWidgetId with React 18 useId and fallback ([966198c](https://github.com/cloudinary-community/next-cloudinary/commit/966198c01a5a0a4f548f7338f1a539ba7e20fdd2))
* incorrect analytics code ([7345084](https://github.com/cloudinary-community/next-cloudinary/commit/7345084360101ae9bf7a5b9c33a17c17644ba182))
* log more to diagnore Trusted Publishers errors ([5883964](https://github.com/cloudinary-community/next-cloudinary/commit/58839646bf58344640e74c6a653e210c9c77b3f8))
* merge pull request [#632](https://github.com/cloudinary-community/next-cloudinary/issues/632) from SarthakJain29/updated_footer ([be68133](https://github.com/cloudinary-community/next-cloudinary/commit/be68133865d723b7e6a20ced3a406941b5f3cbc4))
* patch semantic-release for Trusted Publishers ([94f92a4](https://github.com/cloudinary-community/next-cloudinary/commit/94f92a4df678bdc6aef9ff49d034873ec5608a7c))
* preserve falsy values, stable keys, crash guard, and class typo in Table component ([78624dc](https://github.com/cloudinary-community/next-cloudinary/commit/78624dc4d23502bd0fdfaaa1cb331830bae8cf7a))
* prevent duplicate iframes on CldUploadWidget unmount/remount ([fd1f4d3](https://github.com/cloudinary-community/next-cloudinary/commit/fd1f4d311af36984897d8842cc66ee2d3681f8ae))
* prevent TypeError when open() called before widget script loads ([8722718](https://github.com/cloudinary-community/next-cloudinary/commit/8722718c7bf3691a7fa434220c242fb3a3c56717))
* qualify JSX.Element as React.JSX.Element, typecheck against React 19 ([ecc103d](https://github.com/cloudinary-community/next-cloudinary/commit/ecc103d7ab1213816bdeeacdba8d90d390cd92c6))
* remove unnecessary package-lock.json ([e5b9635](https://github.com/cloudinary-community/next-cloudinary/commit/e5b963537f860d35476374bfbdfc57a030676d41))
* resolve CldVideoPlayer fullscreen object-cover issue ([27e2dbb](https://github.com/cloudinary-community/next-cloudinary/commit/27e2dbb45c5d122b1d4ea067d2d565ca0a4a6d61)), closes [#433](https://github.com/cloudinary-community/next-cloudinary/issues/433)
* turn off "silly"logging ([80f5671](https://github.com/cloudinary-community/next-cloudinary/commit/80f5671d3c69b6a5c03b28b80ceac51355991b1f))
* **typo:** remove colon from Watch & Learn ([43fdeda](https://github.com/cloudinary-community/next-cloudinary/commit/43fdeda2b028dfa3b4194f63ecc56cc173afc035))
* url ([15179f7](https://github.com/cloudinary-community/next-cloudinary/commit/15179f7d768d4e2f57b207ca6973142adc15320d))


### Features

* add disableRemotePlayback prop ([2ae5b59](https://github.com/cloudinary-community/next-cloudinary/commit/2ae5b59a27a7177be3ee22502b52e8b3af030121))
* add Next.js 16 compatibility ([1c1ea9b](https://github.com/cloudinary-community/next-cloudinary/commit/1c1ea9b9c641bd000ba3f823009846a8902e6a47))
* create-cloudinary-next analytics ([#655](https://github.com/cloudinary-community/next-cloudinary/issues/655)) ([59de7e5](https://github.com/cloudinary-community/next-cloudinary/commit/59de7e512653b3e6ba0115a3180ffdb06da938ac))

# [7.0.0-beta.11](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.10...v7.0.0-beta.11) (2025-09-16)
## [6.19.3](https://github.com/cloudinary-community/next-cloudinary/compare/v6.19.2...v6.19.3) (2026-09-17)


### Bug Fixes

* updating util packages ([56910f1](https://github.com/cloudinary-community/next-cloudinary/commit/56910f17df76f1b061210d1c44d1d32a65679819))

# [7.0.0-beta.10](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.9...v7.0.0-beta.10) (2024-11-01)
* preserve falsy values, stable keys, crash guard, and class typo in Table component ([78624dc](https://github.com/cloudinary-community/next-cloudinary/commit/78624dc4d23502bd0fdfaaa1cb331830bae8cf7a))

## [6.19.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.19.1...v6.19.2) (2026-09-15)


### Bug Fixes

* add src type to CloudinaryLoaderCldOptions interface ([#552](https://github.com/cloudinary-community/next-cloudinary/issues/552)) ([74e1b96](https://github.com/cloudinary-community/next-cloudinary/commit/74e1b96e8d6f81135628c90a61ac6ac2584c3d4b)), closes [#425](https://github.com/cloudinary-community/next-cloudinary/issues/425)

# [7.0.0-beta.9](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.8...v7.0.0-beta.9) (2024-11-01)
* prevent TypeError when open() called before widget script loads ([8722718](https://github.com/cloudinary-community/next-cloudinary/commit/8722718c7bf3691a7fa434220c242fb3a3c56717))

## [6.19.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.19.0...v6.19.1) (2026-09-15)


### Bug Fixes

* upgrading to stable releases for url-loader and util packages ([1b9c160](https://github.com/cloudinary-community/next-cloudinary/commit/1b9c160dca04601d133b83d7dc15b34acccfa54f))

# [7.0.0-beta.8](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.7...v7.0.0-beta.8) (2024-11-01)
* prevent duplicate iframes on CldUploadWidget unmount/remount ([fd1f4d3](https://github.com/cloudinary-community/next-cloudinary/commit/fd1f4d311af36984897d8842cc66ee2d3681f8ae))

# [6.19.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.8...v6.19.0) (2026-09-10)


### Features

* add Next.js 16 compatibility ([1c1ea9b](https://github.com/cloudinary-community/next-cloudinary/commit/1c1ea9b9c641bd000ba3f823009846a8902e6a47))

## [6.18.8](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.7...v6.18.8) (2026-08-07)


### Bug Fixes

* incorrect analytics code ([7345084](https://github.com/cloudinary-community/next-cloudinary/commit/7345084360101ae9bf7a5b9c33a17c17644ba182))

## [6.18.7](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.6...v6.18.7) (2026-08-07)


### Bug Fixes

* remove unnecessary package-lock.json ([e5b9635](https://github.com/cloudinary-community/next-cloudinary/commit/e5b963537f860d35476374bfbdfc57a030676d41))
* turn off "silly"logging ([80f5671](https://github.com/cloudinary-community/next-cloudinary/commit/80f5671d3c69b6a5c03b28b80ceac51355991b1f))

## [6.18.6](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.5...v6.18.6) (2026-08-07)


### Bug Fixes

* Add missing repository URL field ([554e2a0](https://github.com/cloudinary-community/next-cloudinary/commit/554e2a0c70baa0d7aa1c4ee258ba281c6db77592))

## [6.18.5](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.4...v6.18.5) (2026-08-07)


### Bug Fixes

* CI environment variable collision blocked Trusted Publishers ([c334b0f](https://github.com/cloudinary-community/next-cloudinary/commit/c334b0f1ccab4538471f949c32f6c6b9973125fa))

## [6.18.4](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.3...v6.18.4) (2026-08-07)


### Bug Fixes

* bump action versions ([bf4544b](https://github.com/cloudinary-community/next-cloudinary/commit/bf4544b31560e020aca0eee6b5dfd02ad7b1fbe0))

## [6.18.3](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.2...v6.18.3) (2026-08-07)


### Bug Fixes

* add explicit npm install back ([cddc254](https://github.com/cloudinary-community/next-cloudinary/commit/cddc254587f2c2ec5f27a567c23e3fdc9f84d21c))

## [6.18.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.1...v6.18.2) (2026-08-07)


### Bug Fixes

* log more to diagnore Trusted Publishers errors ([5883964](https://github.com/cloudinary-community/next-cloudinary/commit/58839646bf58344640e74c6a653e210c9c77b3f8))

## [6.18.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.18.0...v6.18.1) (2026-08-07)


### Bug Fixes

* bump action-setup version ([52c8e95](https://github.com/cloudinary-community/next-cloudinary/commit/52c8e9554c2f006ce92d6834d0aa162733a9bda9))
* patch semantic-release for Trusted Publishers ([94f92a4](https://github.com/cloudinary-community/next-cloudinary/commit/94f92a4df678bdc6aef9ff49d034873ec5608a7c))

# [6.18.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.17.5...v6.18.0) (2026-08-07)


### Features

* create-cloudinary-next analytics ([#655](https://github.com/cloudinary-community/next-cloudinary/issues/655)) ([59de7e5](https://github.com/cloudinary-community/next-cloudinary/commit/59de7e512653b3e6ba0115a3180ffdb06da938ac))

## [6.17.5](https://github.com/cloudinary-community/next-cloudinary/compare/v6.17.4...v6.17.5) (2025-11-15)


### Bug Fixes

* **docs:** enable muted autoplay for YouTube video in “Watch & Learn” ([5ae810a](https://github.com/cloudinary-community/next-cloudinary/commit/5ae810a82c1c13ca991805c2ac0049af19aae380))

## [6.17.4](https://github.com/cloudinary-community/next-cloudinary/compare/v6.17.3...v6.17.4) (2025-11-07)


### Bug Fixes

* add missing alt text to What's Inside section for accessibility ([8559cdc](https://github.com/cloudinary-community/next-cloudinary/commit/8559cdcdb85a518e9e8051cbbff938fb3ec6a7a8))

## [6.17.3](https://github.com/cloudinary-community/next-cloudinary/compare/v6.17.2...v6.17.3) (2025-11-06)


### Bug Fixes

* correct undefined variable reference in error handler ([d48fb7c](https://github.com/cloudinary-community/next-cloudinary/commit/d48fb7c82c722c8ecb4de4896cbedd4cb655d8b8))

## [6.17.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.17.1...v6.17.2) (2025-11-06)


### Bug Fixes

* **docs:** use Tailwind italic for HeaderImage caption ([b4417f5](https://github.com/cloudinary-community/next-cloudinary/commit/b4417f5d2ce6cf67e562990685e3f5cc1f4f55e2))

## [6.17.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.17.0...v6.17.1) (2025-11-04)


### Bug Fixes

* implement useUploadWidgetId with React 18 useId and fallback ([966198c](https://github.com/cloudinary-community/next-cloudinary/commit/966198c01a5a0a4f548f7338f1a539ba7e20fdd2))

# [6.17.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.16.3...v6.17.0) (2025-10-28)


### Features

* add disableRemotePlayback prop ([2ae5b59](https://github.com/cloudinary-community/next-cloudinary/commit/2ae5b59a27a7177be3ee22502b52e8b3af030121))

## [6.16.3](https://github.com/cloudinary-community/next-cloudinary/compare/v6.16.2...v6.16.3) (2025-10-27)


### Bug Fixes

* merge pull request [#632](https://github.com/cloudinary-community/next-cloudinary/issues/632) from SarthakJain29/updated_footer ([be68133](https://github.com/cloudinary-community/next-cloudinary/commit/be68133865d723b7e6a20ced3a406941b5f3cbc4))

## [6.16.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.16.1...v6.16.2) (2025-10-21)


### Bug Fixes

* resolve CldVideoPlayer fullscreen object-cover issue ([27e2dbb](https://github.com/cloudinary-community/next-cloudinary/commit/27e2dbb45c5d122b1d4ea067d2d565ca0a4a6d61)), closes [#433](https://github.com/cloudinary-community/next-cloudinary/issues/433)

## [6.16.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.16.0...v6.16.1) (2025-10-17)


### Bug Fixes

* **typo:** remove colon from Watch & Learn ([43fdeda](https://github.com/cloudinary-community/next-cloudinary/commit/43fdeda2b028dfa3b4194f63ecc56cc173afc035))
* url ([15179f7](https://github.com/cloudinary-community/next-cloudinary/commit/15179f7d768d4e2f57b207ca6973142adc15320d))

# [6.16.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.15.0...v6.16.0) (2024-10-22)


### Bug Fixes

* lockfile ([cb44682](https://github.com/cloudinary-community/next-cloudinary/commit/cb4468258a0589dabc614ccbf5014d4d37e365de))


### Features

* nextjs 15 support in package.json ([fb75bff](https://github.com/cloudinary-community/next-cloudinary/commit/fb75bffabc41390339c2b5dc3cd754e473d5674e))

# [7.0.0-beta.7](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.6...v7.0.0-beta.7) (2024-10-31)

### Bug Fixes

* upgrading util packages, fixing prop definitions ([94e9e87](https://github.com/cloudinary-community/next-cloudinary/commit/94e9e87d69565dccf1c2a7c62617b26ef1c7c6f3))

# [7.0.0-beta.6](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.5...v7.0.0-beta.6) (2024-10-31)


### Bug Fixes

* oops, pnpm lock ([d2e115e](https://github.com/cloudinary-community/next-cloudinary/commit/d2e115ea51b7ab689c9e730e76a0ff66a5b48c5c))
* upgrading url-loader to new beta ([edeee00](https://github.com/cloudinary-community/next-cloudinary/commit/edeee003fd5d1169fe20ccf54e646bf35467c7a3))

# [7.0.0-beta.5](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.4...v7.0.0-beta.5) (2024-10-25)


### Bug Fixes

* upgrading util packages to beta which refactors type system and how props are exported ([08a60de](https://github.com/cloudinary-community/next-cloudinary/commit/08a60de07288a9594efd3f9b4d20a6234dc89446))

# [7.0.0-beta.4](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.3...v7.0.0-beta.4) (2024-10-15)


### Features

* Log x-cld-error on image error ([#553](https://github.com/cloudinary-community/next-cloudinary/issues/553)) ([711c759](https://github.com/cloudinary-community/next-cloudinary/commit/711c75989d30ef544f69914efdb961bd0963d492)), closes [#512](https://github.com/cloudinary-community/next-cloudinary/issues/512)

# [7.0.0-beta.3](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.2...v7.0.0-beta.3) (2024-10-14)

### Bug Fixes

* removed ts-ignore ([#535](https://github.com/cloudinary-community/next-cloudinary/issues/535)) ([32931c9](https://github.com/cloudinary-community/next-cloudinary/commit/32931c9f0aab70a03df8e4f0bca05a56f5d75210)), closes [#426](https://github.com/cloudinary-community/next-cloudinary/issues/426)
* use more proper type to derive `CldVideoPlayerProps` ([#537](https://github.com/cloudinary-community/next-cloudinary/issues/537)) ([65c3dd1](https://github.com/cloudinary-community/next-cloudinary/commit/65c3dd199176cd91d43161289672381b8c640b68))
* lockfile ([cb44682](https://github.com/cloudinary-community/next-cloudinary/commit/cb4468258a0589dabc614ccbf5014d4d37e365de))

### Features

* added unique id generation using React's `useId()` hook ([#529](https://github.com/cloudinary-community/next-cloudinary/issues/529)) ([682f4c2](https://github.com/cloudinary-community/next-cloudinary/commit/682f4c22cf7ed710383b34a9f52cf3db05bd1fb1)), closes [#493](https://github.com/cloudinary-community/next-cloudinary/issues/493)

# [7.0.0-beta.2](https://github.com/cloudinary-community/next-cloudinary/compare/v7.0.0-beta.1...v7.0.0-beta.2) (2024-10-03)

* Switch to Preconstruct for library building ([#520](https://github.com/cloudinary-community/next-cloudinary/issues/520)) ([a35a928](https://github.com/cloudinary-community/next-cloudinary/commit/a35a92872dc2e78626060e977b2bf7b1b60856dd))

# [7.0.0-beta.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.13.0...v7.0.0-beta.1) (2024-09-27)

### Features
* make sure to publish types ([#528](https://github.com/cloudinary-community/next-cloudinary/issues/528)) ([b1d1f61](https://github.com/cloudinary-community/next-cloudinary/commit/b1d1f61ba086959f05d0d3bcd08747c7e2b33abc))

### BREAKING CHANGES

* New build tool, no longer requires `use client` directive, marking as breaking for safety
* use more proper type to derive `CldVideoPlayerProps` ([#537](https://github.com/cloudinary-community/next-cloudinary/issues/537)) ([65c3dd1](https://github.com/cloudinary-community/next-cloudinary/commit/65c3dd199176cd91d43161289672381b8c640b68))

# [6.16.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.15.0...v6.16.0) (2024-10-22)

* nextjs 15 support in package.json ([fb75bff](https://github.com/cloudinary-community/next-cloudinary/commit/fb75bffabc41390339c2b5dc3cd754e473d5674e))

# [6.15.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.14.2...v6.15.0) (2024-10-15)


### Features

* Log x-cld-error on image error ([#553](https://github.com/cloudinary-community/next-cloudinary/issues/553)) ([711c759](https://github.com/cloudinary-community/next-cloudinary/commit/711c75989d30ef544f69914efdb961bd0963d492)), closes [#512](https://github.com/cloudinary-community/next-cloudinary/issues/512)

## [6.14.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.14.1...v6.14.2) (2024-10-14)


### Bug Fixes

* use more proper type to derive `CldVideoPlayerProps` ([#537](https://github.com/cloudinary-community/next-cloudinary/issues/537)) ([65c3dd1](https://github.com/cloudinary-community/next-cloudinary/commit/65c3dd199176cd91d43161289672381b8c640b68))

## [6.14.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.14.0...v6.14.1) (2024-10-04)

## [6.14.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.14.1...v6.14.2) (2024-10-14)

## [6.14.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.14.0...v6.14.1) (2024-10-04)

### Bug Fixes

* removed ts-ignore ([#535](https://github.com/cloudinary-community/next-cloudinary/issues/535)) ([32931c9](https://github.com/cloudinary-community/next-cloudinary/commit/32931c9f0aab70a03df8e4f0bca05a56f5d75210)), closes [#426](https://github.com/cloudinary-community/next-cloudinary/issues/426)


# [6.14.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.13.0...v6.14.0) (2024-10-03)

* added unique id generation using React's `useId()` hook ([#529](https://github.com/cloudinary-community/next-cloudinary/issues/529)) ([682f4c2](https://github.com/cloudinary-community/next-cloudinary/commit/682f4c22cf7ed710383b34a9f52cf3db05bd1fb1)), closes [#493](https://github.com/cloudinary-community/next-cloudinary/issues/493)


# [6.13.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.12.0...v6.13.0) (2024-09-13)

### Features

* Captions & Subtitles, URL Default Version, TS Config Tweaks ([#517](https://github.com/cloudinary-community/next-cloudinary/issues/517)) ([386c74d](https://github.com/cloudinary-community/next-cloudinary/commit/386c74d3a5bdf2088710c79c8920f9fe12e76cf1)), closes [#430](https://github.com/cloudinary-community/next-cloudinary/issues/430) [#515](https://github.com/cloudinary-community/next-cloudinary/issues/515)

# [6.12.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.11.0...v6.12.0) (2024-09-04)


### Features

* Coordinates-based Cropping ([#509](https://github.com/cloudinary-community/next-cloudinary/issues/509)) ([9b6b9dd](https://github.com/cloudinary-community/next-cloudinary/commit/9b6b9dd7f673ad436325466da2a6892b99339470)), closes [#507](https://github.com/cloudinary-community/next-cloudinary/issues/507) [#481](https://github.com/cloudinary-community/next-cloudinary/issues/481)

# [6.11.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.10.2...v6.11.0) (2024-08-28)


### Features

* Extract ([#505](https://github.com/cloudinary-community/next-cloudinary/issues/505)) ([04691f5](https://github.com/cloudinary-community/next-cloudinary/commit/04691f5dad6804cc82af7de7fcdc398160adbe12))

## [6.10.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.10.1...v6.10.2) (2024-08-28)


### Bug Fixes

* Cleanup - pollForProcessingImage, preserveTransformations ([#504](https://github.com/cloudinary-community/next-cloudinary/issues/504)) ([c71ca67](https://github.com/cloudinary-community/next-cloudinary/commit/c71ca67dc8a3346a633e1520db88316c207ce51f))

## [6.10.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.10.0...v6.10.1) (2024-08-21)


### Bug Fixes

* Fixes CldVideoPlayer aspect ratio undefined ([#500](https://github.com/cloudinary-community/next-cloudinary/issues/500)) ([5a15289](https://github.com/cloudinary-community/next-cloudinary/commit/5a15289a6dd58995c694a33ecd4e11f3b9dc1078)), closes [#499](https://github.com/cloudinary-community/next-cloudinary/issues/499)

# [6.10.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.9.0...v6.10.0) (2024-08-07)


### Features

* Upload Widget Cleanup ([#492](https://github.com/cloudinary-community/next-cloudinary/issues/492)) ([19413ed](https://github.com/cloudinary-community/next-cloudinary/commit/19413edc1cfae8d91eb6efe2c2110a6281b60940)), closes [#495](https://github.com/cloudinary-community/next-cloudinary/issues/495)

# [6.9.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.8.0...v6.9.0) (2024-08-02)


### Features

* Generative Replace Background ([#494](https://github.com/cloudinary-community/next-cloudinary/issues/494)) ([90c0c0a](https://github.com/cloudinary-community/next-cloudinary/commit/90c0c0abbb1478fb692c93320c01532690337dcd))

# [6.8.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.7.0...v6.8.0) (2024-08-02)


### Features

* URL Loader Types, React beta and Next.js rc ([#490](https://github.com/cloudinary-community/next-cloudinary/issues/490)) ([fd961e3](https://github.com/cloudinary-community/next-cloudinary/commit/fd961e3b57cde1054f0e81c40ac5f2c3f879e930))

# [6.7.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.6.2...v6.7.0) (2024-07-30)


### Features

* Action Props for CldUploadWidget ([#487](https://github.com/cloudinary-community/next-cloudinary/issues/487)) ([ea29cf3](https://github.com/cloudinary-community/next-cloudinary/commit/ea29cf397b61396788adeb5d57a9d253c7196ae9)), closes [#486](https://github.com/cloudinary-community/next-cloudinary/issues/486)

## [6.6.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.6.1...v6.6.2) (2024-05-24)


### Bug Fixes

* upgrading url-loader to pull in fix for secure distribution parsing ([fb34a8b](https://github.com/cloudinary-community/next-cloudinary/commit/fb34a8b840dfd8bb53aafbf96c43cbe2b37d4f75))

## [6.6.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.6.0...v6.6.1) (2024-05-24)


### Bug Fixes

* adding config to CLD_OPTIONS to avoid it being added to the DOM ([528d69e](https://github.com/cloudinary-community/next-cloudinary/commit/528d69e29f85cdc55c725429f96f9098f1f93e58))

# [6.6.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.5.2...v6.6.0) (2024-05-23)


### Features

* v6.6.0 - CldVideoPlayer getVideoPlayerOptions ([#477](https://github.com/cloudinary-community/next-cloudinary/issues/477)) ([#478](https://github.com/cloudinary-community/next-cloudinary/issues/478)) ([b07fe7f](https://github.com/cloudinary-community/next-cloudinary/commit/b07fe7f864569ccda4719c9c06f8cbeb52576e20))

# [6.6.0-beta.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.5.2...v6.6.0-beta.1) (2024-05-23)


### Features

* CldVideoPlayer - getVideoPlayerOptions ([#477](https://github.com/cloudinary-community/next-cloudinary/issues/477)) ([4ad73c5](https://github.com/cloudinary-community/next-cloudinary/commit/4ad73c5ec881cfa68e0ba65c6ba59ffa057c12f1))

## [6.5.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.5.1...v6.5.2) (2024-05-06)


### Bug Fixes

* ChaptersButton Types ([#473](https://github.com/cloudinary-community/next-cloudinary/issues/473)) ([10ba89c](https://github.com/cloudinary-community/next-cloudinary/commit/10ba89cd598d5fdd5029e962c591c5967d00bfdb)), closes [#469](https://github.com/cloudinary-community/next-cloudinary/issues/469)

## [6.5.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.5.0...v6.5.1) (2024-04-17)


### Bug Fixes

* Fixes getCldVideoUrl Safari Bug ([#468](https://github.com/cloudinary-community/next-cloudinary/issues/468)) ([2d3d953](https://github.com/cloudinary-community/next-cloudinary/commit/2d3d953bf1ee4968e1287a1a3720d8f9e3ac1409)), closes [#467](https://github.com/cloudinary-community/next-cloudinary/issues/467)

# [6.5.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.4.1...v6.5.0) (2024-04-11)


### Features

* Secure Distribution / Cname Environment Variables, CldVideoPlayer Config ([#466](https://github.com/cloudinary-community/next-cloudinary/issues/466)) ([9cafdac](https://github.com/cloudinary-community/next-cloudinary/commit/9cafdac56345b3524970994c3ee27b1b0826b852)), closes [#465](https://github.com/cloudinary-community/next-cloudinary/issues/465) [#464](https://github.com/cloudinary-community/next-cloudinary/issues/464)

## [6.4.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.4.0...v6.4.1) (2024-04-09)


### Bug Fixes

* upgrading URL loader to pull in crop auto enum value ([f1a16c5](https://github.com/cloudinary-community/next-cloudinary/commit/f1a16c555122143b9da72575ce2cfbc5d0ec3e1a))

# [6.4.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.3.0...v6.4.0) (2024-04-08)


### Features

* Video Player 1.11.1 ([#461](https://github.com/cloudinary-community/next-cloudinary/issues/461)) ([68f7f52](https://github.com/cloudinary-community/next-cloudinary/commit/68f7f52db7b2219f19c25c1e9aa67aee8d3bef8d))

# [6.3.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.2.1...v6.3.0) (2024-03-12)


### Features

* Video Player Picture-in-Picture, Updated Examples ([#456](https://github.com/cloudinary-community/next-cloudinary/issues/456)) ([851687c](https://github.com/cloudinary-community/next-cloudinary/commit/851687c07cfaf0c7dafde2b12f19c5056bf5a75f))

## [6.2.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.2.0...v6.2.1) (2024-03-08)


### Bug Fixes

* Fixes quality type of CldImage component ([#454](https://github.com/cloudinary-community/next-cloudinary/issues/454)) ([3c5789a](https://github.com/cloudinary-community/next-cloudinary/commit/3c5789a8318ca443b8b72cb1ba38f42893ca9a54)), closes [#449](https://github.com/cloudinary-community/next-cloudinary/issues/449)

# [6.2.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.1.1...v6.2.0) (2024-03-06)


### Features

* Fixes auto format and quality overriding raw transformations configuration ([#452](https://github.com/cloudinary-community/next-cloudinary/issues/452)) ([b908710](https://github.com/cloudinary-community/next-cloudinary/commit/b908710d1563cf7eb07fba5e39fd98b55bab9c25))

## [6.1.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.1.0...v6.1.1) (2024-03-06)


### Bug Fixes

* Fixes missing quality type of string ([#451](https://github.com/cloudinary-community/next-cloudinary/issues/451)) ([eda5637](https://github.com/cloudinary-community/next-cloudinary/commit/eda563712b4402f9ca4bcf9ad8aa336823853a0f)), closes [#449](https://github.com/cloudinary-community/next-cloudinary/issues/449)

# [6.1.0](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.1...v6.1.0) (2024-03-05)


### Features

* Generative Enhance, Angle, Loop, Fixes ([#448](https://github.com/cloudinary-community/next-cloudinary/issues/448)) ([929cdb8](https://github.com/cloudinary-community/next-cloudinary/commit/929cdb8383ceebb21e35324648e1046e195e25b5)), closes [#447](https://github.com/cloudinary-community/next-cloudinary/issues/447)

## [6.0.1](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0...v6.0.1) (2024-02-26)


### Bug Fixes

* Upgrading URL Loader package from Beta ([#443](https://github.com/cloudinary-community/next-cloudinary/issues/443)) ([7fb9568](https://github.com/cloudinary-community/next-cloudinary/commit/7fb95684b0fdfae1a32cf895bbcdba46258dfd03))

# [6.0.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.20.0...v6.0.0) (2024-02-26)


### Features

* v6.0.0 ([#407](https://github.com/cloudinary-community/next-cloudinary/issues/407)) ([f10ec96](https://github.com/cloudinary-community/next-cloudinary/commit/f10ec96ee908d114d4da40671f8d4c36cc1713ec)), closes [#363](https://github.com/cloudinary-community/next-cloudinary/issues/363) [#379](https://github.com/cloudinary-community/next-cloudinary/issues/379) [#419](https://github.com/cloudinary-community/next-cloudinary/issues/419) [#327](https://github.com/cloudinary-community/next-cloudinary/issues/327)


### BREAKING CHANGES

* Removes 2-stage cropping and resizing, type and prop deprecations, and more - see Changelog on next.cloudinary.dev

# [6.0.0-beta.19](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.18...v6.0.0-beta.19) (2024-02-24)


### Features

* Revert Subpath Imports ([#440](https://github.com/cloudinary-community/next-cloudinary/issues/440)) ([b569709](https://github.com/cloudinary-community/next-cloudinary/commit/b5697095d28050c27f994db54980a67e92200c83))

# [6.0.0-beta.18](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.17...v6.0.0-beta.18) (2024-02-24)


### Features

* attempting to fix package.json import ([993115d](https://github.com/cloudinary-community/next-cloudinary/commit/993115dd9b488292fa178baf65018598b588e3f4))

# [6.0.0-beta.17](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.16...v6.0.0-beta.17) (2024-02-24)


### Features

* Fix Subpath Imports & Config ([#439](https://github.com/cloudinary-community/next-cloudinary/issues/439)) ([99786db](https://github.com/cloudinary-community/next-cloudinary/commit/99786dba79fcd73061c6e823473d0c96389e0b0c))

# [6.0.0-beta.16](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.15...v6.0.0-beta.16) (2024-02-23)


### Features

* CldOgImage fix, updating SEO in docs ([f8ce7e0](https://github.com/cloudinary-community/next-cloudinary/commit/f8ce7e03113812678712bd405c17349fa5b150bd))

# [6.0.0-beta.15](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.14...v6.0.0-beta.15) (2024-02-23)


### Features

* Homepage Updates ([#438](https://github.com/cloudinary-community/next-cloudinary/issues/438)) ([8958e52](https://github.com/cloudinary-community/next-cloudinary/commit/8958e523052a030301d559edf954a99408e854e8))

# [6.0.0-beta.14](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.13...v6.0.0-beta.14) (2024-02-23)


### Features

* import paths for next modules, removing head from video player ([f442385](https://github.com/cloudinary-community/next-cloudinary/commit/f442385ec62a6162317436fd12babbba5ca82510))

# [6.0.0-beta.13](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.12...v6.0.0-beta.13) (2024-02-22)


### Features

* Assert JSON on package.json imports, import Image from Next.js directly ([#437](https://github.com/cloudinary-community/next-cloudinary/issues/437)) ([a4b4017](https://github.com/cloudinary-community/next-cloudinary/commit/a4b4017eaab7742b351a9904527916119e834850))

# [6.0.0-beta.12](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.11...v6.0.0-beta.12) (2024-02-22)


### Features

* Subpath Imports ([#436](https://github.com/cloudinary-community/next-cloudinary/issues/436)) ([4a202e2](https://github.com/cloudinary-community/next-cloudinary/commit/4a202e2d1576d151a52e3fb2c5b8cadfbe91b621))

# [6.0.0-beta.11](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.10...v6.0.0-beta.11) (2024-02-22)


### Features

* applying analytics to video urls ([bf3059e](https://github.com/cloudinary-community/next-cloudinary/commit/bf3059eef2d267da1427454d5c17d85889aab19f))

# [6.0.0-beta.10](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.9...v6.0.0-beta.10) (2024-02-22)


### Features

* fixing analytics bug ([e868afd](https://github.com/cloudinary-community/next-cloudinary/commit/e868afd19f81552d7aec3b7a90e88786c672c633))

# [6.0.0-beta.9](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.8...v6.0.0-beta.9) (2024-02-22)


### Features

* Remove Default 2-Stage Image Sizing ([#431](https://github.com/cloudinary-community/next-cloudinary/issues/431)) ([b8de6f0](https://github.com/cloudinary-community/next-cloudinary/commit/b8de6f055c8c2641b1990ae60c8d5092b9381b23))


### BREAKING CHANGES

* Changes how cropping fundamentally works, introduces new functionality behind crop prop

# [6.0.0-beta.8](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.7...v6.0.0-beta.8) (2024-01-25)


### Features

* CldUploadWidget Events Normalization ([#424](https://github.com/cloudinary-community/next-cloudinary/issues/424)) ([df7f587](https://github.com/cloudinary-community/next-cloudinary/commit/df7f587c8fc5b33b0e3e24a0aea0746434249b6e))

# [6.0.0-beta.7](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.6...v6.0.0-beta.7) (2024-01-24)


### Features

* Manage Native Types from @cloudinary-util/types ([#421](https://github.com/cloudinary-community/next-cloudinary/issues/421)) ([fbb4608](https://github.com/cloudinary-community/next-cloudinary/commit/fbb46085a0208766245f71f4b63856d1f3826603))

# [6.0.0-beta.6](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.5...v6.0.0-beta.6) (2024-01-19)


### Bug Fixes

* Publish Branch ([#420](https://github.com/cloudinary-community/next-cloudinary/issues/420)) ([ababfb7](https://github.com/cloudinary-community/next-cloudinary/commit/ababfb794716f419375ab4f8ceda616a6c2217f4))

# [6.0.0-beta.5](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.4...v6.0.0-beta.5) (2024-01-19)


### Features

* PNPM ([#419](https://github.com/cloudinary-community/next-cloudinary/issues/419)) ([d607e10](https://github.com/cloudinary-community/next-cloudinary/commit/d607e10a183d463ef6c367e1d656d06f38f88cb5)), closes [#408](https://github.com/cloudinary-community/next-cloudinary/issues/408)

# [6.0.0-beta.4](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.3...v6.0.0-beta.4) (2024-01-19)


### Features

* Add Content-Type to CldUploadWidget Signature Headers ([#418](https://github.com/cloudinary-community/next-cloudinary/issues/418)) ([4f86a20](https://github.com/cloudinary-community/next-cloudinary/commit/4f86a2066732337506c8d386fdf79fa6dfd04f2f))


### BREAKING CHANGES

* CldUploadWidget signature endpoint now sets content-type as application/json

# [6.0.0-beta.3](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.2...v6.0.0-beta.3) (2024-01-19)


### Features

* Export CldUploadWidgetInfo Type ([#413](https://github.com/cloudinary-community/next-cloudinary/issues/413)) ([8058c5c](https://github.com/cloudinary-community/next-cloudinary/commit/8058c5ce8e7c399cde46eff7d3628a5495ce7d7d)), closes [#412](https://github.com/cloudinary-community/next-cloudinary/issues/412)
* Updates URL Loader, Fixes Comma Encoding ([#415](https://github.com/cloudinary-community/next-cloudinary/issues/415)) ([25d2228](https://github.com/cloudinary-community/next-cloudinary/commit/25d2228a6f750ef32415c5b98c10b3ee7b32ad4e)), closes [#414](https://github.com/cloudinary-community/next-cloudinary/issues/414)

# [6.0.0-beta.2](https://github.com/cloudinary-community/next-cloudinary/compare/v6.0.0-beta.1...v6.0.0-beta.2) (2024-01-16)

### Features

* deprecating GetCldImageUrl and GetCldOgImageUrl types ([2e4f7e1](https://github.com/cloudinary-community/next-cloudinary/commit/2e4f7e10b22e76739cd4af7b1bc7327280324df3))
* removing autoPlay prop (with capital p) in favor of autoplay ([393b2e1](https://github.com/cloudinary-community/next-cloudinary/commit/393b2e16387ad8cd3c6584f077964ad4373316a1))

# [6.0.0-beta.1](https://github.com/cloudinary-community/next-cloudinary/compare/v5.18.0...v6.0.0-beta.1) (2024-01-16)

* Updates URL Loader to 4.0 ([#406](https://github.com/cloudinary-community/next-cloudinary/issues/406)) ([26789ee](https://github.com/cloudinary-community/next-cloudinary/commit/26789ee512aaf782895963c2fff799577245cb81))

### BREAKING CHANGES

* Updates URL Loader to new major version

# [5.20.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.19.0...v5.20.0) (2024-01-19)

* Updates URL Loader, Fixes Comma Encoding ([#415](https://github.com/cloudinary-community/next-cloudinary/issues/415)) ([25d2228](https://github.com/cloudinary-community/next-cloudinary/commit/25d2228a6f750ef32415c5b98c10b3ee7b32ad4e)), closes [#414](https://github.com/cloudinary-community/next-cloudinary/issues/414)

# [5.19.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.18.0...v5.19.0) (2024-01-17)

### Features

* Export CldUploadWidgetInfo Type ([#413](https://github.com/cloudinary-community/next-cloudinary/issues/413)) ([8058c5c](https://github.com/cloudinary-community/next-cloudinary/commit/8058c5ce8e7c399cde46eff7d3628a5495ce7d7d)), closes [#412](https://github.com/cloudinary-community/next-cloudinary/issues/412)

# [5.18.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.17.0...v5.18.0) (2024-01-05)

### Features

* Add Types for CldUploadWidget options.detection and results.info ([#396](https://github.com/cloudinary-community/next-cloudinary/issues/396)) ([079911b](https://github.com/cloudinary-community/next-cloudinary/commit/079911b22ddfe10abdef7704c47715300c99eb0c)), closes [#397](https://github.com/cloudinary-community/next-cloudinary/issues/397)


# [5.17.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.16.0...v5.17.0) (2024-01-02)

### Features

* Reverts Subpath Imports ([#393](https://github.com/cloudinary-community/next-cloudinary/issues/393)) ([5b4a158](https://github.com/cloudinary-community/next-cloudinary/commit/5b4a158832a26f5a0df0ee21ba8cd016b3f20475)), closes [#363](https://github.com/cloudinary-community/next-cloudinary/issues/363) [#387](https://github.com/cloudinary-community/next-cloudinary/issues/387)

# [5.16.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.15.0...v5.16.0) (2023-12-21)


### Features

* Adds assetType as available CldImage configuration ([#378](https://github.com/cloudinary-community/next-cloudinary/issues/378)) ([6f9fd6e](https://github.com/cloudinary-community/next-cloudinary/commit/6f9fd6e285af861a3901a28a1e471561d7dbd379))

# [5.15.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.14.1...v5.15.0) (2023-12-21)


### Features

* CldVideoPlayer Localization ([#385](https://github.com/cloudinary-community/next-cloudinary/issues/385)) ([3845399](https://github.com/cloudinary-community/next-cloudinary/commit/3845399bdcecea8b7703a51fb11e9b6586fa65c1)), closes [#384](https://github.com/cloudinary-community/next-cloudinary/issues/384)

## [5.14.1](https://github.com/cloudinary-community/next-cloudinary/compare/v5.14.0...v5.14.1) (2023-12-21)


### Bug Fixes

* Fixes cld-video-player.css import error ([#383](https://github.com/cloudinary-community/next-cloudinary/issues/383)) ([d8f016d](https://github.com/cloudinary-community/next-cloudinary/commit/d8f016dbcf30f749a9c5a7faf8773172416c114f)), closes [#382](https://github.com/cloudinary-community/next-cloudinary/issues/382)

# [5.14.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.13.0...v5.14.0) (2023-12-20)


### Features

* respect browser standard autoplay props ([#319](https://github.com/cloudinary-community/next-cloudinary/issues/319)) ([#350](https://github.com/cloudinary-community/next-cloudinary/issues/350)) ([614dd81](https://github.com/cloudinary-community/next-cloudinary/commit/614dd816553c07722492ac1ec0e3b1de462fd6da))

# [5.13.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.12.0...v5.13.0) (2023-12-12)


### Features

* Add subpath import for helpers ([bb331af](https://github.com/cloudinary-community/next-cloudinary/commit/bb331af00a86c57d24a358eba6be07df3a3a3583))

# [5.12.0-beta.2](https://github.com/cloudinary-community/next-cloudinary/compare/v5.12.0-beta.1...v5.12.0-beta.2) (2023-12-12)

### Features

* adding cjs to root of project for node10 ([#374](https://github.com/cloudinary-community/next-cloudinary/issues/374)) ([7bdba72](https://github.com/cloudinary-community/next-cloudinary/commit/7bdba728d539f3e8805d73305afb45c0429dd4ae))

# [5.12.0-beta.1](https://github.com/cloudinary-community/next-cloudinary/compare/v5.11.0...v5.12.0-beta.1) (2023-12-11)

### Features

* updating import, forcing feat ([1f55d36](https://github.com/cloudinary-community/next-cloudinary/commit/1f55d36b0abdc6a94e65fc3a642fac43b7f35564))

# [5.12.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.11.0...v5.12.0) (2023-12-11)

### Features

* URL Loader Updates ([#373](https://github.com/cloudinary-community/next-cloudinary/issues/373)) ([ddd7c26](https://github.com/cloudinary-community/next-cloudinary/commit/ddd7c262e0a4988949fde6e2a592d6b6a24b4365))

# [5.11.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.10.0...v5.11.0) (2023-12-07)


### Features

* Generative Remove, Recolor, and Restore ([#362](https://github.com/cloudinary-community/next-cloudinary/issues/362)) ([8847e90](https://github.com/cloudinary-community/next-cloudinary/commit/8847e90210aa484c226c3184e779e567abee4403)), closes [#361](https://github.com/cloudinary-community/next-cloudinary/issues/361)

# [5.10.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.9.0...v5.10.0) (2023-11-30)


### Features

* Show error if cloudname is not set ([#353](https://github.com/cloudinary-community/next-cloudinary/issues/353)) ([053beb7](https://github.com/cloudinary-community/next-cloudinary/commit/053beb73575f21b407355aafe222f73fd0dd5ae1)), closes [#264](https://github.com/cloudinary-community/next-cloudinary/issues/264) [#264](https://github.com/cloudinary-community/next-cloudinary/issues/264) [#264](https://github.com/cloudinary-community/next-cloudinary/issues/264)

# [5.9.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.8.0...v5.9.0) (2023-11-30)


### Features

* Aspect Ratio ([#357](https://github.com/cloudinary-community/next-cloudinary/issues/357)) ([257248e](https://github.com/cloudinary-community/next-cloudinary/commit/257248e5d39fad28f463a50547dde15a5bc4d04c)), closes [#352](https://github.com/cloudinary-community/next-cloudinary/issues/352)

# [5.8.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.7.0...v5.8.0) (2023-11-29)


### Features

* Fixes CldUploadWidget onError Callback, Updates Video Player CSS to copy .min.css ([#356](https://github.com/cloudinary-community/next-cloudinary/issues/356)) ([652fc7e](https://github.com/cloudinary-community/next-cloudinary/commit/652fc7eba6621924e91455a91abda6d8875a666e)), closes [#355](https://github.com/cloudinary-community/next-cloudinary/issues/355)

# [5.7.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.6.0...v5.7.0) (2023-11-15)


### Features

* CldVideoPlayer custom CNAME ([#348](https://github.com/cloudinary-community/next-cloudinary/issues/348)) ([bcb54c6](https://github.com/cloudinary-community/next-cloudinary/commit/bcb54c6e9c7c17b11d94399ff9aacb1c5c49285f)), closes [#347](https://github.com/cloudinary-community/next-cloudinary/issues/347)

# [5.6.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.5.1...v5.6.0) (2023-11-10)


### Features

* Allow CldVideoPlayer Fully Extend Cloudinary Video Player API reference Paramenters and Props ([#338](https://github.com/cloudinary-community/next-cloudinary/issues/338)) ([cf5cf1a](https://github.com/cloudinary-community/next-cloudinary/commit/cf5cf1a9ce346455f6743762e80459920a4097fe)), closes [#283](https://github.com/cloudinary-community/next-cloudinary/issues/283)

## [5.5.1](https://github.com/cloudinary-community/next-cloudinary/compare/v5.5.0...v5.5.1) (2023-11-10)


### Bug Fixes

* Fixes undefined error when calling destroy from CldUploadWidget ([#345](https://github.com/cloudinary-community/next-cloudinary/issues/345)) ([7b47d67](https://github.com/cloudinary-community/next-cloudinary/commit/7b47d6705072784e1d9a90ece1472bdad2a363c0)), closes [#344](https://github.com/cloudinary-community/next-cloudinary/issues/344)

# [5.5.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.4.0...v5.5.0) (2023-11-10)


### Features

* Default Image ([#343](https://github.com/cloudinary-community/next-cloudinary/issues/343)) ([a118ae1](https://github.com/cloudinary-community/next-cloudinary/commit/a118ae1cf9ed23dcfb42115187a8cd798e010dbc)), closes [#340](https://github.com/cloudinary-community/next-cloudinary/issues/340)

# [5.4.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.3.0...v5.4.0) (2023-11-09)


### Features

* dispose of upload widget and video player instance on unmount ([#317](https://github.com/cloudinary-community/next-cloudinary/issues/317)) ([a313b7a](https://github.com/cloudinary-community/next-cloudinary/commit/a313b7af3bda40ef37418026d162abd59005a59d)), closes [#279](https://github.com/cloudinary-community/next-cloudinary/issues/279) [#279](https://github.com/cloudinary-community/next-cloudinary/issues/279)

# [5.3.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.2.0...v5.3.0) (2023-11-03)


### Features

* Video Poster ([#337](https://github.com/cloudinary-community/next-cloudinary/issues/337)) ([077abcf](https://github.com/cloudinary-community/next-cloudinary/commit/077abcf4b73aac07e578060cd3a572f247a8aac1)), closes [#2](https://github.com/cloudinary-community/next-cloudinary/issues/2) [#322](https://github.com/cloudinary-community/next-cloudinary/issues/322)

# [5.2.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.1.0...v5.2.0) (2023-11-01)


### Features

* Strict Transformations ([#336](https://github.com/cloudinary-community/next-cloudinary/issues/336)) ([6ca2a2a](https://github.com/cloudinary-community/next-cloudinary/commit/6ca2a2a6044f45462c0e73f725c2f0e7a12a5033)), closes [#324](https://github.com/cloudinary-community/next-cloudinary/issues/324)

# [5.1.0](https://github.com/cloudinary-community/next-cloudinary/compare/v5.0.0...v5.1.0) (2023-11-01)


### Features

* Generative Replace ([f9d1de2](https://github.com/cloudinary-community/next-cloudinary/commit/f9d1de209d06553be77310f72192b0e9253d5772))

# [5.0.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.28.0...v5.0.0) (2023-10-30)


### Features

* Next.js 14 ([#329](https://github.com/cloudinary-community/next-cloudinary/issues/329)) ([a430fff](https://github.com/cloudinary-community/next-cloudinary/commit/a430fff13886a16995c3ec57a81e3526116a380b)), closes [#328](https://github.com/cloudinary-community/next-cloudinary/issues/328)


### BREAKING CHANGES

* Updates package to support Next.js 14

# [4.28.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.27.0...v4.28.0) (2023-10-24)


### Features

* Add license to npm package ([#323](https://github.com/cloudinary-community/next-cloudinary/issues/323)) ([8d4f32e](https://github.com/cloudinary-community/next-cloudinary/commit/8d4f32e485414c70d5d8bb37341dcb3064f60681)), closes [#321](https://github.com/cloudinary-community/next-cloudinary/issues/321)

# [4.27.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.26.0...v4.27.0) (2023-10-17)


### Features

* Adds types for widget instance methods ([#306](https://github.com/cloudinary-community/next-cloudinary/issues/306)) ([79d8b85](https://github.com/cloudinary-community/next-cloudinary/commit/79d8b85446a3b6aa5202b5bf0ee1276fd4bdb2c5)), closes [#262](https://github.com/cloudinary-community/next-cloudinary/issues/262)

# [4.26.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.25.0...v4.26.0) (2023-10-17)


### Features

* DPR ([#314](https://github.com/cloudinary-community/next-cloudinary/issues/314)) ([d3080b2](https://github.com/cloudinary-community/next-cloudinary/commit/d3080b27ffd9113e3004871a0c5386f6b792a445)), closes [#313](https://github.com/cloudinary-community/next-cloudinary/issues/313)

# [4.25.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.24.1...v4.25.0) (2023-10-13)


### Features

* Adaptive Streaming for CldVideoPlayer ([#310](https://github.com/cloudinary-community/next-cloudinary/issues/310)) ([1d798aa](https://github.com/cloudinary-community/next-cloudinary/commit/1d798aa97f82901ac27a1331e12af21b08aacec2)), closes [#302](https://github.com/cloudinary-community/next-cloudinary/issues/302)

## [4.24.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.24.0...v4.24.1) (2023-10-12)


### Bug Fixes

* Fixes infinite error loop when user agent spoofing causes unsupported image to load ([#305](https://github.com/cloudinary-community/next-cloudinary/issues/305)) ([4a8779f](https://github.com/cloudinary-community/next-cloudinary/commit/4a8779fe17908323f6d80a7f0d45adedb2c8ac7e)), closes [#303](https://github.com/cloudinary-community/next-cloudinary/issues/303)

# [4.24.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.23.1...v4.24.0) (2023-10-09)


### Features

* Stop generating CldVideoPlayer ID using Math.random. ([#294](https://github.com/cloudinary-community/next-cloudinary/issues/294)) ([c9510ad](https://github.com/cloudinary-community/next-cloudinary/commit/c9510ad96acdfbbaec15dfbf5006e15ce6e80694)), closes [#281](https://github.com/cloudinary-community/next-cloudinary/issues/281) [#281](https://github.com/cloudinary-community/next-cloudinary/issues/281)

## [4.23.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.23.0...v4.23.1) (2023-10-05)


### Bug Fixes

* Fixes no responsive sizing when using Fill ([#297](https://github.com/cloudinary-community/next-cloudinary/issues/297)) ([dee1e41](https://github.com/cloudinary-community/next-cloudinary/commit/dee1e419194a9e4578d95be5a901890271a5ce76)), closes [#295](https://github.com/cloudinary-community/next-cloudinary/issues/295)

# [4.23.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.22.1...v4.23.0) (2023-10-04)


### Features

* Allow user to dynamically specify cloud name ([#291](https://github.com/cloudinary-community/next-cloudinary/issues/291)) ([6ea8fe0](https://github.com/cloudinary-community/next-cloudinary/commit/6ea8fe0291a51181853853a16e13d42e92faf1f3))

## [4.22.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.22.0...v4.22.1) (2023-10-03)


### Bug Fixes

* CldVideoPlayer bug fix forcing to be string ([#287](https://github.com/cloudinary-community/next-cloudinary/issues/287)) ([322784c](https://github.com/cloudinary-community/next-cloudinary/commit/322784cc77ad777db50803a4945feccd01190c73)), closes [#286](https://github.com/cloudinary-community/next-cloudinary/issues/286) [#286](https://github.com/cloudinary-community/next-cloudinary/issues/286)
* forcing release ([66692b5](https://github.com/cloudinary-community/next-cloudinary/commit/66692b52c120d76844c6ecab7f2d762371e8717a))

# [4.22.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.21.0...v4.22.0) (2023-09-15)


### Features

* Upgrade Video Player to 1.9.16 ([#280](https://github.com/cloudinary-community/next-cloudinary/issues/280)) ([5bc4988](https://github.com/cloudinary-community/next-cloudinary/commit/5bc498875225fb36ac0ba75b656a7bd6ac880517))

# [4.21.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.20.0...v4.21.0) (2023-09-07)


### Features

* Update CldImage to support forwardRef. ([#276](https://github.com/cloudinary-community/next-cloudinary/issues/276)) ([7895737](https://github.com/cloudinary-community/next-cloudinary/commit/789573757bca0c7a46d186f16bf52ad412943bc2)), closes [#275](https://github.com/cloudinary-community/next-cloudinary/issues/275)

# [4.20.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.19.0...v4.20.0) (2023-08-31)


### Features

* Dependabot Patches ([#274](https://github.com/cloudinary-community/next-cloudinary/issues/274)) ([c130fb5](https://github.com/cloudinary-community/next-cloudinary/commit/c130fb51424400e08b659d12e39ab52712d7ffcd))

# [4.19.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.18.1...v4.19.0) (2023-08-28)


### Features

* CldVideoPlayer support for Next.js 13 App Router ([#265](https://github.com/cloudinary-community/next-cloudinary/issues/265)) ([8674b95](https://github.com/cloudinary-community/next-cloudinary/commit/8674b95a8a105bb0d2b995542f1e9f59f7d4a9ae)), closes [#181](https://github.com/cloudinary-community/next-cloudinary/issues/181) [#248](https://github.com/cloudinary-community/next-cloudinary/issues/248)

## [4.18.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.18.0...v4.18.1) (2023-08-23)


### Bug Fixes

* Fixes CldUploadWidget post message error ([#261](https://github.com/cloudinary-community/next-cloudinary/issues/261)) ([279b497](https://github.com/cloudinary-community/next-cloudinary/commit/279b497c657ae4100baec3f999e879e2453e849f)), closes [#259](https://github.com/cloudinary-community/next-cloudinary/issues/259)

# [4.18.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.17.1...v4.18.0) (2023-08-11)


### Features

* CldUploadWidget Events & Instance Methods ([#255](https://github.com/cloudinary-community/next-cloudinary/issues/255)) ([c45455f](https://github.com/cloudinary-community/next-cloudinary/commit/c45455f6283900a8b295484b30a13e299cfe85c7)), closes [#251](https://github.com/cloudinary-community/next-cloudinary/issues/251)

## [4.17.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.17.0...v4.17.1) (2023-08-04)


### Bug Fixes

* Fixes global unoptimized flag from breaking URLs ([#253](https://github.com/cloudinary-community/next-cloudinary/issues/253)) ([2a503c9](https://github.com/cloudinary-community/next-cloudinary/commit/2a503c9ae2f17f784d4ae0c32815350a9f6f9462)), closes [#252](https://github.com/cloudinary-community/next-cloudinary/issues/252)

# [4.17.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.16.3...v4.17.0) (2023-08-04)


### Features

* Remove optimizations with unoptimized prop ([#250](https://github.com/cloudinary-community/next-cloudinary/issues/250)) ([fed264f](https://github.com/cloudinary-community/next-cloudinary/commit/fed264f6a2f1b0803809f30d7de2f9b9f387ce97)), closes [#245](https://github.com/cloudinary-community/next-cloudinary/issues/245)

## [4.16.3](https://github.com/cloudinary-community/next-cloudinary/compare/v4.16.2...v4.16.3) (2023-07-26)


### Bug Fixes

* Fixes CldUploadButton className type ([#246](https://github.com/cloudinary-community/next-cloudinary/issues/246)) ([c31104c](https://github.com/cloudinary-community/next-cloudinary/commit/c31104c5f0bc37e5c1f480fefe9aef84096a5769)), closes [#241](https://github.com/cloudinary-community/next-cloudinary/issues/241)

## [4.16.2](https://github.com/cloudinary-community/next-cloudinary/compare/v4.16.1...v4.16.2) (2023-07-24)


### Bug Fixes

* Fixes encoding issues not pulled in from dependency update ([#240](https://github.com/cloudinary-community/next-cloudinary/issues/240)) ([df48538](https://github.com/cloudinary-community/next-cloudinary/commit/df48538fea1fcf356dd59196b5a25fb30c8ecc5c)), closes [#235](https://github.com/cloudinary-community/next-cloudinary/issues/235)

## [4.16.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.16.0...v4.16.1) (2023-07-24)


### Bug Fixes

* Fixes CldVideoPlayer quality prop as required, should be optional ([#239](https://github.com/cloudinary-community/next-cloudinary/issues/239)) ([52abb1c](https://github.com/cloudinary-community/next-cloudinary/commit/52abb1ce2b73ff6c4b5118fe5c2434e9425c830b)), closes [#238](https://github.com/cloudinary-community/next-cloudinary/issues/238)

# [4.16.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.15.0...v4.16.0) (2023-07-24)


### Features

* CldVideoPlayer URL src ([#237](https://github.com/cloudinary-community/next-cloudinary/issues/237)) ([dc662b8](https://github.com/cloudinary-community/next-cloudinary/commit/dc662b86d8117785d3543cc6ac95dba1d43776f8)), closes [#236](https://github.com/cloudinary-community/next-cloudinary/issues/236)

# [4.15.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.14.1...v4.15.0) (2023-07-18)


### Features

* Fixes encoding and missing signature characters ([#232](https://github.com/cloudinary-community/next-cloudinary/issues/232)) ([4b520ce](https://github.com/cloudinary-community/next-cloudinary/commit/4b520ce2816b3795a3154a6a6ec83932523fa71f)), closes [#219](https://github.com/cloudinary-community/next-cloudinary/issues/219)

## [4.14.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.14.0...v4.14.1) (2023-07-11)


### Bug Fixes

* Temporary Fix for next/image Error Element Type is Invalid ([#229](https://github.com/cloudinary-community/next-cloudinary/issues/229)) ([f83c298](https://github.com/cloudinary-community/next-cloudinary/commit/f83c298d8d9cd120b9639acd62d965644af27dbf)), closes [#227](https://github.com/cloudinary-community/next-cloudinary/issues/227)

# [4.14.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.13.1...v4.14.0) (2023-07-11)


### Features

* Add Generative Fill ([#228](https://github.com/cloudinary-community/next-cloudinary/issues/228)) ([fcd83d6](https://github.com/cloudinary-community/next-cloudinary/commit/fcd83d622dc4d25545111c97a5050b45f089251b)), closes [#222](https://github.com/cloudinary-community/next-cloudinary/issues/222)

## [4.13.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.13.0...v4.13.1) (2023-07-07)


### Bug Fixes

* Fixes non-secure URL parsing ([#225](https://github.com/cloudinary-community/next-cloudinary/issues/225)) ([d18c4cf](https://github.com/cloudinary-community/next-cloudinary/commit/d18c4cf61204079e882cda8965c416ee03f399b4)), closes [#224](https://github.com/cloudinary-community/next-cloudinary/issues/224)

# [4.13.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.12.0...v4.13.0) (2023-06-21)


### Features

* onError Callback ([#220](https://github.com/cloudinary-community/next-cloudinary/issues/220)) ([b834c26](https://github.com/cloudinary-community/next-cloudinary/commit/b834c264df4acf5a71ca5f0cf766b085b0e9b99c)), closes [#216](https://github.com/cloudinary-community/next-cloudinary/issues/216)

# [4.12.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.11.0...v4.12.0) (2023-05-25)


### Features

* Custom Configuration ([#210](https://github.com/cloudinary-community/next-cloudinary/issues/210)) ([94c1e8f](https://github.com/cloudinary-community/next-cloudinary/commit/94c1e8fae6d12fd61838229ebf1ad71684f8c092)), closes [#209](https://github.com/cloudinary-community/next-cloudinary/issues/209)

# [4.11.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.10.1...v4.11.0) (2023-05-23)


### Features

* Flags ([#205](https://github.com/cloudinary-community/next-cloudinary/issues/205)) ([8fe78a5](https://github.com/cloudinary-community/next-cloudinary/commit/8fe78a5bcc6566fb916b9691e78fa853bf447514)), closes [#203](https://github.com/cloudinary-community/next-cloudinary/issues/203)

## [4.10.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.10.0...v4.10.1) (2023-05-18)


### Bug Fixes

* Fixes rerenders caused by parent renders ([#207](https://github.com/cloudinary-community/next-cloudinary/issues/207)) ([ead0b89](https://github.com/cloudinary-community/next-cloudinary/commit/ead0b899025b19ea405f817a1e54914a0e320599)), closes [#206](https://github.com/cloudinary-community/next-cloudinary/issues/206)

# [4.10.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.9.1...v4.10.0) (2023-05-03)


### Features

* Quality Auto ([#196](https://github.com/cloudinary-community/next-cloudinary/issues/196)) ([fa6fa51](https://github.com/cloudinary-community/next-cloudinary/commit/fa6fa51deb236ad37b8e3fdfc003375dd7d81a5e)), closes [#191](https://github.com/cloudinary-community/next-cloudinary/issues/191)

## [4.9.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.9.0...v4.9.1) (2023-05-03)


### Bug Fixes

* Fixes duplicate effects error ([#199](https://github.com/cloudinary-community/next-cloudinary/issues/199)) ([f8ab79e](https://github.com/cloudinary-community/next-cloudinary/commit/f8ab79e2eaa06dedf73da7883b349dd50715759e)), closes [#198](https://github.com/cloudinary-community/next-cloudinary/issues/198)

# [4.9.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.8.0...v4.9.0) (2023-05-02)


### Features

* Trim Effect ([#195](https://github.com/cloudinary-community/next-cloudinary/issues/195)) ([d4ab006](https://github.com/cloudinary-community/next-cloudinary/commit/d4ab0065ecb58b4a95acfd3f942e418af2ae2cad)), closes [#194](https://github.com/cloudinary-community/next-cloudinary/issues/194)

# [4.8.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.7.0...v4.8.0) (2023-04-27)


### Features

* Social Image Format & Size ([#190](https://github.com/cloudinary-community/next-cloudinary/issues/190)) ([65f6a8b](https://github.com/cloudinary-community/next-cloudinary/commit/65f6a8b9152a01d0f6f2b00c2607d25a063c22fd)), closes [#189](https://github.com/cloudinary-community/next-cloudinary/issues/189)

# [4.7.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.6.0...v4.7.0) (2023-04-27)


### Features

* Adding transformation property to player ([#188](https://github.com/cloudinary-community/next-cloudinary/issues/188)) ([5916598](https://github.com/cloudinary-community/next-cloudinary/commit/59165989a23bf017b87c53ac108396d539f8b0bb)), closes [#186](https://github.com/cloudinary-community/next-cloudinary/issues/186)

# [4.6.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.5.0...v4.6.0) (2023-04-27)


### Features

* Video Player ClassName ([#185](https://github.com/cloudinary-community/next-cloudinary/issues/185)) ([0ceb591](https://github.com/cloudinary-community/next-cloudinary/commit/0ceb59134dbc30546f2d3581d5b93e88738e8c67)), closes [#184](https://github.com/cloudinary-community/next-cloudinary/issues/184)

# [4.5.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.4.0...v4.5.0) (2023-04-27)


### Features

* getCldOgImageUrl & Docs with Next.js 13 App Usage ([#183](https://github.com/cloudinary-community/next-cloudinary/issues/183)) ([199c5bb](https://github.com/cloudinary-community/next-cloudinary/commit/199c5bbd808bfadb7ebc4cc8433744d89af86ecc)), closes [#169](https://github.com/cloudinary-community/next-cloudinary/issues/169)

# [4.4.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.3.0...v4.4.0) (2023-04-14)


### Features

* Add isLoading to CldUploadWidget and CldUploadButton ([#178](https://github.com/cloudinary-community/next-cloudinary/issues/178)) ([df174bd](https://github.com/cloudinary-community/next-cloudinary/commit/df174bd83b0af168f6fcdb2db47659a911adc493)), closes [#176](https://github.com/cloudinary-community/next-cloudinary/issues/176)

# [4.3.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.2.0...v4.3.0) (2023-04-03)


### Features

* Create and export getCldImageUrl ([#175](https://github.com/cloudinary-community/next-cloudinary/issues/175)) ([f9373ee](https://github.com/cloudinary-community/next-cloudinary/commit/f9373eefa702efe912a98adcd89210ca9627ea5e)), closes [#170](https://github.com/cloudinary-community/next-cloudinary/issues/170)

# [4.2.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.1.1...v4.2.0) (2023-04-02)


### Features

* Fixes colors property not working ([#174](https://github.com/cloudinary-community/next-cloudinary/issues/174)) ([9a862d9](https://github.com/cloudinary-community/next-cloudinary/commit/9a862d9ffcb58fc0a2ce3744e8f3e22fa1507c20)), closes [#173](https://github.com/cloudinary-community/next-cloudinary/issues/173)

## [4.1.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.1.0...v4.1.1) (2023-03-31)


### Bug Fixes

* Keys Optional for ClgOgImage ([#172](https://github.com/cloudinary-community/next-cloudinary/issues/172)) ([fda6e4c](https://github.com/cloudinary-community/next-cloudinary/commit/fda6e4cc56bb90205682a8f9627ff17f51b717f5))

# [4.1.0](https://github.com/cloudinary-community/next-cloudinary/compare/v4.0.3...v4.1.0) (2023-03-30)


### Features

* Add keys to CldOgImage to prevent excessive meta tag rendering ([#171](https://github.com/cloudinary-community/next-cloudinary/issues/171)) ([4e60da5](https://github.com/cloudinary-community/next-cloudinary/commit/4e60da585d587ac6ab1811c2a32a089d62b212a8)), closes [#167](https://github.com/cloudinary-community/next-cloudinary/issues/167)

## [4.0.3](https://github.com/cloudinary-community/next-cloudinary/compare/v4.0.2...v4.0.3) (2023-03-30)


### Bug Fixes

* CldOgImage Types Missing Definitions ([#168](https://github.com/cloudinary-community/next-cloudinary/issues/168)) ([34a4044](https://github.com/cloudinary-community/next-cloudinary/commit/34a4044c0634d2da43f348645bcf5a761675bd73)), closes [#166](https://github.com/cloudinary-community/next-cloudinary/issues/166)

## [4.0.2](https://github.com/cloudinary-community/next-cloudinary/compare/v4.0.1...v4.0.2) (2023-03-24)


### Bug Fixes

* Upgrades Cloudinary Util to fix parsing public IDs with a . ([#165](https://github.com/cloudinary-community/next-cloudinary/issues/165)) ([d108d02](https://github.com/cloudinary-community/next-cloudinary/commit/d108d02493ae174000312ded525a91613eec6b5a)), closes [#164](https://github.com/cloudinary-community/next-cloudinary/issues/164)

## [4.0.1](https://github.com/cloudinary-community/next-cloudinary/compare/v4.0.0...v4.0.1) (2023-03-22)


### Bug Fixes

* Help reduce Signed Upload errors ([#160](https://github.com/cloudinary-community/next-cloudinary/issues/160)) ([d323e33](https://github.com/cloudinary-community/next-cloudinary/commit/d323e33c80e74f0a864e6478422d4407d732d47a)), closes [#158](https://github.com/cloudinary-community/next-cloudinary/issues/158)

# [4.0.0](https://github.com/cloudinary-community/next-cloudinary/compare/v3.4.0...v4.0.0) (2023-03-01)


### bug

* Fixes Raw Transformations Conflicting with Resizing ([#151](https://github.com/cloudinary-community/next-cloudinary/issues/151)) ([a64e8ca](https://github.com/cloudinary-community/next-cloudinary/commit/a64e8cac60577b1c209336ece0bed9f02310c453)), closes [#149](https://github.com/cloudinary-community/next-cloudinary/issues/149)


### BREAKING CHANGES

* this changes where the rawTransformations property gets applied in the transformation chain to avoid conflicting with transformations performed by 3rd party tooling.

# [3.4.0](https://github.com/cloudinary-community/next-cloudinary/compare/v3.3.0...v3.4.0) (2023-02-28)


### Features

* CldVideoPlayer Component ([#126](https://github.com/cloudinary-community/next-cloudinary/issues/126)) ([feb8c72](https://github.com/cloudinary-community/next-cloudinary/commit/feb8c729212db22ab802a54cb1a9aee6b4658f1d))

# [3.3.0](https://github.com/cloudinary-community/next-cloudinary/compare/v3.2.0...v3.3.0) (2023-02-27)


### Features

* Add More CldUploadWidget Types ([#141](https://github.com/cloudinary-community/next-cloudinary/issues/141)) ([f414312](https://github.com/cloudinary-community/next-cloudinary/commit/f41431299c70f2c6704d23786d4c8340e2111043)), closes [#140](https://github.com/cloudinary-community/next-cloudinary/issues/140)

# [3.2.0](https://github.com/cloudinary-community/next-cloudinary/compare/v3.1.0...v3.2.0) (2023-02-27)


### Features

* Fixes SEO parsing, Sanitize SVG by Default ([#146](https://github.com/cloudinary-community/next-cloudinary/issues/146)) ([cfee825](https://github.com/cloudinary-community/next-cloudinary/commit/cfee825ef4f7cd9b2d64531f377713d59e98d5f0)), closes [#145](https://github.com/cloudinary-community/next-cloudinary/issues/145) [#92](https://github.com/cloudinary-community/next-cloudinary/issues/92)

# [3.1.0](https://github.com/cloudinary-community/next-cloudinary/compare/v3.0.0...v3.1.0) (2023-02-26)


### Features

* Fixes query parameter breaking CldImage parsing ([#143](https://github.com/cloudinary-community/next-cloudinary/issues/143)) ([483c31e](https://github.com/cloudinary-community/next-cloudinary/commit/483c31e2845fcf3f04aa6b4bb0de2a64cd0bc406)), closes [#142](https://github.com/cloudinary-community/next-cloudinary/issues/142)

# [3.0.0](https://github.com/cloudinary-community/next-cloudinary/compare/v2.3.2...v3.0.0) (2023-02-23)


### Bug Fixes

* Fix Handling CldUploadWidget Callback Updates to State ([#138](https://github.com/cloudinary-community/next-cloudinary/issues/138)) ([f847db3](https://github.com/cloudinary-community/next-cloudinary/commit/f847db31aada6fb4ec71c182c64084a711919902)), closes [#128](https://github.com/cloudinary-community/next-cloudinary/issues/128)


### BREAKING CHANGES

* CldUploadWidget onUpload property no longer passes an error object as the first argument. The first argument is now the result object. A separate onError property was added to handle errors.

## [2.3.2](https://github.com/cloudinary-community/next-cloudinary/compare/v2.3.1...v2.3.2) (2023-02-20)


### Bug Fixes

* Fix Next 13 Use Client Directive ([#136](https://github.com/cloudinary-community/next-cloudinary/issues/136)) ([9ee962d](https://github.com/cloudinary-community/next-cloudinary/commit/9ee962d3db20a69482e2509123521f1422a9d318)), closes [#135](https://github.com/cloudinary-community/next-cloudinary/issues/135)

## [2.3.1](https://github.com/cloudinary-community/next-cloudinary/compare/v2.3.0...v2.3.1) (2023-02-18)


### Bug Fixes

* Import CldImageProps from URL Loader ([#134](https://github.com/cloudinary-community/next-cloudinary/issues/134)) ([e443b05](https://github.com/cloudinary-community/next-cloudinary/commit/e443b0535f8daaba10fb5822622fa95930fb980d)), closes [#133](https://github.com/cloudinary-community/next-cloudinary/issues/133)

# [2.3.0](https://github.com/cloudinary-community/next-cloudinary/compare/v2.2.0...v2.3.0) (2023-02-17)


### Features

* Migrate to tsup, Fix Types Exports ([#131](https://github.com/cloudinary-community/next-cloudinary/issues/131)) ([c51d54f](https://github.com/cloudinary-community/next-cloudinary/commit/c51d54fd499c8bfd62a00502d79be0ec458b7822)), closes [#130](https://github.com/cloudinary-community/next-cloudinary/issues/130)

# [2.2.0](https://github.com/cloudinary-community/next-cloudinary/compare/v2.1.2...v2.2.0) (2023-02-08)


### Features

* Updates Text Style Parameters ([#125](https://github.com/cloudinary-community/next-cloudinary/issues/125)) ([a5cc717](https://github.com/cloudinary-community/next-cloudinary/commit/a5cc717fe75a6b960b5140e001ae4ec6d0caf701)), closes [#108](https://github.com/cloudinary-community/next-cloudinary/issues/108)

## [2.1.2](https://github.com/cloudinary-community/next-cloudinary/compare/v2.1.1...v2.1.2) (2023-02-07)


### Bug Fixes

* Improve Text Handling ([#123](https://github.com/cloudinary-community/next-cloudinary/issues/123)) ([94be084](https://github.com/cloudinary-community/next-cloudinary/commit/94be084aa07590d1d0fd98b60107e35ad1798b86)), closes [#107](https://github.com/cloudinary-community/next-cloudinary/issues/107)

## [2.1.1](https://github.com/cloudinary-community/next-cloudinary/compare/v2.1.0...v2.1.1) (2023-02-06)


### Bug Fixes

* Adds requestIdleCallback fallback ([#122](https://github.com/cloudinary-community/next-cloudinary/issues/122)) ([27aac1a](https://github.com/cloudinary-community/next-cloudinary/commit/27aac1af2b87b46aa4c891c79620288985bd56e5)), closes [#121](https://github.com/cloudinary-community/next-cloudinary/issues/121)

# [2.1.0](https://github.com/cloudinary-community/next-cloudinary/compare/v2.0.1...v2.1.0) (2023-02-04)


### Features

* Create UploadWidget instance when browser is idle ([#118](https://github.com/cloudinary-community/next-cloudinary/issues/118)) ([92637d6](https://github.com/cloudinary-community/next-cloudinary/commit/92637d67de386f5f6a5b96480bc036ef9d717ec1)), closes [#117](https://github.com/cloudinary-community/next-cloudinary/issues/117)

## [2.0.1](https://github.com/cloudinary-community/next-cloudinary/compare/v2.0.0...v2.0.1) (2023-02-03)


### Bug Fixes

* Fixes preserveTransformations ([#114](https://github.com/cloudinary-community/next-cloudinary/issues/114)) ([d2070f3](https://github.com/cloudinary-community/next-cloudinary/commit/d2070f32b6fcad208efdb0e1d3e868e051d6fe6e)), closes [#82](https://github.com/cloudinary-community/next-cloudinary/issues/82)

# [2.0.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.12.3...v2.0.0) (2023-02-03)


### Features

* Cloudinary Loader as External Dependency ([#112](https://github.com/cloudinary-community/next-cloudinary/issues/112)) ([56cde4c](https://github.com/cloudinary-community/next-cloudinary/commit/56cde4ce131a787355672d56efd7cc4d6d66b404)), closes [#111](https://github.com/cloudinary-community/next-cloudinary/issues/111)


### BREAKING CHANGES

* this removes the exports of constructoCloudinaryUrl and qualifiers from the Next Cloudinary package

## [1.12.3](https://github.com/cloudinary-community/next-cloudinary/compare/v1.12.2...v1.12.3) (2023-02-03)


### Bug Fixes

* Support fill=true by not applying a width if not set ([#113](https://github.com/cloudinary-community/next-cloudinary/issues/113)) ([cfd14d0](https://github.com/cloudinary-community/next-cloudinary/commit/cfd14d083180ea2720b5c54fada7753658166234)), closes [#110](https://github.com/cloudinary-community/next-cloudinary/issues/110)

## [1.12.2](https://github.com/cloudinary-community/next-cloudinary/compare/v1.12.1...v1.12.2) (2023-01-25)


### Bug Fixes

* TSConfig Fix ([e802818](https://github.com/cloudinary-community/next-cloudinary/commit/e8028188b854bb21bc152117c23e058ed42e766a))

## [1.12.1](https://github.com/cloudinary-community/next-cloudinary/compare/v1.12.0...v1.12.1) (2023-01-25)


### Bug Fixes

* Make `tsc` directly emit typescript declarations ([#109](https://github.com/cloudinary-community/next-cloudinary/issues/109)) ([ce77c76](https://github.com/cloudinary-community/next-cloudinary/commit/ce77c76f30bce4bd5ecfd70505d549732eb196bf)), closes [#106](https://github.com/cloudinary-community/next-cloudinary/issues/106)

# [1.12.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.11.0...v1.12.0) (2023-01-25)


### Features

* Analytics ID - Part 2 ([#105](https://github.com/cloudinary-community/next-cloudinary/issues/105)) ([ab7ba44](https://github.com/cloudinary-community/next-cloudinary/commit/ab7ba447af6eff264d9baf984ca513b5910a316e))

# [1.11.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.10.0...v1.11.0) (2023-01-20)


### Features

* Ryan/typescript ([#93](https://github.com/cloudinary-community/next-cloudinary/issues/93)) ([1028df2](https://github.com/cloudinary-community/next-cloudinary/commit/1028df286ca5a94a9c6734eba00b8f95d9a36ba0)), closes [#77](https://github.com/cloudinary-community/next-cloudinary/issues/77)

# [1.10.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.9.0...v1.10.0) (2023-01-19)


### Features

* Revert "Analytics ID" ([#103](https://github.com/cloudinary-community/next-cloudinary/issues/103)) ([61bf1d2](https://github.com/cloudinary-community/next-cloudinary/commit/61bf1d2e3c63a95bc74792a27ccc000c83ca15ab)), closes [cloudinary-community/next-cloudinary#102](https://github.com/cloudinary-community/next-cloudinary/issues/102)

# [1.9.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.8.3...v1.9.0) (2023-01-19)


### Features

* Analytics ID ([#102](https://github.com/cloudinary-community/next-cloudinary/issues/102)) ([c9ea705](https://github.com/cloudinary-community/next-cloudinary/commit/c9ea705eefef6273a98f14e23ebff1a4ef0763c8))

## [1.8.3](https://github.com/cloudinary-community/next-cloudinary/compare/v1.8.2...v1.8.3) (2023-01-19)


### Bug Fixes

* Fixes Underlay Sizing ([#101](https://github.com/cloudinary-community/next-cloudinary/issues/101)) ([0345d92](https://github.com/cloudinary-community/next-cloudinary/commit/0345d920ade0a19b568d1c6dd415684e989f93a5)), closes [#100](https://github.com/cloudinary-community/next-cloudinary/issues/100)

## [1.8.2](https://github.com/cloudinary-community/next-cloudinary/compare/v1.8.1...v1.8.2) (2023-01-17)


### Bug Fixes

* Added `'use client';` to CldImage component ([#98](https://github.com/cloudinary-community/next-cloudinary/issues/98)) ([387f6e3](https://github.com/cloudinary-community/next-cloudinary/commit/387f6e32307a93d787408828a59a302967bb8c23)), closes [#97](https://github.com/cloudinary-community/next-cloudinary/issues/97)
* forcing patch ([c1b9ef8](https://github.com/cloudinary-community/next-cloudinary/commit/c1b9ef81fe2bfec772f9e078b57f809153ff44ae))

## [1.8.1](https://github.com/cloudinary-community/next-cloudinary/compare/v1.8.0...v1.8.1) (2023-01-04)


### Bug Fixes

* Fixes Extra Comma in Overlay Transformation ([#91](https://github.com/cloudinary-community/next-cloudinary/issues/91)) ([7d1fd1c](https://github.com/cloudinary-community/next-cloudinary/commit/7d1fd1cde4833be33d6a0d100f5abb1ee755424d)), closes [#87](https://github.com/cloudinary-community/next-cloudinary/issues/87)

# [1.8.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.7.0...v1.8.0) (2023-01-04)


### Features

* constructCloudinaryUrl ([#90](https://github.com/cloudinary-community/next-cloudinary/issues/90)) ([34bb37f](https://github.com/cloudinary-community/next-cloudinary/commit/34bb37f0503af3d92ce857871f1e9a963e27c435)), closes [#89](https://github.com/cloudinary-community/next-cloudinary/issues/89)

# [1.7.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.6.0...v1.7.0) (2023-01-04)


### Features

* Overlay Effects ([#88](https://github.com/cloudinary-community/next-cloudinary/issues/88)) ([69590f3](https://github.com/cloudinary-community/next-cloudinary/commit/69590f3b26907936db49d2db6ce6579b16e7b76a)), closes [#85](https://github.com/cloudinary-community/next-cloudinary/issues/85)

# [1.6.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.5.0...v1.6.0) (2022-12-22)


### Features

* Top Level Effects Array, Background Effect ([#84](https://github.com/cloudinary-community/next-cloudinary/issues/84)) ([0f36ca2](https://github.com/cloudinary-community/next-cloudinary/commit/0f36ca27b5da4b7db23fe51516ddc4d973f6653c)), closes [#81](https://github.com/cloudinary-community/next-cloudinary/issues/81)

# [1.5.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.4.0...v1.5.0) (2022-12-22)


### Features

* Overlay Effects, Add Opacity ([#83](https://github.com/cloudinary-community/next-cloudinary/issues/83)) ([25cc4f0](https://github.com/cloudinary-community/next-cloudinary/commit/25cc4f0a0a643cca71e40fd7f561602b8755e7a9)), closes [#80](https://github.com/cloudinary-community/next-cloudinary/issues/80)

# [1.4.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.3.0...v1.4.0) (2022-12-17)


### Features

* Implement error polling for image processing with timeout ([#56](https://github.com/cloudinary-community/next-cloudinary/issues/56)) ([85efc54](https://github.com/cloudinary-community/next-cloudinary/commit/85efc54fec0c56cc40fa8cb499a7133efda56407)), closes [#11](https://github.com/cloudinary-community/next-cloudinary/issues/11) [#1](https://github.com/cloudinary-community/next-cloudinary/issues/1)

# [1.3.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.2.0...v1.3.0) (2022-12-08)


### Features

* Extract transformations and effect in url construct ([#53](https://github.com/cloudinary-community/next-cloudinary/issues/53)) ([4990d9e](https://github.com/cloudinary-community/next-cloudinary/commit/4990d9e3b235a21b5f7be1c41b139503fd4665d7)), closes [#9](https://github.com/cloudinary-community/next-cloudinary/issues/9)

# [1.2.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.1.0...v1.2.0) (2022-11-29)


### Features

* Zoom ([#71](https://github.com/cloudinary-community/next-cloudinary/issues/71)) ([aace374](https://github.com/cloudinary-community/next-cloudinary/commit/aace374927be74fe91d853fa0c3491e28fd4790b)), closes [#70](https://github.com/cloudinary-community/next-cloudinary/issues/70)

# [1.1.0](https://github.com/cloudinary-community/next-cloudinary/compare/v1.0.0...v1.1.0) (2022-11-28)


### Features

* Named Transformations ([#69](https://github.com/cloudinary-community/next-cloudinary/issues/69)) ([3f7c8bf](https://github.com/cloudinary-community/next-cloudinary/commit/3f7c8bf1b86b9aabebd390a80d150afb77ed4e29)), closes [#68](https://github.com/cloudinary-community/next-cloudinary/issues/68)

# [1.0.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.9.0...v1.0.0) (2022-11-15)


### Features

* v1.0.0 ([6facf45](https://github.com/cloudinary-community/next-cloudinary/commit/6facf45c31d6ee4adb1bc500f4b6f23742597b6d))


### BREAKING CHANGES

* cutting release

# [0.9.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.8.0...v0.9.0) (2022-11-09)


### Features

* React peer dependencies ([#65](https://github.com/cloudinary-community/next-cloudinary/issues/65)) ([5a084d5](https://github.com/cloudinary-community/next-cloudinary/commit/5a084d5bee603fbb64727819ffcaf0ac0ea1b9bd)), closes [#64](https://github.com/cloudinary-community/next-cloudinary/issues/64)

# [0.8.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.7.0...v0.8.0) (2022-11-04)


### Features

* force feat for remote overlays ([e939175](https://github.com/cloudinary-community/next-cloudinary/commit/e939175d028c2191e278c69f830c5bd3ead93af9))

# [0.7.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.6.1...v0.7.0) (2022-11-04)


### Features

* force fix for responsive ([44dc4af](https://github.com/cloudinary-community/next-cloudinary/commit/44dc4af3f150cf5eaf9927a3284c53147f54cd59))

## [0.6.1](https://github.com/cloudinary-community/next-cloudinary/compare/v0.6.0...v0.6.1) (2022-11-03)


### Bug Fixes

* Captures deliveryType as prop ([#58](https://github.com/cloudinary-community/next-cloudinary/issues/58)) ([f4268bb](https://github.com/cloudinary-community/next-cloudinary/commit/f4268bbe89455f01d0dc7dd7a6503cf3592a1e18)), closes [#57](https://github.com/cloudinary-community/next-cloudinary/issues/57)

# [0.6.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.5.0...v0.6.0) (2022-10-31)


### Features

* Upload Widget Docs & Simplification ([#55](https://github.com/cloudinary-community/next-cloudinary/issues/55)) ([5b1492f](https://github.com/cloudinary-community/next-cloudinary/commit/5b1492f48d9e6793e502fe3dc9ca64ddaa830522)), closes [#11](https://github.com/cloudinary-community/next-cloudinary/issues/11) [#54](https://github.com/cloudinary-community/next-cloudinary/issues/54)

# [0.5.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.4.1...v0.5.0) (2022-10-28)


### Features

* qualifiers, docs, ogimages ([dd64908](https://github.com/cloudinary-community/next-cloudinary/commit/dd6490841ce8d801da36ea00c5f98ec7cab83538))

## [0.4.1](https://github.com/cloudinary-community/next-cloudinary/compare/v0.4.0...v0.4.1) (2022-10-28)


### Bug Fixes

* Build package before publish ([#52](https://github.com/cloudinary-community/next-cloudinary/issues/52)) ([7d13602](https://github.com/cloudinary-community/next-cloudinary/commit/7d13602bb4a1726e8acaf8495747f9f5a0022bc6)), closes [#51](https://github.com/cloudinary-community/next-cloudinary/issues/51)

# [0.4.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.3.0...v0.4.0) (2022-10-27)


### Features

* next/future/image ([#3](https://github.com/cloudinary-community/next-cloudinary/issues/3)) ([9c271ef](https://github.com/cloudinary-community/next-cloudinary/commit/9c271ef47a5aba55ea168995c345bc835f22ef16))

# [0.3.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.2.0...v0.3.0) (2022-10-27)


### Bug Fixes

* Fix "gravity" is read-only ([#32](https://github.com/cloudinary-community/next-cloudinary/issues/32)) ([14c6cd7](https://github.com/cloudinary-community/next-cloudinary/commit/14c6cd72c5a086fe0ff655654a475b8dfc6bb4ce))


### Features

* CldOgImage ([#30](https://github.com/cloudinary-community/next-cloudinary/issues/30)) ([4aa5ff7](https://github.com/cloudinary-community/next-cloudinary/commit/4aa5ff7e5d2e57e1c440b0e857c21c77ff5ffe2a))

# [0.2.0](https://github.com/cloudinary-community/next-cloudinary/compare/v0.1.1...v0.2.0) (2022-10-21)


### Features

* fetch delivery type ([fa7da45](https://github.com/cloudinary-community/next-cloudinary/commit/fa7da4571bc5917a4afd48a5125cc6406284c835))

## [0.1.1](https://github.com/cloudinary-community/next-cloudinary/compare/v0.1.0...v0.1.1) (2022-10-11)


### Bug Fixes

* **tests:** Seed loader tests ([#25](https://github.com/cloudinary-community/next-cloudinary/issues/25)) ([bd54e48](https://github.com/cloudinary-community/next-cloudinary/commit/bd54e48f008dee612116e4eff29aef7500b20621))

# 1.0.0 (2022-10-09)


### Bug Fixes

* Remove EOF ([ff91bb8](https://github.com/cloudinary-community/next-cloudinary/commit/ff91bb8dbad2a18aa92154e6cf1a82c38b6975f0))
* remove redundant return ([5c2d4eb](https://github.com/cloudinary-community/next-cloudinary/commit/5c2d4eb63f6677b400e8a2935d665c0aee79efe8))
* Revert lint and let to const ([c3b16b8](https://github.com/cloudinary-community/next-cloudinary/commit/c3b16b8b7866c3948f9944a706958cd61cf07dd3))


### Features

* image url as src prop ([c5e9b23](https://github.com/cloudinary-community/next-cloudinary/commit/c5e9b2313710acb064b2ce6b50693cbd90ea5b56))
* implement new method to get the public id ([cb38d01](https://github.com/cloudinary-community/next-cloudinary/commit/cb38d01ee9feabd7cdd061669ec16572c393e9a5))
