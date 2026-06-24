import {
  getBadgeClass
} from "./chunk-A2NADUXR.js";
import {
  CommonModule,
  Component,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-ULV6M2CP.js";

// src/app/components/common/badge.component.ts
var _BadgeComponent = class _BadgeComponent {
  constructor() {
    this.status = "Normal";
  }
  get badgeClass() {
    return getBadgeClass(this.status);
  }
};
_BadgeComponent.\u0275fac = function BadgeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BadgeComponent)();
};
_BadgeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BadgeComponent, selectors: [["app-badge"]], inputs: { status: "status" }, decls: 2, vars: 3, consts: [[1, "badge"]], template: function BadgeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 0);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275classMap(ctx.badgeClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx.status);
  }
}, dependencies: [CommonModule], encapsulation: 2 });
var BadgeComponent = _BadgeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BadgeComponent, [{
    type: Component,
    args: [{
      selector: "app-badge",
      standalone: true,
      imports: [CommonModule],
      template: `<span class="badge" [class]="badgeClass">{{ status }}</span>`
    }]
  }], null, { status: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BadgeComponent, { className: "BadgeComponent", filePath: "src/app/components/common/badge.component.ts", lineNumber: 11 });
})();

export {
  BadgeComponent
};
//# sourceMappingURL=chunk-SC6QZYCO.js.map
