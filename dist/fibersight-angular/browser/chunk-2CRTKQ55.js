import {
  DomSanitizer,
  RouterLink
} from "./chunk-MRIPQ6H3.js";
import {
  BadgeComponent
} from "./chunk-SC6QZYCO.js";
import {
  DeviceService,
  getRxClass
} from "./chunk-A2NADUXR.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-2WCLYF3Y.js";
import {
  CommonModule,
  Component,
  Pipe,
  ViewChild,
  __async,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefinePipe,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-ULV6M2CP.js";

// src/app/components/common/safe-html.pipe.ts
var _SafeHtmlPipe = class _SafeHtmlPipe {
  constructor(sanitizer) {
    this.sanitizer = sanitizer;
  }
  transform(value) {
    return this.sanitizer.bypassSecurityTrustHtml(value);
  }
};
_SafeHtmlPipe.\u0275fac = function SafeHtmlPipe_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SafeHtmlPipe)(\u0275\u0275directiveInject(DomSanitizer, 16));
};
_SafeHtmlPipe.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "safeHtml", type: _SafeHtmlPipe, pure: true });
var SafeHtmlPipe = _SafeHtmlPipe;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SafeHtmlPipe, [{
    type: Pipe,
    args: [{ name: "safeHtml", standalone: true }]
  }], () => [{ type: DomSanitizer }], null);
})();

