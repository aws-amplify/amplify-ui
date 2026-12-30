# @aws-amplify/ui-react-geo

## 3.0.2

### Patch Changes

- Updated dependencies [[`aeaed3a52a977abb206a6e1d05aba74d80691431`](https://github.com/aws-amplify/amplify-ui/commit/aeaed3a52a977abb206a6e1d05aba74d80691431)]:
  - @aws-amplify/ui-react-core@3.6.9

## 3.0.1

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.6.8

## 3.0.0

### Major Changes

- [#7159](https://github.com/aws-amplify/amplify-ui/pull/7159) [`3f3929a001f882f162442dc8525daa20ef04c213`](https://github.com/aws-amplify/amplify-ui/commit/3f3929a001f882f162442dc8525daa20ef04c213) Thanks [@osama-rizk](https://github.com/osama-rizk)! - feat(react-geo): upgrade to maplibre-gl v6 and react-map-gl v8

  Upgrades `maplibre-gl` to `^6.4.1`, which fixes GHSA-jrc7-96c5-q579, `react-map-gl` to `8.1.3`, and `maplibre-gl-js-amplify` to `^5.0.0`, the first release that supports `maplibre-gl` v6.

  **Breaking changes**

  - `MapView` and `LocationSearch` now use `react-map-gl/maplibre`. Import `react-map-gl` components and hooks such as `Marker`, `Popup`, `useMap` and `MapRef` from `react-map-gl/maplibre` instead of `react-map-gl`.
  - `maplibre-gl` v6 is ESM-only and requires WebGL2.
  - `maplibre-gl` v6 loads its web worker from a separate file that bundlers do not emit. Pass the bundled worker URL to `MapView` with the new `workerUrl` property:

    ```jsx
    // Vite
    import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

    <MapView workerUrl={workerUrl} />;
    ```

    For Next.js and webpack, copy `maplibre-gl/dist/maplibre-gl-worker.mjs` and `maplibre-gl/dist/maplibre-gl-shared.mjs` to your public directory and pass `workerUrl="/maplibre-gl-worker.mjs"`. See https://maplibre.org/maplibre-gl-js/docs/#installation for other bundlers.

    In development, `MapView` logs a one-time console warning when neither `workerUrl` nor `mapLib` is set.

  - `LocationSearch`'s search input is now `type="search"` instead of `type="text"`, so its ARIA role is `searchbox` rather than `textbox`. Update any test queries or CSS selectors that target it by role or input type. This comes from `@maplibre/maplibre-gl-geocoder` 1.9, a dependency of `maplibre-gl-js-amplify@5`.
  - `MapView`'s `mapLib` property now also accepts a promise of the `maplibre-gl` module.
  - The Mapbox-only `fog` property is no longer accepted by `MapView`.
  - `mapbox-gl` is no longer a dependency.
  - Next.js 13 is not supported: its compiler produces a broken client bundle for `maplibre-gl` v6. Use Next.js 14 or later.

  `maplibre-gl` and `maplibre-gl-js-amplify` are now loaded on the client when `MapView` or `LocationSearch` mounts, so `@aws-amplify/ui-react-geo` can still be imported in server-rendered pages.

## 2.3.7

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.6.7

## 2.3.6

### Patch Changes

- Updated dependencies [[`733fd63bab9befbdbe1b00b2d7f61c4eb91d42ea`](https://github.com/aws-amplify/amplify-ui/commit/733fd63bab9befbdbe1b00b2d7f61c4eb91d42ea)]:
  - @aws-amplify/ui-react-core@3.6.6

## 2.3.5

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.6.5

## 2.3.4

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.6.4

## 2.3.3

### Patch Changes

- Updated dependencies [[`00c6b6cb4d0dfe4f6389b70da04acdb3f70bde53`](https://github.com/aws-amplify/amplify-ui/commit/00c6b6cb4d0dfe4f6389b70da04acdb3f70bde53)]:
  - @aws-amplify/ui-react-core@3.6.3

## 2.3.2

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.6.2

## 2.3.1

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.6.1

## 2.3.0

### Minor Changes

- [#6834](https://github.com/aws-amplify/amplify-ui/pull/6834) [`0401829108ffae82db4fa776c96e8d0075a591b9`](https://github.com/aws-amplify/amplify-ui/commit/0401829108ffae82db4fa776c96e8d0075a591b9) Thanks [@osama-rizk](https://github.com/osama-rizk)! - feat(storage-browser): Folder deletion.

### Patch Changes

- Updated dependencies [[`0401829108ffae82db4fa776c96e8d0075a591b9`](https://github.com/aws-amplify/amplify-ui/commit/0401829108ffae82db4fa776c96e8d0075a591b9)]:
  - @aws-amplify/ui-react-core@3.6.0

## 2.2.14

### Patch Changes

- Updated dependencies [[`167714536a6dbe43f918b5c8f3a46afb6f9c66fb`](https://github.com/aws-amplify/amplify-ui/commit/167714536a6dbe43f918b5c8f3a46afb6f9c66fb)]:
  - @aws-amplify/ui-react-core@3.5.0

## 2.2.13

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.4.7

## 2.2.12

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.4.6

## 2.2.11

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.4.5

## 2.2.10

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.4.4

## 2.2.9

### Patch Changes

- [#6521](https://github.com/aws-amplify/amplify-ui/pull/6521) [`1002c52796c78243f836c3c0edc95edfe244f112`](https://github.com/aws-amplify/amplify-ui/commit/1002c52796c78243f836c3c0edc95edfe244f112) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(lint): add consistent import/export type eslint rules

- Updated dependencies [[`1002c52796c78243f836c3c0edc95edfe244f112`](https://github.com/aws-amplify/amplify-ui/commit/1002c52796c78243f836c3c0edc95edfe244f112)]:
  - @aws-amplify/ui-react-core@3.4.3

## 2.2.8

### Patch Changes

- [#6520](https://github.com/aws-amplify/amplify-ui/pull/6520) [`14a6df50e04b251aaf7a215ea2a84628303002ab`](https://github.com/aws-amplify/amplify-ui/commit/14a6df50e04b251aaf7a215ea2a84628303002ab) Thanks [@ashwinkumar6](https://github.com/ashwinkumar6)! - chore: update aws-amplify version

- Updated dependencies [[`14a6df50e04b251aaf7a215ea2a84628303002ab`](https://github.com/aws-amplify/amplify-ui/commit/14a6df50e04b251aaf7a215ea2a84628303002ab), [`b8fefdba2281af164756963c32fc17f7210ff6de`](https://github.com/aws-amplify/amplify-ui/commit/b8fefdba2281af164756963c32fc17f7210ff6de)]:
  - @aws-amplify/ui-react-core@3.4.2

## 2.2.7

### Patch Changes

- Updated dependencies [[`e533dbbdade9d5ffdbd5aa7c446d958dd1980d43`](https://github.com/aws-amplify/amplify-ui/commit/e533dbbdade9d5ffdbd5aa7c446d958dd1980d43)]:
  - @aws-amplify/ui-react-core@3.4.1

## 2.2.6

### Patch Changes

- Updated dependencies [[`36c631a076b7d3d1aafc18a5854575e20e0592c2`](https://github.com/aws-amplify/amplify-ui/commit/36c631a076b7d3d1aafc18a5854575e20e0592c2)]:
  - @aws-amplify/ui-react-core@3.4.0

## 2.2.5

### Patch Changes

- Updated dependencies [[`75bf5408c195fa1745bc88f9329c29c66258f247`](https://github.com/aws-amplify/amplify-ui/commit/75bf5408c195fa1745bc88f9329c29c66258f247)]:
  - @aws-amplify/ui-react-core@3.3.5

## 2.2.4

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.3.4

## 2.2.3

### Patch Changes

- Updated dependencies [[`e6248bd8dd8980b095826e6476b65e19af006960`](https://github.com/aws-amplify/amplify-ui/commit/e6248bd8dd8980b095826e6476b65e19af006960)]:
  - @aws-amplify/ui-react-core@3.3.3

## 2.2.2

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.3.2

## 2.2.1

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.3.1

## 2.2.0

### Minor Changes

- [#6296](https://github.com/aws-amplify/amplify-ui/pull/6296) [`8d2aa79b174d4e48aaca913bd568898b8c8975a2`](https://github.com/aws-amplify/amplify-ui/commit/8d2aa79b174d4e48aaca913bd568898b8c8975a2) Thanks [@calebpollman](https://github.com/calebpollman)! - feat(react): reenable react 19 support

### Patch Changes

- Updated dependencies [[`8d2aa79b174d4e48aaca913bd568898b8c8975a2`](https://github.com/aws-amplify/amplify-ui/commit/8d2aa79b174d4e48aaca913bd568898b8c8975a2)]:
  - @aws-amplify/ui-react-core@3.3.0

## 2.1.1

### Patch Changes

- [#6278](https://github.com/aws-amplify/amplify-ui/pull/6278) [`475e4a37a404bd116ec55e95579acb8f2d23c9a4`](https://github.com/aws-amplify/amplify-ui/commit/475e4a37a404bd116ec55e95579acb8f2d23c9a4) Thanks [@jordanvn](https://github.com/jordanvn)! - revert changes introduced for React 19 support

- Updated dependencies [[`475e4a37a404bd116ec55e95579acb8f2d23c9a4`](https://github.com/aws-amplify/amplify-ui/commit/475e4a37a404bd116ec55e95579acb8f2d23c9a4)]:
  - @aws-amplify/ui-react-core@3.2.1

## 2.1.0

### Minor Changes

- [#5826](https://github.com/aws-amplify/amplify-ui/pull/5826) [`954e9be2d055a57ebddab5b902e3e6b427d09f67`](https://github.com/aws-amplify/amplify-ui/commit/954e9be2d055a57ebddab5b902e3e6b427d09f67) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(react): add support for React 19

### Patch Changes

- Updated dependencies [[`825cccc92f5c326f0f110c8439a1c2c6553ff00a`](https://github.com/aws-amplify/amplify-ui/commit/825cccc92f5c326f0f110c8439a1c2c6553ff00a), [`954e9be2d055a57ebddab5b902e3e6b427d09f67`](https://github.com/aws-amplify/amplify-ui/commit/954e9be2d055a57ebddab5b902e3e6b427d09f67)]:
  - @aws-amplify/ui-react-core@3.2.0

## 2.0.34

### Patch Changes

- [#6235](https://github.com/aws-amplify/amplify-ui/pull/6235) [`303c250c2f64853f7f52182554622755a5de52d5`](https://github.com/aws-amplify/amplify-ui/commit/303c250c2f64853f7f52182554622755a5de52d5) Thanks [@calebpollman](https://github.com/calebpollman)! - fix: bump maplibre-gl-js-amplify dep

- [#6244](https://github.com/aws-amplify/amplify-ui/pull/6244) [`8a3c802986874795fdc0b7c77830b88887718520`](https://github.com/aws-amplify/amplify-ui/commit/8a3c802986874795fdc0b7c77830b88887718520) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(react-geo): use caret operator for amplify maplibre dep

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.1.2

## 2.0.33

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.1.1

## 2.0.32

### Patch Changes

- Updated dependencies [[`70971f310`](https://github.com/aws-amplify/amplify-ui/commit/70971f310f69717657849f29d0a9e1d993b08d9a)]:
  - @aws-amplify/ui-react-core@3.1.0

## 2.0.31

### Patch Changes

- Updated dependencies [[`90ea18ba0`](https://github.com/aws-amplify/amplify-ui/commit/90ea18ba076f884cad7f49b646f3f820e1b80c0e)]:
  - @aws-amplify/ui-react-core@3.0.30

## 2.0.30

### Patch Changes

- [#5917](https://github.com/aws-amplify/amplify-ui/pull/5917) [`3655af2be`](https://github.com/aws-amplify/amplify-ui/commit/3655af2be54733d364e71d3c7f86f32d7bbcf811) Thanks [@dbanksdesign](https://github.com/dbanksdesign)! - chore(ai): adding UA string for AIConversation

- Updated dependencies [[`3655af2be`](https://github.com/aws-amplify/amplify-ui/commit/3655af2be54733d364e71d3c7f86f32d7bbcf811)]:
  - @aws-amplify/ui-react-core@3.0.29

## 2.0.29

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.28

## 2.0.28

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.27

## 2.0.27

### Patch Changes

- [#5830](https://github.com/aws-amplify/amplify-ui/pull/5830) [`545aa6a60`](https://github.com/aws-amplify/amplify-ui/commit/545aa6a608b68b9fb78f5df56da0e1e09b537d58) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(rollup): upgrade rollup deps, migrate to mjs config file, enforce linting on mjs files

- Updated dependencies [[`22e285f58`](https://github.com/aws-amplify/amplify-ui/commit/22e285f5802e40b78c5a055a7384943c41252428), [`545aa6a60`](https://github.com/aws-amplify/amplify-ui/commit/545aa6a608b68b9fb78f5df56da0e1e09b537d58), [`87d74a7de`](https://github.com/aws-amplify/amplify-ui/commit/87d74a7deaa7d0cf393dfed3fb3cc85a3790c382)]:
  - @aws-amplify/ui-react-core@3.0.26

## 2.0.26

### Patch Changes

- [#5796](https://github.com/aws-amplify/amplify-ui/pull/5796) [`bf9dbc334`](https://github.com/aws-amplify/amplify-ui/commit/bf9dbc334293aff844a835e1717ee529e1abded3) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(deps): Fix transitive dependencies.

- Updated dependencies [[`bf9dbc334`](https://github.com/aws-amplify/amplify-ui/commit/bf9dbc334293aff844a835e1717ee529e1abded3)]:
  - @aws-amplify/ui-react-core@3.0.25

## 2.0.25

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.24

## 2.0.24

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.23

## 2.0.23

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.22

## 2.0.22

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.21

## 2.0.21

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.20

## 2.0.20

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.19

## 2.0.19

### Patch Changes

- [#5634](https://github.com/aws-amplify/amplify-ui/pull/5634) [`c4a2004ed`](https://github.com/aws-amplify/amplify-ui/commit/c4a2004ed439612545cbf1ac0393afeb922e997c) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(deps): Update maplibre-gl-js-amplify package

## 2.0.18

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.18

## 2.0.17

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.17

## 2.0.16

### Patch Changes

- [#5258](https://github.com/aws-amplify/amplify-ui/pull/5258) [`dc1b3be5b`](https://github.com/aws-amplify/amplify-ui/commit/dc1b3be5bb7307a28c856547500384f9bee52d34) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(deps): update amplify scoped and RN dep versions

- Updated dependencies [[`dc1b3be5b`](https://github.com/aws-amplify/amplify-ui/commit/dc1b3be5bb7307a28c856547500384f9bee52d34)]:
  - @aws-amplify/ui-react-core@3.0.16

## 2.0.15

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.15

## 2.0.14

### Patch Changes

- [#5193](https://github.com/aws-amplify/amplify-ui/pull/5193) [`de2402842`](https://github.com/aws-amplify/amplify-ui/commit/de2402842c75e186e2c5515d20cb1873bbabc4a0) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(aws-amplify): point amplify to 6.2.0

- Updated dependencies [[`de2402842`](https://github.com/aws-amplify/amplify-ui/commit/de2402842c75e186e2c5515d20cb1873bbabc4a0), [`9ce5f9d88`](https://github.com/aws-amplify/amplify-ui/commit/9ce5f9d88dce131fe15870bda9545915e72e7e01)]:
  - @aws-amplify/ui-react-core@3.0.14

## 2.0.13

### Patch Changes

- [#5120](https://github.com/aws-amplify/amplify-ui/pull/5120) [`842c00ad4`](https://github.com/aws-amplify/amplify-ui/commit/842c00ad42701659228aea2fc526e34125a7e3d0) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(deps): update peerDep versions in public packages, point to 6.0.26 for examples and docs

- Updated dependencies [[`842c00ad4`](https://github.com/aws-amplify/amplify-ui/commit/842c00ad42701659228aea2fc526e34125a7e3d0)]:
  - @aws-amplify/ui-react-core@3.0.13

## 2.0.12

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.12

## 2.0.11

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.11

## 2.0.10

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.10

## 2.0.9

### Patch Changes

- Updated dependencies [[`7eeb0ae7c`](https://github.com/aws-amplify/amplify-ui/commit/7eeb0ae7c0ee651a0a2ec0e6e945732219dbacf2)]:
  - @aws-amplify/ui-react-core@3.0.9

## 2.0.8

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.8

## 2.0.7

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.7

## 2.0.6

### Patch Changes

- Updated dependencies [[`4f643b05b`](https://github.com/aws-amplify/amplify-ui/commit/4f643b05b010901226bf200f8d0b06601d0ecab5)]:
  - @aws-amplify/ui-react-core@3.0.6

## 2.0.5

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.5

## 2.0.4

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.4

## 2.0.3

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.3

## 2.0.2

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.2

## 2.0.1

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react-core@3.0.1

## 2.0.0

### Major Changes

- Major version bump for all Amplify UI packages due to uprade of peerDependency aws-amplify to v6

### Patch Changes

- [#4716](https://github.com/aws-amplify/amplify-ui/pull/4716) [`5bd721183`](https://github.com/aws-amplify/amplify-ui/commit/5bd72118342c4a3040c13e923024d476a643a795) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(deps): upgrade aws-amplify deps

- Updated dependencies [[`5bd721183`](https://github.com/aws-amplify/amplify-ui/commit/5bd72118342c4a3040c13e923024d476a643a795)]:
  - @aws-amplify/ui-react-core@3.0.0

## 1.0.2

### Patch Changes

- [#4321](https://github.com/aws-amplify/amplify-ui/pull/4321) [`d0d9ac2de`](https://github.com/aws-amplify/amplify-ui/commit/d0d9ac2de9714c5e3d020bdac486291c50761441) Thanks [@thaddmt](https://github.com/thaddmt)! - chore: set amplify dependencies to be ^ instead of >=

## 1.0.1

### Patch Changes

- [#4143](https://github.com/aws-amplify/amplify-ui/pull/4143) [`0fc37db80`](https://github.com/aws-amplify/amplify-ui/commit/0fc37db80d1259b88683feb9ac21e11fc297ff00) Thanks [@zchenwei](https://github.com/zchenwei)! - fix: unpin maplibre-gl-js-amplify. [Issue #4142](https://github.com/aws-amplify/amplify-ui/issues/4142)

## 1.0.0

### Major Changes

- [#3901](https://github.com/aws-amplify/amplify-ui/pull/3901) [`7f59b3c4d`](https://github.com/aws-amplify/amplify-ui/commit/7f59b3c4dd27205a35c1b07ddc0f06a0db9de776) Thanks [@sreeramsama](https://github.com/sreeramsama)! - - Adds new `ui-react-core-notifications` package for utilities related to the Notifications category, and new `ui-react-notifications` package for components like InAppMessaging. Also sets deprecation messages for `InAppMessagingDisplay`, `InAppMessagingProvider` and `useInAppMessaging` in `ui-react` package as they will be moved out in a future breaking change release.
  - Adds new `ui-react-geo` package for Geo related components like `MapView` and `LocationSearch`. They will be moved out from `ui-react` in a future breaking change release.
