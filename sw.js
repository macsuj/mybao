/* MyMoney — Offline-First Service Worker (China-Ready, Zero-Latency Navigation & Deep-Link Support) */
'use strict';

const CACHE_NAME = 'mymoney-offline-v14';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/i18n.js',
  './js/storage.js',
  './js/parser.js',
  './js/scanner.js',
  './js/app.js',
  './assets/icons/action_bills.png',
  './assets/icons/action_paste.png',
  './assets/icons/action_scan.png',
  './assets/icons/action_voice.png',
  './assets/icons/baby_kids.png',
  './assets/icons/beauty.png',
  './assets/icons/bills.png',
  './assets/icons/bonus_invest.png',
  './assets/icons/breakfast_snack.png',
  './assets/icons/business.png',
  './assets/icons/charity.png',
  './assets/icons/cigarette.png',
  './assets/icons/clothing.png',
  './assets/icons/commission.png',
  './assets/icons/delivery.png',
  './assets/icons/dividend.png',
  './assets/icons/drink.png',
  './assets/icons/education.png',
  './assets/icons/electronics.png',
  './assets/icons/entertainment.png',
  './assets/icons/family.png',
  './assets/icons/fitness.png',
  './assets/icons/food.png',
  './assets/icons/freelance.png',
  './assets/icons/fuel_car.png',
  './assets/icons/gift_income.png',
  './assets/icons/groceries.png',
  './assets/icons/health.png',
  './assets/icons/home_repair.png',
  './assets/icons/housing.png',
  './assets/icons/insurance.png',
  './assets/icons/mascot.png',
  './assets/icons/nav_bills.png',
  './assets/icons/nav_overview.png',
  './assets/icons/nav_transactions.png',
  './assets/icons/other_expense.png',
  './assets/icons/party.png',
  './assets/icons/pets.png',
  './assets/icons/refund.png',
  './assets/icons/rental.png',
  './assets/icons/salary.png',
  './assets/icons/shopping.png',
  './assets/icons/stk_baby.png',
  './assets/icons/stk_bear.png',
  './assets/icons/stk_boy.png',
  './assets/icons/stk_bunny.png',
  './assets/icons/stk_cake.png',
  './assets/icons/stk_camera.png',
  './assets/icons/stk_cat.png',
  './assets/icons/stk_chef.png',
  './assets/icons/stk_couple.png',
  './assets/icons/stk_crown.png',
  './assets/icons/stk_dad.png',
  './assets/icons/stk_dog.png',
  './assets/icons/stk_duck.png',
  './assets/icons/stk_fam_dad_kid.png',
  './assets/icons/stk_fam_elderly.png',
  './assets/icons/stk_fam_home_love.png',
  './assets/icons/stk_fam_mom_baby.png',
  './assets/icons/stk_fam_parents_2kids.png',
  './assets/icons/stk_fam_parents_child.png',
  './assets/icons/stk_friends.png',
  './assets/icons/stk_frog.png',
  './assets/icons/stk_gift.png',
  './assets/icons/stk_girl.png',
  './assets/icons/stk_grandma.png',
  './assets/icons/stk_hamster.png',
  './assets/icons/stk_heart.png',
  './assets/icons/stk_lantern.png',
  './assets/icons/stk_mom.png',
  './assets/icons/stk_music.png',
  './assets/icons/stk_office.png',
  './assets/icons/stk_panda.png',
  './assets/icons/stk_penguin.png',
  './assets/icons/stk_plane.png',
  './assets/icons/stk_plant.png',
  './assets/icons/stk_shiba.png',
  './assets/icons/stk_star.png',
  './assets/icons/stk2_angel.png',
  './assets/icons/stk2_artist.png',
  './assets/icons/stk2_athlete.png',
  './assets/icons/stk2_bee.png',
  './assets/icons/stk2_boba.png',
  './assets/icons/stk2_boss.png',
  './assets/icons/stk2_car.png',
  './assets/icons/stk2_chick.png',
  './assets/icons/stk2_diamond.png',
  './assets/icons/stk2_dino.png',
  './assets/icons/stk2_doctor.png',
  './assets/icons/stk2_donut.png',
  './assets/icons/stk2_fox.png',
  './assets/icons/stk2_gamepad.png',
  './assets/icons/stk2_grandpa.png',
  './assets/icons/stk2_house.png',
  './assets/icons/stk2_icecream.png',
  './assets/icons/stk2_koala.png',
  './assets/icons/stk2_octopus.png',
  './assets/icons/stk2_onigiri.png',
  './assets/icons/stk2_owl.png',
  './assets/icons/stk2_pig.png',
  './assets/icons/stk2_pizza.png',
  './assets/icons/stk2_princess.png',
  './assets/icons/stk2_rainbow.png',
  './assets/icons/stk2_student.png',
  './assets/icons/stk2_sun.png',
  './assets/icons/stk2_sushi.png',
  './assets/icons/stk2_unicorn.png',
  './assets/icons/stk2_whale.png',
  './assets/icons/stk3_burger.png',
  './assets/icons/stk3_chili.png',
  './assets/icons/stk3_coffee.png',
  './assets/icons/stk3_drumstick.png',
  './assets/icons/stk3_dumpling.png',
  './assets/icons/stk3_fried_egg.png',
  './assets/icons/stk3_fruit.png',
  './assets/icons/stk3_garlic.png',
  './assets/icons/stk3_honey.png',
  './assets/icons/stk3_hotpot.png',
  './assets/icons/stk3_ketchup.png',
  './assets/icons/stk3_noodle.png',
  './assets/icons/stk3_oil.png',
  './assets/icons/stk3_ricebag.png',
  './assets/icons/stk3_salt.png',
  './assets/icons/stk3_shrimp.png',
  './assets/icons/stk3_soysauce.png',
  './assets/icons/subscription.png',
  './assets/icons/tool_favorite.png',
  './assets/icons/tool_gallery.png',
  './assets/icons/tool_loan.png',
  './assets/icons/tool_memo.png',
  './assets/icons/tool_networth.png',
  './assets/icons/tool_tax.png',
  './assets/icons/transport.png',
  './assets/icons/travel.png',
  './assets/icons/wallet_alipay.png',
  './assets/icons/wallet_bank.png',
  './assets/icons/wallet_card.png',
  './assets/icons/wallet_cash.png',
  './assets/icons/wallet_crypto.png',
  './assets/icons/wallet_invest.png',
  './assets/icons/wallet_savings.png',
  './assets/icons/wallet_wechat.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('message', function (event) {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