// src/app/pages/overview/overview.component.ts
var _c0 = ["mapCanvas"];
var _c1 = () => ["ODC-01", "ODC-02"];
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.y;
var _forTrack2 = ($index, $item) => $item.id;
function OverviewComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "div", 4);
    \u0275\u0275elementStart(2, "span", 5);
    \u0275\u0275text(3, " Memuat data dari backend... ");
    \u0275\u0275elementEnd()();
  }
}
function OverviewComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div")(2, "div", 6);
    \u0275\u0275text(3, " Gagal konek ke backend ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 7);
    \u0275\u0275text(5, " Pastikan backend jalan di http://localhost:3000 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 8);
    \u0275\u0275listener("click", function OverviewComponent_Conditional_2_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.svc.fetchDevices());
    });
    \u0275\u0275text(7, "\u21BA Retry");
    \u0275\u0275elementEnd()();
  }
}
function OverviewComponent_Conditional_3_For_18_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", card_r4.unit, " ");
  }
}
function OverviewComponent_Conditional_3_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 69);
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(2, "svg", 70);
    \u0275\u0275pipe(3, "safeHtml");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "div", 71);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 72);
    \u0275\u0275text(7);
    \u0275\u0275conditionalCreate(8, OverviewComponent_Conditional_3_For_18_Conditional_8_Template, 2, 1, "span", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 74);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r4 = ctx.$implicit;
    \u0275\u0275styleProp("--accent", card_r4.accent);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", card_r4.accent);
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(3, 14, card_r4.icon), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r4.label);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", card_r4.accent);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", card_r4.value, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r4.unit ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", card_r4.up ? "var(--normal-text)" : "var(--critical-text)");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", card_r4.up ? "\u25B2" : "\u25BC", " ", card_r4.delta, " ");
  }
}
function OverviewComponent_Conditional_3_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "line", 75);
    \u0275\u0275elementStart(1, "text", 76);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("x1", 40)("y1", line_r5.y)("x2", ctx_r1.chartWidth)("y2", line_r5.y);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", 35)("y", line_r5.y + 4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", line_r5.label, " ");
  }
}
function OverviewComponent_Conditional_3_For_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "polyline", 28);
  }
  if (rf & 2) {
    const ds_r6 = ctx.$implicit;
    const \u0275$index_103_r7 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("points", ds_r6.points)("stroke", ctx_r1.palette[\u0275$index_103_r7 % ctx_r1.palette.length]);
  }
}
function OverviewComponent_Conditional_3_For_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "div", 77);
    \u0275\u0275elementStart(2, "span", 53);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ds_r8 = ctx.$implicit;
    const \u0275$index_108_r9 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r1.palette[\u0275$index_108_r9 % ctx_r1.palette.length]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ds_r8.id);
  }
}
function OverviewComponent_Conditional_3_For_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 78);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const olt_r10 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" \u25C9 ", olt_r10.id, " ");
  }
}
function OverviewComponent_Conditional_3_For_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const odc_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", odc_r11, " ");
  }
}
function OverviewComponent_Conditional_3_For_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275element(1, "div", 80);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("border-color", ctx_r1.getNodeBorderColor(d_r12.status));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r1.getStatusColor(d_r12.status));
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.getStatusColor(d_r12.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r12.id);
  }
}
function OverviewComponent_Conditional_3_For_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275element(1, "app-badge", 81);
    \u0275\u0275elementStart(2, "div", 82)(3, "div", 83);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 84);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 23);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 85);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const alarm_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("status", alarm_r13.type);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(alarm_r13.device);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alarm_r13.detail);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alarm_r13.location);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.svc.formatTime(alarm_r13.time));
  }
}
function OverviewComponent_Conditional_3_ForEmpty_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 86);
    \u0275\u0275text(2, "\u2713");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 87);
    \u0275\u0275text(4, "No active alarms");
    \u0275\u0275elementEnd()();
  }
}
function OverviewComponent_Conditional_3_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "div", 88);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 89);
    \u0275\u0275element(3, "circle", 90)(4, "circle", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "div", 92)(6, "span", 93);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 94);
    \u0275\u0275text(9, "RISK");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 82)(11, "div", 95);
    \u0275\u0275text(12, "\u26A0 High Risk");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 96);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 97);
    \u0275\u0275text(16, " Kemungkinan putus dalam 14 hari ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 98);
    \u0275\u0275text(18, "View Detail");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275attribute("stroke-dasharray", ctx_r1.riskDash());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.aiInsight().score, "% ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.aiInsight().device.id);
  }
}
function OverviewComponent_Conditional_3_For_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 99)(2, "span", 100);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 101);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 102);
    \u0275\u0275element(7, "div", 103);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r14 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(b_r14.label);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", b_r14.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(b_r14.count);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", b_r14.pct + "%")("background", b_r14.color);
  }
}
function OverviewComponent_Conditional_3_For_146_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 104);
    \u0275\u0275listener("click", function OverviewComponent_Conditional_3_For_146_Template_tr_click_0_listener() {
      const d_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.svc.selectDevice(d_r16.id));
    });
    \u0275\u0275elementStart(1, "td", 105);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 106);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 107);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 106);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 106);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275element(14, "app-badge", 81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 108);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 108);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td")(20, "div", 109)(21, "button", 15);
    \u0275\u0275text(22, "\u{1F441}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 15);
    \u0275\u0275text(24, "\u{1F4CA}");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const d_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.svc.selectedDeviceId() === d_r16.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r16.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r16.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r16.location);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.getRxClass(d_r16.rxPower));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r16.rxPower);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r16.txPower);
    \u0275\u0275advance();
    \u0275\u0275classProp("td-crit", d_r16.temperature >= 65)("td-warn", d_r16.temperature >= 55 && d_r16.temperature < 65);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r16.temperature, "\xB0 ");
    \u0275\u0275advance(2);
    \u0275\u0275property("status", d_r16.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r16.uptime);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.svc.formatTime(d_r16.lastSeen), " ");
  }
}
function OverviewComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div")(2, "div", 10);
    \u0275\u0275text(3, "Overview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 11);
    \u0275\u0275text(5, "Real-time Optical Network Dashboard");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 12)(7, "div", 13)(8, "button", 14);
    \u0275\u0275text(9, "1H");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 15);
    \u0275\u0275text(11, "6H");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 15);
    \u0275\u0275text(13, "24H");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 16);
    \u0275\u0275listener("click", function OverviewComponent_Conditional_3_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.svc.fetchDevices());
    });
    \u0275\u0275text(15, "\u21BA Refresh");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 17);
    \u0275\u0275repeaterCreate(17, OverviewComponent_Conditional_3_For_18_Template, 11, 16, "div", 18, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 19)(20, "div", 20)(21, "div", 21)(22, "div")(23, "div", 22);
    \u0275\u0275text(24, "Real-time Optical Power (dBm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 23);
    \u0275\u0275text(26, " Live Rx Power \xB7 FIFO 30 pts ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 24);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(28, "svg", 25);
    \u0275\u0275repeaterCreate(29, OverviewComponent_Conditional_3_For_30_Template, 3, 7, null, null, _forTrack1);
    \u0275\u0275element(31, "line", 26)(32, "line", 27);
    \u0275\u0275repeaterCreate(33, OverviewComponent_Conditional_3_For_34_Template, 1, 2, ":svg:polyline", 28, _forTrack2);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(35, "div", 29);
    \u0275\u0275repeaterCreate(36, OverviewComponent_Conditional_3_For_37_Template, 4, 3, "div", 30, _forTrack2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 31)(39, "div", 21)(40, "div", 22);
    \u0275\u0275text(41, "Fiber Topology");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 32)(43, "span")(44, "span", 33);
    \u0275\u0275text(45, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(46, " Normal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span")(48, "span", 34);
    \u0275\u0275text(49, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(50, " Warn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "span")(52, "span", 35);
    \u0275\u0275text(53, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(54, " Crit");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(55, "div", 36);
    \u0275\u0275repeaterCreate(56, OverviewComponent_Conditional_3_For_57_Template, 3, 1, "div", 37, _forTrack2);
    \u0275\u0275elementStart(58, "div", 38);
    \u0275\u0275repeaterCreate(59, OverviewComponent_Conditional_3_For_60_Template, 2, 1, "div", 39, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 40);
    \u0275\u0275repeaterCreate(62, OverviewComponent_Conditional_3_For_63_Template, 4, 7, "div", 41, _forTrack2);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(64, "div", 42)(65, "div", 21)(66, "div", 22);
    \u0275\u0275text(67, "Alarm Center");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "a", 43);
    \u0275\u0275text(69, "View All");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "div", 44);
    \u0275\u0275repeaterCreate(71, OverviewComponent_Conditional_3_For_72_Template, 11, 5, "div", 45, _forTrack2, false, OverviewComponent_Conditional_3_ForEmpty_73_Template, 5, 0, "div", 46);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(74, "div", 47)(75, "div", 48)(76, "div", 49)(77, "div", 50);
    \u0275\u0275text(78, "AI Prediction Insight");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(79, OverviewComponent_Conditional_3_Conditional_79_Template, 19, 3, "div", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "div", 49)(81, "div", 50);
    \u0275\u0275text(82, "Power Distribution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "div", 52);
    \u0275\u0275repeaterCreate(84, OverviewComponent_Conditional_3_For_85_Template, 8, 8, "div", null, _forTrack0);
    \u0275\u0275elementStart(86, "div", 53);
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(88, "div", 54)(89, "div", 21)(90, "div", 22);
    \u0275\u0275text(91, "Fiber Geographic Map");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "span", 55);
    \u0275\u0275text(93, "\u25CF Live");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "div", 56)(95, "canvas", 57, 0);
    \u0275\u0275listener("click", function OverviewComponent_Conditional_3_Template_canvas_click_95_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMapClick($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "div", 58)(98, "span", 59)(99, "span", 33);
    \u0275\u0275text(100, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(101, " Normal ");
    \u0275\u0275elementStart(102, "span", 34);
    \u0275\u0275text(103, " \u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(104, " Warning ");
    \u0275\u0275elementStart(105, "span", 35);
    \u0275\u0275text(106, " \u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(107, " Critical ");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(108, "div", 49)(109, "div", 21)(110, "div")(111, "div", 22);
    \u0275\u0275text(112, "Device Status Overview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "div", 23);
    \u0275\u0275text(114, " Klik baris \u2192 sync grafik & peta ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(115, "div", 60);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(116, "svg", 61);
    \u0275\u0275element(117, "circle", 62)(118, "path", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(119, "input", 64);
    \u0275\u0275twoWayListener("ngModelChange", function OverviewComponent_Conditional_3_Template_input_ngModelChange_119_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.searchQ, $event) || (ctx_r1.searchQ = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(120, "div", 65)(121, "table", 66)(122, "thead")(123, "tr")(124, "th");
    \u0275\u0275text(125, "Device ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(126, "th");
    \u0275\u0275text(127, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(128, "th");
    \u0275\u0275text(129, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(130, "th");
    \u0275\u0275text(131, "Rx Power (dBm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(132, "th");
    \u0275\u0275text(133, "Tx Power");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(134, "th");
    \u0275\u0275text(135, "Temp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(136, "th");
    \u0275\u0275text(137, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(138, "th");
    \u0275\u0275text(139, "Uptime");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(140, "th");
    \u0275\u0275text(141, "Last Seen");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(142, "th");
    \u0275\u0275text(143, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(144, "tbody");
    \u0275\u0275repeaterCreate(145, OverviewComponent_Conditional_3_For_146_Template, 25, 17, "tr", 67, _forTrack2);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r1.statCards());
    \u0275\u0275advance(11);
    \u0275\u0275attribute("width", ctx_r1.chartWidth);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.gridLines);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("x1", 40)("y1", ctx_r1.rxToY(-24))("x2", ctx_r1.chartWidth)("y2", ctx_r1.rxToY(-24));
    \u0275\u0275advance();
    \u0275\u0275attribute("x1", 40)("y1", ctx_r1.rxToY(-28))("x2", ctx_r1.chartWidth)("y2", ctx_r1.rxToY(-28));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.chartDatasets());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.chartDatasets());
    \u0275\u0275advance(20);
    \u0275\u0275repeater(ctx_r1.svc.olts());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(13, _c1));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.svc.odps().slice(0, 6));
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r1.svc.alarms().slice(0, 6));
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r1.aiInsight() ? 79 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.distBars());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Total ", ctx_r1.svc.analytics().total, " devices ");
    \u0275\u0275advance(32);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.searchQ);
    \u0275\u0275advance(26);
    \u0275\u0275repeater(ctx_r1.filteredDevices());
  }
}
var _OverviewComponent = class _OverviewComponent {
  constructor() {
    this.svc = inject(DeviceService);
    this.searchQ = "";
    this.palette = ["#c25050", "#6aaa56", "#c4a23e", "#4a9282", "#c47830"];
    this.chartWidth = 500;
    this.mapPoints = [];
    this.gridLines = [
      { y: 20, label: "-5" },
      { y: 55, label: "-15" },
      { y: 90, label: "-25" },
      { y: 130, label: "-35" }
    ];
    this.getRxClass = getRxClass;
    this.chartDatasets = computed(() => this.svc.odps().slice(0, 5).map((d) => {
      const hist = this.svc.getDeviceHistory(d.id);
      if (!hist.length)
        return { id: d.id, points: "" };
      const pts = hist.map((p, i) => {
        const x = 42 + i / (hist.length - 1 || 1) * (this.chartWidth - 52);
        const y = this.rxToY(p.value);
        return `${x},${y}`;
      }).join(" ");
      return { id: d.id, points: pts };
    }), ...ngDevMode ? [{ debugName: "chartDatasets" }] : []);
    this.statCards = computed(() => {
      const a = this.svc.analytics();
      return [
        { label: "Active OLT", value: a.activeOlt, unit: null, delta: "0 from yesterday", up: true, accent: "var(--accent-teal)", icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/>' },
        { label: "Active ODP", value: a.activeOdp, unit: null, delta: "+1 from yesterday", up: true, accent: "var(--accent-blue)", icon: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8m-4-4v4"/>' },
        { label: "Critical Alarm", value: a.critical, unit: null, delta: `${a.critical} active`, up: false, accent: "var(--accent-red)", icon: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>' },
        { label: "Warning Alarm", value: a.warning, unit: null, delta: `${a.warning} active`, up: false, accent: "var(--accent-gold)", icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>' },
        { label: "Avg Rx Power", value: a.avgRx, unit: "dBm", delta: `Health: ${a.healthScore}%`, up: a.healthScore >= 80, accent: "var(--accent-gold)", icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' }
      ];
    }, ...ngDevMode ? [{ debugName: "statCards" }] : []);
    this.aiInsight = computed(() => {
      const worst = [...this.svc.devices()].sort((a, b) => a.rxPower - b.rxPower)[0];
      if (!worst)
        return null;
      const score = Math.min(99, Math.round((Math.abs(worst.rxPower) - 15) / 20 * 100));
      return { device: worst, score };
    }, ...ngDevMode ? [{ debugName: "aiInsight" }] : []);
    this.riskDash = computed(() => {
      const insight = this.aiInsight();
      if (!insight)
        return "0 226.2";
      const circ = 2 * Math.PI * 36;
      return `${circ * insight.score / 100} ${circ}`;
    }, ...ngDevMode ? [{ debugName: "riskDash" }] : []);
    this.distBars = computed(() => {
      const a = this.svc.analytics();
      const t = a.total || 1;
      return [
        { label: "Normal", count: a.normal, pct: Math.round(a.normal / t * 100), color: "#6aaa56" },
        { label: "Warning", count: a.warning, pct: Math.round(a.warning / t * 100), color: "#c4a23e" },
        { label: "Critical", count: a.critical, pct: Math.round(a.critical / t * 100), color: "#c25050" }
      ];
    }, ...ngDevMode ? [{ debugName: "distBars" }] : []);
    this.filteredDevices = computed(() => {
      const q = this.searchQ.toLowerCase();
      return this.svc.devices().filter((d) => !q || d.id.toLowerCase().includes(q) || d.location.toLowerCase().includes(q));
    }, ...ngDevMode ? [{ debugName: "filteredDevices" }] : []);
  }
  getStatusColor(status) {
    if (status === "Critical")
      return "var(--critical-text)";
    if (status === "Warning")
      return "var(--warning-text)";
    return "var(--normal-text)";
  }
  getNodeBorderColor(status) {
    if (status === "Critical")
      return "rgba(194,80,80,0.45)";
    if (status === "Warning")
      return "rgba(196,162,62,0.4)";
    return "rgba(106,170,86,0.3)";
  }
  // Map rx value to SVG Y coordinate (range -5 to -38 → y 10 to 150)
  rxToY(rx) {
    const min = -38, max = -5, h = 150;
    return h - (rx - min) / (max - min) * (h - 10) + 5;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.svc.fetchDevices();
      yield this.svc.fetchAlarms();
      this.svc.startLiveSimulation();
      this.alarmTimer = setInterval(() => this.svc.fetchAlarms(), 8e3);
      setTimeout(() => this.drawMap(), 100);
      this.mapTimer = setInterval(() => this.drawMap(), 5e3);
    });
  }
  ngAfterViewInit() {
    setTimeout(() => this.drawMap(), 50);
  }
  onMapClick(event) {
    const canvas = this.mapCanvasRef?.nativeElement;
    if (!canvas)
      return;
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    if (!this.mapPoints.length) {
      this.drawMap();
      return;
    }
    const nearest = this.mapPoints.map((point) => ({
      point,
      dist: Math.hypot(point.x - clickX, point.y - clickY)
    })).sort((a, b) => a.dist - b.dist)[0];
    if (nearest && nearest.dist <= nearest.point.r + 20) {
      this.svc.selectDevice(nearest.point.id);
      this.drawMap();
    }
  }
  /** Draw a schematic geographic dot-map on the #mapCanvas canvas. */
  drawMap() {
    const canvas = this.mapCanvasRef?.nativeElement;
    if (!canvas)
      return;
    const devices = this.svc.devices();
    if (!devices.length)
      return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx)
      return;
    ctx.scale(dpr, dpr);
    const W = rect.width;
    const H = rect.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(200,195,170,0.05)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < W; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (let gy = 0; gy < H; gy += 40) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }
    const lats = devices.map((d) => d.lat);
    const lngs = devices.map((d) => d.lng);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
    const latRange = maxLat - minLat || 0.01;
    const lngRange = maxLng - minLng || 0.01;
    const pad = 32;
    const toX = (lng) => pad + (lng - minLng) / lngRange * (W - pad * 2);
    const toY = (lat) => H - pad - (lat - minLat) / latRange * (H - pad * 2);
    const odps = devices.filter((d) => d.type === "ODP");
    const olts = devices.filter((d) => d.type === "OLT");
    olts.forEach((olt) => {
      odps.forEach((odp) => {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(196,162,62,0.06)";
        ctx.lineWidth = 0.8;
        ctx.moveTo(toX(olt.lng), toY(olt.lat));
        ctx.lineTo(toX(odp.lng), toY(odp.lat));
        ctx.stroke();
      });
    });
    this.mapPoints = [];
    devices.forEach((d) => {
      const x = toX(d.lng);
      const y = toY(d.lat);
      const color = d.status === "Critical" ? "#c25050" : d.status === "Warning" ? "#c4a23e" : "#6aaa56";
      const radius = d.type === "OLT" ? 7 : 4;
      this.mapPoints.push({ id: d.id, type: d.type, x, y, r: radius });
      if (d.type === "OLT") {
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "rgba(255,255,255,0.15)";
        ctx.beginPath();
        ctx.arc(x, y, radius + 3, 0, Math.PI * 2);
        ctx.stroke();
      }
      const grd = ctx.createRadialGradient(x, y, 0, x, y, radius * 3);
      grd.addColorStop(0, color + "55");
      grd.addColorStop(1, color + "00");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(x, y, radius * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      if (d.type === "OLT") {
        ctx.fillStyle = "#e8e4d8";
        ctx.font = "bold 9px Space Mono, monospace";
        ctx.fillText(d.id, x + 9, y + 4);
      }
    });
    const selected = this.svc.selectedDevice();
    if (selected) {
      const selectedPoint = this.mapPoints.find((p) => p.id === selected.id);
      const primaryOlt = devices.find((d) => d.type === "OLT");
      if (selectedPoint) {
        ctx.save();
        ctx.strokeStyle = "rgba(255,255,255,0.8)";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        if (primaryOlt && selectedPoint.type === "ODP") {
          const fromX = toX(primaryOlt.lng);
          const fromY = toY(primaryOlt.lat);
          ctx.moveTo(fromX, fromY);
          ctx.lineTo(selectedPoint.x, selectedPoint.y);
          ctx.stroke();
          const angle = Math.atan2(selectedPoint.y - fromY, selectedPoint.x - fromX);
          const arrowLen = 12;
          ctx.fillStyle = "#ffd479";
          ctx.beginPath();
          ctx.moveTo(selectedPoint.x, selectedPoint.y);
          ctx.lineTo(selectedPoint.x - arrowLen * Math.cos(angle - Math.PI / 6), selectedPoint.y - arrowLen * Math.sin(angle - Math.PI / 6));
          ctx.lineTo(selectedPoint.x - arrowLen * Math.cos(angle + Math.PI / 6), selectedPoint.y - arrowLen * Math.sin(angle + Math.PI / 6));
          ctx.closePath();
          ctx.fill();
        }
        ctx.setLineDash([]);
        ctx.strokeStyle = "rgba(255,255,255,0.95)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(selectedPoint.x, selectedPoint.y, selectedPoint.r + 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.font = "bold 10px Space Mono, monospace";
        ctx.fillText(selectedPoint.id, selectedPoint.x + 10, selectedPoint.y - 10);
        ctx.restore();
      }
    }
    ctx.fillStyle = "rgba(200,195,170,0.3)";
    ctx.font = "8px Space Mono, monospace";
    ctx.fillText(`${devices.length} devices \xB7 live`, 8, H - 24);
  }
  ngOnDestroy() {
    this.svc.stopLiveSimulation();
    clearInterval(this.alarmTimer);
    clearInterval(this.mapTimer);
  }
};
_OverviewComponent.\u0275fac = function OverviewComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _OverviewComponent)();
};
_OverviewComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OverviewComponent, selectors: [["app-overview"]], viewQuery: function OverviewComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.mapCanvasRef = _t.first);
  }
}, decls: 4, vars: 1, consts: [["mapCanvas", ""], [1, "space-y-4"], [1, "flex", "items-center", "justify-center", "py-20", "gap-3"], [1, "card", "flex", "items-center", "gap-3", "py-5", 2, "border-color", "rgba(194,80,80,0.3)", "background", "rgba(194,80,80,0.05)"], [1, "w-5", "h-5", "rounded-full", "border-2", "animate-spin", 2, "border-color", "var(--accent-gold)", "border-top-color", "transparent"], [1, "text-sm", "font-mono", 2, "color", "var(--text-muted)"], [1, "text-sm", "font-semibold", 2, "color", "var(--critical-text)"], [1, "text-xs", "mt-1", 2, "color", "var(--text-muted)"], [1, "btn", "btn-xs", "ml-auto", 3, "click"], [1, "page-hdr"], [1, "page-title"], [1, "page-subtitle"], [1, "flex", "items-center", "gap-2"], [1, "btn-group"], [1, "btn", "btn-xs", "active"], [1, "btn", "btn-xs"], [1, "btn", "btn-xs", 3, "click"], [1, "grid", "grid-cols-2", "sm:grid-cols-3", "lg:grid-cols-5", "gap-3"], [1, "stat-card", 3, "--accent"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "xl:grid-cols-3", "gap-4"], [1, "md:col-span-2", "xl:col-span-1", "card", 2, "min-height", "260px"], [1, "card-header"], [1, "card-title"], [1, "text-[10px]", "mt-0.5", 2, "color", "var(--text-muted)"], [1, "overflow-x-auto"], ["height", "160", 2, "display", "block"], ["stroke", "rgba(196,162,62,0.5)", "stroke-width", "1", "stroke-dasharray", "4"], ["stroke", "rgba(194,80,80,0.5)", "stroke-width", "1", "stroke-dasharray", "4"], ["stroke-width", "1.8", "fill", "none", "stroke-linejoin", "round"], [1, "flex", "flex-wrap", "gap-3", "mt-2"], [1, "flex", "items-center", "gap-1.5"], [1, "card", 2, "min-height", "220px"], [1, "flex", "items-center", "gap-2", "text-[9px]", "font-mono", 2, "color", "var(--text-muted)"], [2, "color", "var(--normal-text)"], [2, "color", "var(--warning-text)"], [2, "color", "var(--critical-text)"], [2, "font-family", "'Space Mono',monospace"], [1, "flex", "justify-center", "mb-2"], [1, "flex", "justify-center", "gap-6", "mb-2"], [1, "inline-flex", "items-center", "gap-1", "px-2.5", "py-1", "rounded-md", "text-[9px]", 2, "background", "var(--bg-surface)", "border", "1px solid var(--border)", "color", "var(--text-secondary)"], [1, "flex", "flex-wrap", "justify-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-1", "rounded-md", "text-[9px]", 2, "border-width", "1px", "border-style", "solid", "background", "var(--bg-surface)", 3, "border-color"], [1, "card", 2, "min-height", "220px", "display", "flex", "flex-direction", "column"], ["routerLink", "/alerts", 1, "view-all-link"], [2, "flex", "1", "overflow-y", "auto"], [1, "alarm-item"], [1, "flex", "flex-col", "items-center", "py-10", "gap-2"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-4"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "gap-3"], [1, "card"], [1, "card-title", "mb-3"], [1, "flex", "items-center", "gap-4"], [1, "space-y-3"], [1, "text-[9px]", "font-mono", 2, "color", "var(--text-muted)"], [1, "card", 2, "min-height", "200px", "display", "flex", "flex-direction", "column"], [1, "text-[9px]", "font-mono", "text-ok"], [2, "flex", "1", "border-radius", "8px", "overflow", "hidden", "min-height", "160px", "background", "#000", "position", "relative"], [2, "position", "absolute", "inset", "0", "width", "100%", "height", "100%", "cursor", "pointer", "background", "#000", 3, "click"], [1, "flex", "gap-3", "absolute", "bottom-2", "left-2"], [1, "text-[9px]", "font-mono", 2, "color", "rgba(200,195,170,0.5)"], [2, "position", "relative", "width", "180px"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 2, "position", "absolute", "left", "10px", "top", "50%", "transform", "translateY(-50%)", "width", "12px", "height", "12px", "color", "var(--text-muted)", "pointer-events", "none"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], ["type", "text", "placeholder", "Search device...", 1, "form-input", "pl-8", "py-1.5", "text-[11px]", 2, "width", "180px", 3, "ngModelChange", "ngModel"], [1, "overflow-x-auto", "-mx-4", "px-4"], [1, "data-table", 2, "min-width", "720px"], [1, "cursor-pointer", 3, "selected"], [1, "stat-card"], [1, "absolute", "top-3", "right-3", "w-8", "h-8", "rounded-lg", "flex", "items-center", "justify-center", 2, "background", "rgba(128,120,100,0.08)"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", 1, "w-4", "h-4", 3, "innerHTML"], [1, "stat-lbl"], [1, "stat-val", "mt-1"], [1, "text-base", "font-normal", "ml-1", 2, "color", "var(--text-muted)"], [1, "stat-delta"], ["stroke", "rgba(200,195,170,0.07)", "stroke-width", "1", "stroke-dasharray", "3"], ["fill", "var(--text-muted)", "font-size", "8", "font-family", "Space Mono", "text-anchor", "end"], [1, "w-3", "h-0.5", "rounded"], [1, "inline-flex", "items-center", "gap-1.5", "px-3", "py-1.5", "rounded-lg", "text-[10px]", 2, "background", "var(--bg-surface)", "border", "1px solid rgba(196,162,62,0.4)", "color", "#c4a23e"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-1", "rounded-md", "text-[9px]", 2, "border-width", "1px", "border-style", "solid", "background", "var(--bg-surface)"], [1, "w-1.5", "h-1.5", "rounded-full"], [3, "status"], [2, "flex", "1", "min-width", "0"], [1, "text-xs", "font-bold", "font-mono", "truncate", 2, "color", "var(--text-primary)"], [1, "text-[11px]", "truncate", "mt-0.5", 2, "color", "var(--text-secondary)"], [1, "text-[10px]", "font-mono", "flex-shrink-0", "ml-2", 2, "color", "var(--text-muted)"], [1, "text-2xl"], [1, "text-[11px]", "font-mono", 2, "color", "var(--text-muted)"], [2, "position", "relative", "width", "90px", "height", "90px", "flex-shrink", "0"], ["viewBox", "0 0 88 88", "width", "90", "height", "90"], ["cx", "44", "cy", "44", "r", "36", "fill", "none", "stroke", "var(--border)", "stroke-width", "7"], ["cx", "44", "cy", "44", "r", "36", "fill", "none", "stroke", "#c25050", "stroke-width", "7", "stroke-linecap", "round", "transform", "rotate(-90 44 44)", 2, "transition", "stroke-dasharray 0.6s ease"], [2, "position", "absolute", "inset", "0", "display", "flex", "flex-direction", "column", "align-items", "center", "justify-content", "center"], [1, "font-bold", "text-xl", 2, "color", "var(--text-primary)", "font-family", "'Plus Jakarta Sans'"], [1, "text-[8px]", "font-mono", 2, "color", "var(--text-muted)"], [1, "text-[10px]", "font-mono", "font-bold", "mb-1.5", 2, "color", "var(--critical-text)"], [1, "text-sm", "font-bold", "font-mono", 2, "color", "var(--text-primary)"], [1, "text-[11px]", "mt-1", 2, "color", "var(--text-secondary)"], [1, "btn", "btn-xs", "mt-2"], [1, "flex", "justify-between", "mb-1"], [1, "text-[10px]", "font-mono", 2, "color", "var(--text-muted)"], [1, "text-[10px]", "font-mono", "font-bold"], [1, "bar-track"], [1, "bar-fill"], [1, "cursor-pointer", 3, "click"], [1, "td-mono", "font-bold"], [1, "td-mono"], [1, "text-xs"], [1, "td-mono", 2, "color", "var(--text-muted)"], [1, "flex", "gap-1.5"]], template: function OverviewComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275conditionalCreate(1, OverviewComponent_Conditional_1_Template, 4, 0, "div", 2)(2, OverviewComponent_Conditional_2_Template, 8, 0, "div", 3)(3, OverviewComponent_Conditional_3_Template, 147, 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.svc.loading() ? 1 : ctx.svc.error() ? 2 : 3);
  }
}, dependencies: [CommonModule, RouterLink, BadgeComponent, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, SafeHtmlPipe], encapsulation: 2 });
var OverviewComponent = _OverviewComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OverviewComponent, [{
    type: Component,
    args: [{
      selector: "app-overview",
      standalone: true,
      imports: [CommonModule, RouterLink, BadgeComponent, FormsModule, SafeHtmlPipe],
      template: `
    <div class="space-y-4">

      <!-- Loading -->
      @if (svc.loading()) {
        <div class="flex items-center justify-center py-20 gap-3">
          <div class="w-5 h-5 rounded-full border-2 animate-spin"
               style="border-color:var(--accent-gold);border-top-color:transparent"></div>
          <span class="text-sm font-mono" style="color:var(--text-muted)">
            Memuat data dari backend...
          </span>
        </div>
      }

      <!-- Error -->
      @else if (svc.error()) {
        <div class="card flex items-center gap-3 py-5"
             style="border-color:rgba(194,80,80,0.3);background:rgba(194,80,80,0.05)">
          <div>
            <div class="text-sm font-semibold" style="color:var(--critical-text)">
              Gagal konek ke backend
            </div>
            <div class="text-xs mt-1" style="color:var(--text-muted)">
              Pastikan backend jalan di http://localhost:3000
            </div>
          </div>
          <button class="btn btn-xs ml-auto" (click)="svc.fetchDevices()">\u21BA Retry</button>
        </div>
      }

      <!-- Dashboard -->
      @else {
        <!-- Page Header -->
        <div class="page-hdr">
          <div>
            <div class="page-title">Overview</div>
            <div class="page-subtitle">Real-time Optical Network Dashboard</div>
          </div>
          <div class="flex items-center gap-2">
            <div class="btn-group">
              <button class="btn btn-xs active">1H</button>
              <button class="btn btn-xs">6H</button>
              <button class="btn btn-xs">24H</button>
            </div>
            <button class="btn btn-xs" (click)="svc.fetchDevices()">\u21BA Refresh</button>
          </div>
        </div>

        <!-- Stat Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          @for (card of statCards(); track card.label) {
            <div class="stat-card" [style.--accent]="card.accent">
              <div class="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center"
                   style="background:rgba(128,120,100,0.08)">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="1.8"
                     [style.color]="card.accent" [innerHTML]="card.icon | safeHtml"></svg>
              </div>
              <div class="stat-lbl">{{ card.label }}</div>
              <div class="stat-val mt-1" [style.color]="card.accent">
                {{ card.value }}
                @if (card.unit) {
                  <span class="text-base font-normal ml-1" style="color:var(--text-muted)">
                    {{ card.unit }}
                  </span>
                }
              </div>
              <div class="stat-delta"
                   [style.color]="card.up ? 'var(--normal-text)' : 'var(--critical-text)'">
                {{ card.up ? '\u25B2' : '\u25BC' }} {{ card.delta }}
              </div>
            </div>
          }
        </div>

        <!-- Row 2: Chart | Topology | Alarm -->
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

          <!-- Rx Power Chart -->
          <div class="md:col-span-2 xl:col-span-1 card" style="min-height:260px">
            <div class="card-header">
              <div>
                <div class="card-title">Real-time Optical Power (dBm)</div>
                <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
                  Live Rx Power \xB7 FIFO 30 pts
                </div>
              </div>
            </div>
            <div class="overflow-x-auto">
              <svg [attr.width]="chartWidth" height="160" style="display:block">
                <!-- Grid lines -->
                @for (line of gridLines; track line.y) {
                  <line [attr.x1]="40" [attr.y1]="line.y" [attr.x2]="chartWidth" [attr.y2]="line.y"
                        stroke="rgba(200,195,170,0.07)" stroke-width="1" stroke-dasharray="3"/>
                  <text [attr.x]="35" [attr.y]="line.y + 4" fill="var(--text-muted)"
                        font-size="8" font-family="Space Mono" text-anchor="end">
                    {{ line.label }}
                  </text>
                }
                <!-- Threshold lines -->
                <line [attr.x1]="40" [attr.y1]="rxToY(-24)" [attr.x2]="chartWidth" [attr.y2]="rxToY(-24)"
                      stroke="rgba(196,162,62,0.5)" stroke-width="1" stroke-dasharray="4"/>
                <line [attr.x1]="40" [attr.y1]="rxToY(-28)" [attr.x2]="chartWidth" [attr.y2]="rxToY(-28)"
                      stroke="rgba(194,80,80,0.5)" stroke-width="1" stroke-dasharray="4"/>
                <!-- Lines per device -->
                @for (ds of chartDatasets(); track ds.id; let i = $index) {
                  <polyline [attr.points]="ds.points"
                            [attr.stroke]="palette[i % palette.length]"
                            stroke-width="1.8" fill="none" stroke-linejoin="round"/>
                }
              </svg>
            </div>
            <!-- Legend -->
            <div class="flex flex-wrap gap-3 mt-2">
              @for (ds of chartDatasets(); track ds.id; let i = $index) {
                <div class="flex items-center gap-1.5">
                  <div class="w-3 h-0.5 rounded" [style.background]="palette[i % palette.length]"></div>
                  <span class="text-[9px] font-mono" style="color:var(--text-muted)">{{ ds.id }}</span>
                </div>
              }
            </div>
          </div>

          <!-- Topology Tree -->
          <div class="card" style="min-height:220px">
            <div class="card-header">
              <div class="card-title">Fiber Topology</div>
              <div class="flex items-center gap-2 text-[9px] font-mono" style="color:var(--text-muted)">
                <span><span style="color:var(--normal-text)">\u25CF</span> Normal</span>
                <span><span style="color:var(--warning-text)">\u25CF</span> Warn</span>
                <span><span style="color:var(--critical-text)">\u25CF</span> Crit</span>
              </div>
            </div>
            <div style="font-family:'Space Mono',monospace">
              <!-- OLT -->
              @for (olt of svc.olts(); track olt.id) {
                <div class="flex justify-center mb-2">
                  <div class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px]"
                       style="background:var(--bg-surface);border:1px solid rgba(196,162,62,0.4);color:#c4a23e">
                    \u25C9 {{ olt.id }}
                  </div>
                </div>
              }
              <div class="flex justify-center gap-6 mb-2">
                @for (odc of ['ODC-01','ODC-02']; track odc) {
                  <div class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[9px]"
                       style="background:var(--bg-surface);border:1px solid var(--border);color:var(--text-secondary)">
                    {{ odc }}
                  </div>
                }
              </div>
              <div class="flex flex-wrap justify-center gap-1.5">
                @for (d of svc.odps().slice(0,6); track d.id) {
                  <div class="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[9px]"
                       [style.border-color]="getNodeBorderColor(d.status)"
                       style="border-width:1px;border-style:solid;background:var(--bg-surface)">
                    <div class="w-1.5 h-1.5 rounded-full"
                         [style.background]="getStatusColor(d.status)"></div>
                    <span [style.color]="getStatusColor(d.status)">{{ d.id }}</span>
                  </div>
                }
              </div>
            </div>
          </div>

          <!-- Alarm Center -->
          <div class="card" style="min-height:220px;display:flex;flex-direction:column">
            <div class="card-header">
              <div class="card-title">Alarm Center</div>
              <a routerLink="/alerts" class="view-all-link">View All</a>
            </div>
            <div style="flex:1;overflow-y:auto">
              @for (alarm of svc.alarms().slice(0,6); track alarm.id) {
                <div class="alarm-item">
                  <app-badge [status]="alarm.type"/>
                  <div style="flex:1;min-width:0">
                    <div class="text-xs font-bold font-mono truncate"
                         style="color:var(--text-primary)">{{ alarm.device }}</div>
                    <div class="text-[11px] truncate mt-0.5"
                         style="color:var(--text-secondary)">{{ alarm.detail }}</div>
                    <div class="text-[10px] mt-0.5"
                         style="color:var(--text-muted)">{{ alarm.location }}</div>
                  </div>
                  <div class="text-[10px] font-mono flex-shrink-0 ml-2"
                       style="color:var(--text-muted)">{{ svc.formatTime(alarm.time) }}</div>
                </div>
              }
              @empty {
                <div class="flex flex-col items-center py-10 gap-2">
                  <div class="text-2xl">\u2713</div>
                  <div class="text-[11px] font-mono" style="color:var(--text-muted)">No active alarms</div>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Row 3: AI Insight + Distribution | Map -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

          <!-- Insights -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <!-- AI Ring -->
            <div class="card">
              <div class="card-title mb-3">AI Prediction Insight</div>
              @if (aiInsight()) {
                <div class="flex items-center gap-4">
                  <div style="position:relative;width:90px;height:90px;flex-shrink:0">
                    <svg viewBox="0 0 88 88" width="90" height="90">
                      <circle cx="44" cy="44" r="36" fill="none"
                              stroke="var(--border)" stroke-width="7"/>
                      <circle cx="44" cy="44" r="36" fill="none"
                              stroke="#c25050" stroke-width="7"
                              [attr.stroke-dasharray]="riskDash()"
                              stroke-linecap="round" transform="rotate(-90 44 44)"
                              style="transition:stroke-dasharray 0.6s ease"/>
                    </svg>
                    <div style="position:absolute;inset:0;display:flex;flex-direction:column;
                                align-items:center;justify-content:center">
                      <span class="font-bold text-xl" style="color:var(--text-primary);font-family:'Plus Jakarta Sans'">
                        {{ aiInsight()!.score }}%
                      </span>
                      <span class="text-[8px] font-mono" style="color:var(--text-muted)">RISK</span>
                    </div>
                  </div>
                  <div style="flex:1;min-width:0">
                    <div class="text-[10px] font-mono font-bold mb-1.5"
                         style="color:var(--critical-text)">\u26A0 High Risk</div>
                    <div class="text-sm font-bold font-mono"
                         style="color:var(--text-primary)">{{ aiInsight()!.device.id }}</div>
                    <div class="text-[11px] mt-1" style="color:var(--text-secondary)">
                      Kemungkinan putus dalam 14 hari
                    </div>
                    <button class="btn btn-xs mt-2">View Detail</button>
                  </div>
                </div>
              }
            </div>

            <!-- Distribution bars -->
            <div class="card">
              <div class="card-title mb-3">Power Distribution</div>
              <div class="space-y-3">
                @for (b of distBars(); track b.label) {
                  <div>
                    <div class="flex justify-between mb-1">
                      <span class="text-[10px] font-mono" style="color:var(--text-muted)">{{ b.label }}</span>
                      <span class="text-[10px] font-mono font-bold" [style.color]="b.color">{{ b.count }}</span>
                    </div>
                    <div class="bar-track">
                      <div class="bar-fill" [style.width]="b.pct + '%'" [style.background]="b.color"></div>
                    </div>
                  </div>
                }
                <div class="text-[9px] font-mono" style="color:var(--text-muted)">
                  Total {{ svc.analytics().total }} devices
                </div>
              </div>
            </div>
          </div>

          <!-- Fiber Map placeholder -->
          <div class="card" style="min-height:200px;display:flex;flex-direction:column">
            <div class="card-header">
              <div class="card-title">Fiber Geographic Map</div>
              <span class="text-[9px] font-mono text-ok">\u25CF Live</span>
            </div>
            <div style="flex:1;border-radius:8px;overflow:hidden;min-height:160px;
                        background:#000;position:relative">
              <!-- Canvas map -->
              <canvas #mapCanvas style="position:absolute;inset:0;width:100%;height:100%;cursor:pointer;background:#000" (click)="onMapClick($event)"></canvas>
              <div class="flex gap-3 absolute bottom-2 left-2">
                <span class="text-[9px] font-mono" style="color:rgba(200,195,170,0.5)">
                  <span style="color:var(--normal-text)">\u25CF</span> Normal
                  <span style="color:var(--warning-text)"> \u25CF</span> Warning
                  <span style="color:var(--critical-text)"> \u25CF</span> Critical
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Device Table -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Device Status Overview</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
                Klik baris \u2192 sync grafik & peta
              </div>
            </div>
            <div style="position:relative;width:180px">
              <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);
                         width:12px;height:12px;color:var(--text-muted);pointer-events:none"
                   viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input [(ngModel)]="searchQ" type="text" placeholder="Search device..."
                     class="form-input pl-8 py-1.5 text-[11px]"
                     style="width:180px"/>
            </div>
          </div>
          <div class="overflow-x-auto -mx-4 px-4">
            <table class="data-table" style="min-width:720px">
              <thead>
                <tr>
                  <th>Device ID</th><th>Type</th><th>Location</th>
                  <th>Rx Power (dBm)</th><th>Tx Power</th><th>Temp</th>
                  <th>Status</th><th>Uptime</th><th>Last Seen</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                @for (d of filteredDevices(); track d.id) {
                  <tr class="cursor-pointer"
                      [class.selected]="svc.selectedDeviceId() === d.id"
                      (click)="svc.selectDevice(d.id)">
                    <td class="td-mono font-bold">{{ d.id }}</td>
                    <td class="td-mono">{{ d.type }}</td>
                    <td class="text-xs">{{ d.location }}</td>
                    <td [class]="getRxClass(d.rxPower)">{{ d.rxPower }}</td>
                    <td class="td-mono">{{ d.txPower }}</td>
                    <td class="td-mono"
                        [class.td-crit]="d.temperature >= 65"
                        [class.td-warn]="d.temperature >= 55 && d.temperature < 65">
                      {{ d.temperature }}\xB0
                    </td>
                    <td><app-badge [status]="d.status"/></td>
                    <td class="td-mono" style="color:var(--text-muted)">{{ d.uptime }}</td>
                    <td class="td-mono" style="color:var(--text-muted)">
                      {{ svc.formatTime(d.lastSeen) }}
                    </td>
                    <td>
                      <div class="flex gap-1.5">
                        <button class="btn btn-xs">\u{1F441}</button>
                        <button class="btn btn-xs">\u{1F4CA}</button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>
  `
    }]
  }], null, { mapCanvasRef: [{
    type: ViewChild,
    args: ["mapCanvas"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OverviewComponent, { className: "OverviewComponent", filePath: "src/app/pages/overview/overview.component.ts", lineNumber: 361 });
})();
export {
  OverviewComponent
};
//# sourceMappingURL=chunk-2CRTKQ55.js.map
