import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "catatankode-dev",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "blog",
  "theme": "default",
  "colorTheme": "chocolaris",
  "site": {
    "name": "catatankode.dev",
    "locale": "id",
    "tagline": "Catatan teknologi yang jujur, praktis, dan terus diperbarui.",
    "seo": {
      "title": "catatankode.dev — Catatan Teknologi & Pemrograman",
      "description": "Blog pribadi Andi Pratama tentang pemrograman, tips web, dan ulasan perangkat. Ditulis dengan sederhana agar mudah dipahami dan dipakai.",
      "keywords": [
        "catatan kode",
        "pemrograman",
        "tips web",
        "ulasan perangkat",
        "blog teknologi",
        "belajar coding"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "catatankode.dev",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Artikel",
                "href": "/blog/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "section#hero": {
          "content": {
            "p.eyebrow": {
              "content": "Catatan teknologi & pemrograman"
            },
            "h1.title": {
              "content": "Belajar teknologi lewat catatan yang jujur dan praktis"
            },
            "p.description": {
              "content": "catatankode.dev adalah tempat saya, Andi Pratama, membagikan catatan seputar pemrograman, tip web, dan ulasan perangkat. Semua ditulis dari pengalaman langsung, dengan bahasa yang mudah diikuti."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/blog"
                  },
                  "content": "Baca Catatan Terbaru"
                }
              }
            }
          }
        },
        "section#benefits": {
          "content": {
            "p.eyebrow": {
              "content": "Kenapa membaca di sini"
            },
            "div#benefits": {
              "builder": "carousel",
              "isRoot": true,
              "config": {
                "animation": "slide"
              },
              "content": [
                {
                  "title": "Tutorial pemrograman yang bisa langsung dipakai",
                  "desc": "Setiap tutorial disusun langkah demi langkah, lengkap dengan contoh kode dan penjelasan alasan di baliknya, sehingga bisa langsung kamu coba di proyek sendiri.",
                  "image": ""
                },
                {
                  "title": "Tips web yang ringkas dan relevan",
                  "desc": "Catatan singkat tentang performa, aksesibilitas, dan praktik terbaik pengembangan web yang sering terlewat, ditulis tanpa basa-basi.",
                  "image": ""
                },
                {
                  "title": "Ulasan perangkat tanpa bias",
                  "desc": "Pandangan jujur tentang perangkat dan alat yang saya pakai sehari-hari, termasuk kelebihan, kekurangan, dan untuk siapa alat tersebut cocok.",
                  "image": ""
                },
                {
                  "title": "Catatan belajar yang terbuka",
                  "desc": "Saya juga menulis kesalahan dan pelajaran yang saya dapat saat belajar, supaya kamu bisa melewati jalan yang sama dengan lebih cepat.",
                  "image": ""
                }
              ]
            }
          }
        },
        "section#about": {
          "content": {
            "h2.title": {
              "content": "Tentang catatankode.dev"
            },
            "p.description": {
              "content": "catatankode.dev dikelola oleh Andi Pratama sebagai ruang untuk mendokumentasikan perjalanan belajar teknologi. Fokusnya sederhana: menulis catatan yang jelas, dapat diuji, dan bermanfaat bagi siapa pun yang sedang membangun sesuatu di web."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            }
          }
        },
        "section#cta": {
          "content": {
            "h2.title": {
              "content": "Ada topik yang ingin dibahas?"
            },
            "p.description": {
              "content": "Saya senang menerima pertanyaan, koreksi, atau usulan topik. Kirim pesan lewat email dan mari berdiskusi."
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "mailto:saya@catatankode.dev"
                  },
                  "content": "Kirim Email"
                }
              }
            }
          }
        }
      },
      "modules": [
        "animations",
        "http"
      ]
    },
    {
      "id": "posts",
      "route": "/blog",
      "label": "Blog",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "catatankode.dev",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Artikel",
                "href": "/blog/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {},
            {}
          ]
        },
        "div#posts": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {
              "title": "Memulai Proyek Web Pertama: Panduan dari Nol",
              "excerpt": "Langkah awal menyiapkan struktur proyek, memilih alat, dan menjaga kode tetap rapi sejak hari pertama.",
              "date": "12 Desember 2026"
            },
            {
              "title": "Tips Web: Tiga Cara Sederhana Mempercepat Halaman",
              "excerpt": "Mengurangi ukuran gambar, memanfaatkan cache, dan menunda skrip yang tidak perlu untuk halaman yang lebih cepat.",
              "date": "5 Desember 2026"
            },
            {
              "title": "Ulasan Laptop Kerja untuk Pengembang Web",
              "excerpt": "Catatan pemakaian setelah beberapa bulan: kenyamanan keyboard, daya tahan baterai, dan performa untuk kompilasi.",
              "date": "28 November 2026"
            },
            {
              "title": "Kesalahan yang Sering Saya Lakukan Saat Belajar Pemrograman",
              "excerpt": "Pelajaran pribadi tentang menulis kode, membaca dokumentasi, dan pentingnya membangun proyek kecil.",
              "date": "20 November 2026"
            }
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "post",
      "route": "/blog/:id",
      "label": "Artikel",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "catatankode.dev",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Artikel",
                "href": "/blog/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {},
            {}
          ]
        },
        "div#post": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {},
            {},
            {},
            {}
          ]
        }
      }
    },
    {
      "id": "about",
      "route": "/tentang",
      "label": "Tentang",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "catatankode.dev",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Artikel",
                "href": "/blog/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {},
            {}
          ]
        },
        "div#story": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {},
            {},
            {},
            {}
          ]
        }
      }
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbx-yPrrmJSTxRENatzbW_AOtT-pGZzAAiZs0cfPaRW5Ap7tJEgPygg__Vbr9Ptj8_7d/exec",
      "params": {
        "apiKey": "CMSmPoBzNe2UfAEm4Si8uxlwbRKkLVVNJPT3"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbx-yPrrmJSTxRENatzbW_AOtT-pGZzAAiZs0cfPaRW5Ap7tJEgPygg__Vbr9Ptj8_7d/exec",
      "params": {
        "apiKey": "CMSmPoBzNe2UfAEm4Si8uxlwbRKkLVVNJPT3"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "blog",
      "web-name": "catatankode.dev",
      "web-reason": "menulis catatan teknologi: pemrograman, tip web, dan ulasan perangkat",
      "web-author": "Andi Pratama",
      "contact-email": "saya@catatankode.dev",
      "contact-company": "Catatan Kode",
      "address-jalan": "jl. kenanga no.7",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true,
      "detail-product": [
        {}
      ]
    },
    "generatedAt": "2026-12-18T00:23:48.246Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "uid")) === "uid" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by uid: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byUid = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const uid = String(homepageRow(row, "uid") || "").trim();
    if (uid) byUid[uid] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byUid[entry.uid];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}


