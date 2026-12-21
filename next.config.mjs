/** @type {import('next').NextConfig} */
const SITE = "https://jmrhabitat.com";

const nextConfig = {
  async redirects() {
    return [
      // Known image-like React keys discovered as URLs; keep recovery exact.
      {
        source: "/assets/images/products/j-2218/scene-square.webp-4",
        destination: `${SITE}/assets/images/products/j-2218/scene-square.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/j-2008/main-01-j-2008-front.webp-3",
        destination: `${SITE}/assets/images/products/j-2008/main-01-j-2008-front.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/ht-02/real-02.webp-1",
        destination: `${SITE}/assets/images/products/ht-02/real-02.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/jt-6003/real-05.webp-4",
        destination: `${SITE}/assets/images/products/jt-6003/real-05.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/details/jmr-2103-02-workshop.webp-0",
        destination: `${SITE}/assets/images/products/details/jmr-2103-02-workshop.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/details/jmr-3107-product-view.webp-0",
        destination: `${SITE}/assets/images/products/details/jmr-3107-product-view.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/details/j-5496-product-view.webp-0",
        destination: `${SITE}/assets/images/products/details/j-5496-product-view.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/details/jmr-018-product-view.webp-0",
        destination: `${SITE}/assets/images/products/details/jmr-018-product-view.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/ht-02/real-06.webp-5",
        destination: `${SITE}/assets/images/products/ht-02/real-06.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/j-2218/real-04.webp-3",
        destination: `${SITE}/assets/images/products/j-2218/real-04.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/mh-01/scene-square.webp-4",
        destination: `${SITE}/assets/images/products/mh-01/scene-square.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/details/j-2007-product-view.webp-0",
        destination: `${SITE}/assets/images/products/details/j-2007-product-view.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/j-2211/real-04.webp-3",
        destination: `${SITE}/assets/images/products/j-2211/real-04.webp`,
        permanent: true
      },
      {
        source: "/assets/images/products/jt-6004/scene-square.webp-7",
        destination: `${SITE}/assets/images/products/jt-6004/scene-square.webp`,
        permanent: true
      },
      // ── 旧集合 slug 更名（集合页仍在，仅换了更语义化的地址） ──────────────
      // classic-3670 / neoclassical-2250 / aluminum-glass-lite-doors 原本与门款设计
      // 页 slug 撞车，已改名，避免同一关键词两个可索引 URL 互相蚕食。
      {
        // 用绝对地址做目标：www + 尾斜杠的请求只需「去尾斜杠 → 一次性跳到规范域」共 2 跳，
        // 不再出现「去尾斜杠 → 站内跳转 → www 归一化」的 3 跳链。
        source: "/products/fusion-5843",
        destination: `${SITE}/products/doors-with-lites`,
        permanent: true
      },
      {
        source: "/products/classic-3670",
        destination: `${SITE}/products/elegant-steel-doors`,
        permanent: true
      },
      {
        source: "/products/neoclassical-2250",
        destination: `${SITE}/products/steel-core-armored-doors`,
        permanent: true
      },
      {
        source: "/products/aluminum-glass-lite-doors",
        destination: `${SITE}/products/doors-with-lites`,
        permanent: true
      },

      // ── 已下线的单款集合 → 对应门款详情页（这两条是必需的重定向） ────────
      // 原来这两个 slug 既是「只有一个产品的集合」又是同名门款，造成重复 URL；
      // 集合已删除，旧地址必须指向唯一的设计详情页，否则变成 404。
      {
        source: "/products/moonlight-3610",
        destination: `${SITE}/door-designs/moonlight-3610`,
        permanent: true
      },
      {
        source: "/products/pivot-prime-5893",
        destination: `${SITE}/door-designs/pivot-prime-5893-oversized-aluminum-pivot-front-door`,
        permanent: true
      },

      // ── YouTube 描述短链接（未完成高级功能验证时也能完整显示） ──────────
      {
        source: "/steel",
        destination: `${SITE}/products/steel-entry-doors`,
        permanent: true
      },
      {
        source: "/aluminum",
        destination: `${SITE}/products/modern-aluminum-front-doors`,
        permanent: true
      },
      // Ventilation doors category renamed (was iron-ventilation-doors).
      {
        source: "/products/iron-ventilation-doors",
        destination: `${SITE}/products/ventilation-doors`,
        permanent: true
      },
      // 2026-12-21 model renames: Fusion #5843 -> J-5843, Arched Neoclassical -> J-3662 steel door (one-hop 308).
      {
        source: "/door-designs/fusion-5843-thermal-break-aluminum-door-with-sidelight",
        destination: `${SITE}/door-designs/j-5843-thermal-break-aluminum-door-with-sidelight`,
        permanent: true
      },
      {
        source: "/door-designs/j-3662-arched-steel-front-door",
        destination: `${SITE}/door-designs/j-3662-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/arched-neoclassical-steel-front-door",
        destination: `${SITE}/door-designs/j-3662-steel-front-door`,
        permanent: true
      },
      // 2026-12-15 URL keyword renames: every slug carries door + type keyword (49, one-hop 308).
      {
        source: "/door-designs/fusion-5843",
        destination: `${SITE}/door-designs/j-5843-thermal-break-aluminum-door-with-sidelight`,
        permanent: true
      },
      {
        source: "/door-designs/j-0555",
        destination: `${SITE}/door-designs/j-0555-anthracite-aluminum-front-door-with-sidelight`,
        permanent: true
      },
      {
        source: "/door-designs/j-4244",
        destination: `${SITE}/door-designs/j-4244-arched-aluminum-front-door-with-glass`,
        permanent: true
      },
      {
        source: "/door-designs/jt-02",
        destination: `${SITE}/door-designs/jt-02-wood-grain-aluminum-front-door-with-sidelight`,
        permanent: true
      },
      {
        source: "/door-designs/j-2009",
        destination: `${SITE}/door-designs/j-2009-fluted-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/j-2002",
        destination: `${SITE}/door-designs/j-2002-wood-grain-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/j-2006",
        destination: `${SITE}/door-designs/j-2006-fluted-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/j-2007",
        destination: `${SITE}/door-designs/j-2007-sandalwood-grain-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/j-2015",
        destination: `${SITE}/door-designs/j-2015-patterned-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-2662",
        destination: `${SITE}/door-designs/jmr-2662-unequal-double-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-2003",
        destination: `${SITE}/door-designs/jmr-2003-steel-front-door-with-sculptural-pull`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-2103",
        destination: `${SITE}/door-designs/jmr-2103-two-tone-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-2110",
        destination: `${SITE}/door-designs/jmr-2110-steel-front-door-with-horizontal-pull`,
        permanent: true
      },
      {
        source: "/door-designs/j-2008",
        destination: `${SITE}/door-designs/j-2008-textured-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/j-2215",
        destination: `${SITE}/door-designs/j-2215-flush-lock-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-015",
        destination: `${SITE}/door-designs/jmr-015-blue-grey-armored-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-018",
        destination: `${SITE}/door-designs/jmr-018-champagne-gold-steel-core-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-3107",
        destination: `${SITE}/door-designs/jmr-3107-steel-front-door-with-house-number`,
        permanent: true
      },
      {
        source: "/door-designs/j-2055",
        destination: `${SITE}/door-designs/j-2055-wood-grain-armored-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-3610",
        destination: `${SITE}/door-designs/jmr-3610-fluted-armored-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-3618",
        destination: `${SITE}/door-designs/jmr-3618-bronze-armored-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-3670",
        destination: `${SITE}/door-designs/jmr-3670-classic-panelled-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-3672",
        destination: `${SITE}/door-designs/jmr-3672-sage-green-classic-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/pivot-prime-5893",
        destination: `${SITE}/door-designs/pivot-prime-5893-oversized-aluminum-pivot-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/j-5496",
        destination: `${SITE}/door-designs/j-5496-oxidized-look-aluminum-pivot-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/arched-neoclassical-entry",
        destination: `${SITE}/door-designs/j-3662-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-5801",
        destination: `${SITE}/door-designs/jmr-5801-geometric-double-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jmr-3701",
        destination: `${SITE}/door-designs/jmr-3701-modern-steel-front-door-with-recessed-pull`,
        permanent: true
      },
      {
        source: "/door-designs/pz-05",
        destination: `${SITE}/door-designs/pz-05-modern-pivot-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jt-27",
        destination: `${SITE}/door-designs/jt-27-steel-front-door-with-vertical-metallic-accent`,
        permanent: true
      },
      {
        source: "/door-designs/jt-6001",
        destination: `${SITE}/door-designs/jt-6001-fluted-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jt-6002",
        destination: `${SITE}/door-designs/jt-6002-patterned-panel-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jt-6003",
        destination: `${SITE}/door-designs/jt-6003-wood-look-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jt-6004",
        destination: `${SITE}/door-designs/jt-6004-steel-ventilation-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/j-2245",
        destination: `${SITE}/door-designs/j-2245-steel-front-door-with-wood-look-panel`,
        permanent: true
      },
      {
        source: "/door-designs/j-2218",
        destination: `${SITE}/door-designs/j-2218-grey-steel-front-door-with-gold-fluted-accent`,
        permanent: true
      },
      {
        source: "/door-designs/j-2211",
        destination: `${SITE}/door-designs/j-2211-fluted-steel-front-door-with-copper-accent`,
        permanent: true
      },
      {
        source: "/door-designs/mh-01",
        destination: `${SITE}/door-designs/mh-01-modern-double-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/ht-01",
        destination: `${SITE}/door-designs/ht-01-thermal-break-aluminum-front-door-with-glass`,
        permanent: true
      },
      {
        source: "/door-designs/ht-02",
        destination: `${SITE}/door-designs/ht-02-six-panel-thermal-break-aluminum-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jt-6005",
        destination: `${SITE}/door-designs/jt-6005-classic-two-panel-steel-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/jt-6006",
        destination: `${SITE}/door-designs/jt-6006-steel-front-door-with-fluted-accent`,
        permanent: true
      },
      {
        source: "/door-designs/jt-6007",
        destination: `${SITE}/door-designs/jt-6007-steel-front-door-with-arched-molding`,
        permanent: true
      },
      {
        source: "/door-designs/jt-6008",
        destination: `${SITE}/door-designs/jt-6008-black-fluted-aluminum-front-door`,
        permanent: true
      },
      {
        source: "/door-designs/ht-03",
        destination: `${SITE}/door-designs/ht-03-thermal-break-aluminum-front-door-with-sidelight`,
        permanent: true
      },
      {
        source: "/products/essentials",
        destination: `${SITE}/products/essential-entrance-doors`,
        permanent: true
      },
      {
        source: "/products/steel-core-armored",
        destination: `${SITE}/products/steel-core-armored-doors`,
        permanent: true
      },
      {
        source: "/blog/pivot-vs-traditional",
        destination: `${SITE}/blog/pivot-door-vs-hinged-door`,
        permanent: true
      },
      {
        source: "/blog/middle-east-showcase",
        destination: `${SITE}/blog/middle-east-door-exhibition-showcase`,
        permanent: true
      },
      // Glass + sidelights merged into one category page (2026-12-15).
      {
        source: "/products/front-doors-with-glass",
        destination: `${SITE}/products/front-doors-with-glass-and-sidelights`,
        permanent: true
      },
      {
        source: "/products/front-doors-with-sidelights",
        destination: `${SITE}/products/front-doors-with-glass-and-sidelights`,
        permanent: true
      },
      // Modern + aluminum merged into one category page, armored supporting (2026-12-15).
      {
        source: "/products/modern-front-doors",
        destination: `${SITE}/products/modern-aluminum-front-doors`,
        permanent: true
      },
      {
        source: "/products/aluminum-entry-doors",
        destination: `${SITE}/products/modern-aluminum-front-doors`,
        permanent: true
      },
      {
        source: "/thermal-break",
        destination: `${SITE}/products/thermal-break-aluminum-doors`,
        permanent: true
      }
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co"
      }
    ]
  }
};

export default nextConfig;
