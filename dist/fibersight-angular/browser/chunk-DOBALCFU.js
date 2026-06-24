import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-ULV6M2CP.js";

// src/app/services/theme.service.ts
var _ThemeService = class _ThemeService {
  constructor() {
    this.isDark = signal(this.shouldBeDark(), ...ngDevMode ? [{ debugName: "isDark" }] : []);
    this.applyTheme();
    setInterval(() => {
      const shouldDark = this.shouldBeDark();
      if (shouldDark !== this.isDark()) {
        this.isDark.set(shouldDark);
        this.applyTheme();
      }
    }, 6e4);
  }
  // Dark: 17:00 – 05:00 | Light: 05:01 – 16:59
  shouldBeDark() {
    const h = (/* @__PURE__ */ new Date()).getHours();
    return h >= 17 || h < 5;
  }
  /**
   * Re-sync theme to the current time schedule.
   * This replaces the free-toggle — no manual override is allowed.
   * The theme is always determined by shouldBeDark().
   */
  syncToSchedule() {
    const shouldDark = this.shouldBeDark();
    this.isDark.set(shouldDark);
    this.applyTheme();
  }
  /** @deprecated Use syncToSchedule() — theme is locked to time schedule */
  toggle() {
    this.syncToSchedule();
  }
  applyTheme() {
    const html = document.documentElement;
    if (this.isDark()) {
      html.classList.add("dark");
      html.classList.remove("light");
    } else {
      html.classList.remove("dark");
      html.classList.add("light");
    }
  }
};
_ThemeService.\u0275fac = function ThemeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ThemeService)();
};
_ThemeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ThemeService, factory: _ThemeService.\u0275fac, providedIn: "root" });
var ThemeService = _ThemeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThemeService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  ThemeService
};
//# sourceMappingURL=chunk-DOBALCFU.js.map