const assets = {
  modules: {
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/article": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/article.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/carousel": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/carousel.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("article", () => ({ path: "@aio-ui/article" }));
registry.register("carousel", () => ({ path: "@aio-ui/carousel" }));
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSmPoBzNe2UfAEm4Si8uxlwbRKkLVVNJPT3"};
const HOMEPAGE_SEED = {"prefix":"aio:catatankode-dev:0.3.4:2026-12-18T00:23:48.246Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSmPoBzNe2UfAEm4Si8uxlwbRKkLVVNJPT3"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"uid":"h-001","component":"menu","name":"menu"},{"uid":"h-002","name":"hero","content":"h-002-c001, h-002-c002, h-002-c003, h-002-c004, h-002-c005"},{"uid":"h-002-c001","name":"eyebrow","text":"Catatan teknologi & pemrograman"},{"uid":"h-002-c002","name":"title","text":"Belajar teknologi lewat catatan yang jujur dan praktis"},{"uid":"h-002-c003","name":"description","text":"catatankode.dev adalah tempat saya, Andi Pratama, membagikan catatan seputar pemrograman, tip web, dan ulasan perangkat. Semua ditulis dari pengalaman langsung, dengan bahasa yang mudah diikuti."},{"uid":"h-002-c004","name":"media"},{"uid":"h-002-c005","name":"actions","content":"h-002-c005-c001"},{"uid":"h-002-c005-c001","name":"action","text":"Baca Catatan Terbaru"},{"uid":"h-003","name":"benefits","content":"h-003-c001, h-003-c002"},{"uid":"h-003-c001","name":"eyebrow","text":"Kenapa membaca di sini"},{"uid":"h-003-c002","component":"carousel","name":"benefits","content":"h-003-c002-gc001, h-003-c002-gc002, h-003-c002-gc003, h-003-c002-gc004"},{"uid":"h-003-c002-gc001","component":"carousel","name":"Tutorial pemrograman yang bisa langsung dipakai","text":"Setiap tutorial disusun langkah demi langkah, lengkap dengan contoh kode dan penjelasan alasan di baliknya, sehingga bisa langsung kamu coba di proyek sendiri."},{"uid":"h-003-c002-gc002","component":"carousel","name":"Tips web yang ringkas dan relevan","text":"Catatan singkat tentang performa, aksesibilitas, dan praktik terbaik pengembangan web yang sering terlewat, ditulis tanpa basa-basi."},{"uid":"h-003-c002-gc003","component":"carousel","name":"Ulasan perangkat tanpa bias","text":"Pandangan jujur tentang perangkat dan alat yang saya pakai sehari-hari, termasuk kelebihan, kekurangan, dan untuk siapa alat tersebut cocok."},{"uid":"h-003-c002-gc004","component":"carousel","name":"Catatan belajar yang terbuka","text":"Saya juga menulis kesalahan dan pelajaran yang saya dapat saat belajar, supaya kamu bisa melewati jalan yang sama dengan lebih cepat."},{"uid":"h-004","name":"about","content":"h-004-c001, h-004-c002, h-004-c003"},{"uid":"h-004-c001","name":"title","text":"Tentang catatankode.dev"},{"uid":"h-004-c002","name":"description","text":"catatankode.dev dikelola oleh Andi Pratama sebagai ruang untuk mendokumentasikan perjalanan belajar teknologi. Fokusnya sederhana: menulis catatan yang jelas, dapat diuji, dan bermanfaat bagi siapa pun yang sedang membangun sesuatu di web."},{"uid":"h-004-c003","name":"media"},{"uid":"h-005","name":"cta","content":"h-005-c001, h-005-c002, h-005-c003"},{"uid":"h-005-c001","name":"title","text":"Ada topik yang ingin dibahas?"},{"uid":"h-005-c002","name":"description","text":"Saya senang menerima pertanyaan, koreksi, atau usulan topik. Kirim pesan lewat email dan mari berdiskusi."},{"uid":"h-005-c003","name":"actions","content":"h-005-c003-c001"},{"uid":"h-005-c003-c001","name":"action","text":"Kirim Email"}],"fields":[{"title":"uid","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"content","type":"textarea"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":24,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:catatankode-dev:0.3.4:2026-12-18T00:23:48.246Z";
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });

const pages = Object.fromEntries(PRESET.pages.map((page) => [page.id, page.content]));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by uid (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "uid": "h-001",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002",
    "path": [
      "section#hero"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c001",
    "path": [
      "section#hero",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c002",
    "path": [
      "section#hero",
      "content",
      "h1.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c003",
    "path": [
      "section#hero",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c004",
    "path": [
      "section#hero",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005",
    "path": [
      "section#hero",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005-c001",
    "path": [
      "section#hero",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003",
    "path": [
      "section#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c001",
    "path": [
      "section#benefits",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-gc001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc004",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-004",
    "path": [
      "section#about"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c001",
    "path": [
      "section#about",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002",
    "path": [
      "section#about",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c003",
    "path": [
      "section#about",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005",
    "path": [
      "section#cta"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c001",
    "path": [
      "section#cta",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c002",
    "path": [
      "section#cta",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c003",
    "path": [
      "section#cta",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c003-c001",
    "path": [
      "section#cta",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "carousel",
      "menu"
    ]
  },
  {
    "route": "posts",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  },
  {
    "route": "post",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  },
  {
    "route": "about",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0]?.id,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(HashRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
