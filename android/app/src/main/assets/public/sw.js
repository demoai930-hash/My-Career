/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "aaa7f5edbd8ebf1a1ade899bfc445b7f"
  }, {
    "url": "pwa-512x512.png",
    "revision": "29616cd5997edb8a857288bb9c278d62"
  }, {
    "url": "pwa-192x192.png",
    "revision": "632b7fabbed01f874b256ebefce83b87"
  }, {
    "url": "index.html",
    "revision": "55504685e6ca64bbc0c785084c2c885a"
  }, {
    "url": "favicon.ico",
    "revision": "a79305f8f846227eef55efad0b973c0a"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "1abb52cd734ceebc4e83418b5c940706"
  }, {
    "url": "src/assets/images/mentor_ai_illustration_1796531809515.jpg",
    "revision": "3308be18da708bc15ee05ca98055d918"
  }, {
    "url": "src/assets/images/hero_career_guidance_1796531809135.jpg",
    "revision": "6ce873910894f35ee06b045a1858af1c"
  }, {
    "url": "src/assets/images/campus_scholarship_banner_1796531810050.jpg",
    "revision": "0fd5682c5e4d78d54f1c101d53f772b4"
  }, {
    "url": "src/assets/images/app_logo_emblem_1796531808276.jpg",
    "revision": "37bbf29be88ca5b6dd7ea62d60bc7e87"
  }, {
    "url": "assets/index-DPU8oqxV.js",
    "revision": null
  }, {
    "url": "assets/index-C4FhHd96.css",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "1abb52cd734ceebc4e83418b5c940706"
  }, {
    "url": "favicon.ico",
    "revision": "a79305f8f846227eef55efad0b973c0a"
  }, {
    "url": "pwa-192x192.png",
    "revision": "632b7fabbed01f874b256ebefce83b87"
  }, {
    "url": "pwa-512x512.png",
    "revision": "29616cd5997edb8a857288bb9c278d62"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "aaa7f5edbd8ebf1a1ade899bfc445b7f"
  }, {
    "url": "manifest.webmanifest",
    "revision": "13b537df054694a026b2f295471740d4"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