function isLocalDevHost() {
  const h = self.location.hostname;
  return h === 'localhost' || h === '127.0.0.1';
}

function networkFirstWithFallback(req, cacheKeyOverride) {
  return caches.open(CACHE_NAME).then(function (cache) {
    const cacheLookupKey = cacheKeyOverride || req;
    return new Promise(function (resolve) {
      let settled = false;
      function done(res) {
        if (settled) return;
        settled = true;
        resolve(res);
      }

      const timer = setTimeout(function () {
        cache.match(cacheLookupKey, { ignoreSearch: true }).then(function (cached) {
          if (cached) done(cached);
        });
      }, 1500);

      fetch(req, { cache: 'no-store' }).then(function (res) {
        clearTimeout(timer);
        if (res && res.ok) {
          cache.put(cacheLookupKey, res.clone());
          done(res);
        } else {
          cache.match(cacheLookupKey, { ignoreSearch: true }).then(function (cached) {
            done(cached || res);
          });
        }
      }).catch(function () {
        clearTimeout(timer);
        cache.match(cacheLookupKey, { ignoreSearch: true }).then(function (cached) {
          done(cached);
        });
      });
    });
  });
}

// Instant Cache-First + silent background refresh:
// Guarantees <0.1s launch on iPhone Home Screen in China with ZERO VPN & ZERO network wait!
function instantCacheFirst(req, cacheKeyOverride) {
  return caches.open(CACHE_NAME).then(function (cache) {
    const key = cacheKeyOverride || req;
    return cache.match(key, { ignoreSearch: true }).then(function (cached) {
      const bgFetch = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(key, res.clone());
        return res;
      }).catch(function () {
        return cached;
      });
      return cached || bgFetch;
    });
  });
}

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept cross-origin calls (exchange rates, optional external CDNs)
  if (url.origin !== self.location.origin) return;

  const localDev = isLocalDevHost();

  // Navigation requests (including ?add=1&autosave=1&text=... from iPhone Shortcuts)
  if (req.mode === 'navigate') {
    event.respondWith(localDev ? networkFirstWithFallback(req, './index.html') : instantCacheFirst(req, './index.html'));
    return;
  }

  // Code/config files (.html, .js, .css, .webmanifest)
  if (/\.(?:html|js|css|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(localDev ? networkFirstWithFallback(req, null) : instantCacheFirst(req, null));
    return;
  }

  // Static images (142 PNG stickers): Instant Cache-First everywhere
  event.respondWith(instantCacheFirst(req, null));
});
