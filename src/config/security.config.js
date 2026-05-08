const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const helmetConfig = {
  contentSecurityPolicy: {
    directives: {
      // ១. ជាច្បាប់ដើម៖ អនុញ្ញាតឱ្យទាញយក Resource (JS, CSS, Images) តែពី Server ខ្លួនឯងប៉ុណ្ណោះ
      defaultSrc: ["'self'"],

      // ២. អនុញ្ញាតឱ្យ Run JavaScript ពី៖ ខ្លួនឯង, CDN ខាងក្រៅ, Google Analytics និង កូដ inline ខ្លះៗ
      scriptSrc: [
        "'self'",
        "https://cdn.jsdelivr.net",
        "www.google-analytics.com",
        "'unsafe-inline'",
      ],

      // ៣. អនុញ្ញាតឱ្យប្រើ CSS ពី៖ ខ្លួនឯង, Google Fonts និង ការសរសេរ style ផ្ទាល់ក្នុង HTML
      styleSrc: ["'self'", "https://fonts.googleapis.com", "'unsafe-inline'"],

      // ៤. អនុញ្ញាតឱ្យប្រើរូបភាពពី៖ ខ្លួនឯង, Cloudinary, វេបសាយដែលយើងទុកចិត្ត និង រូបភាពប្រភេទ base64 (data:)
      imgSrc: [
        "'self'",
        "data:",
        "https://trusted-images.com",
        "https://res.cloudinary.com",
      ],

      // ៥. កំណត់ឱ្យ API អាចទាក់ទង (Fetch/Axios) បានតែជាមួយ Server ខ្លួនឯង និង Domain API ផ្លូវការរបស់យើង
      connectSrc: ["'self'", "https://api.yourdomain.com"],

      // ៦. អនុញ្ញាតឱ្យទាញយក Font ពី៖ ខ្លួនឯង និង ម៉ាស៊ីនបម្រើរបស់ Google (gstatic)
      fontSrc: ["'self'", "https://fonts.gstatic.com"],

      // ៧. បិទមិនឱ្យប្រើ Plugins គ្រោះថ្នាក់ដូចជា Flash ឬ Java Applets ឡើយ
      objectSrc: ["'none'"],

      // ៨. ការពារ Clickjacking៖ ហាមដាច់ខាតមិនឱ្យវេបសាយផ្សេង យក Web យើងទៅដាក់ក្នុង Iframe របស់គេ
      frameAncestors: ["'none'"],

      // ៩. បង្ខំឱ្យ Browser ប្ដូររាល់ការហៅពី http ទៅជា https ទាំងអស់ដើម្បីសុវត្ថិភាព
      upgradeInsecureRequests: [],
    },
  },

  // បញ្ជូនព័ត៌មាន URL ទៅកាន់ Web ផ្សេងត្រឹមតែ Domain ដើមប៉ុណ្ណោះ (ការពារការជះទិន្នន័យឯកជនតាម URL)
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },

  // បើកតម្រងការពារការលួចបញ្ចូលកូដពីសំណាក់ Browser (XSS Auditor)
  xssFilter: true,

  // ការពារ Browser កុំឱ្យស្មានប្រភេទ File ដោយខ្លួនឯង (បង្ការការបន្លំមេរោគក្នុងរូបភាព)
  noSniff: true,

  // លាក់អត្តសញ្ញាណ៖ មិនឱ្យគេដឹងថា Server យើងប្រើ Express.js ឡើយ
  hidePoweredBy: true,
};

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true, // return limit info ក្នុង headers
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message:
      "Too many login attempts from the same IP, please try again later.",
  },
});

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
});

module.exports = { helmetConfig, globalLimiter, authLimiter, apiLimiter };
