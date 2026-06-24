import {
  BadgeComponent
} from "./chunk-SC6QZYCO.js";
import {
  DeviceService
} from "./chunk-A2NADUXR.js";
import {
  CommonModule,
  Component,
  __async,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ULV6M2CP.js";

// src/app/pages/alerts/alerts.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AlertsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 25);
    \u0275\u0275domListener("click", function AlertsComponent_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.acknowledgeAll());
    });
    \u0275\u0275text(1, " \u2713 Acknowledge All ");
    \u0275\u0275domElementEnd();
  }
}
function AlertsComponent_For_47_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 33);
    \u0275\u0275text(1, "\u2713 Acknowledged");
    \u0275\u0275domElementEnd();
  }
}
function AlertsComponent_For_47_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 35);
    \u0275\u0275domListener("click", function AlertsComponent_For_47_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const alarm_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.acknowledge(alarm_r4.id));
    });
    \u0275\u0275text(1, "Acknowledge");
    \u0275\u0275domElementEnd();
  }
}
function AlertsComponent_For_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 26)(1, "div", 27);
    \u0275\u0275text(2, "\u{1F534}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 28)(4, "div", 29);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "div", 30);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "div", 19);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "div", 31)(11, "span", 32);
    \u0275\u0275text(12);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(13, AlertsComponent_For_47_Conditional_13_Template, 2, 0, "span", 33)(14, AlertsComponent_For_47_Conditional_14_Template, 2, 0, "button", 34);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const alarm_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("opacity-50", ctx_r1.dismissed.has(alarm_r4.id));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(alarm_r4.device);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alarm_r4.detail);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alarm_r4.location);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.svc.formatTime(alarm_r4.time), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.acknowledged.has(alarm_r4.id) ? 13 : 14);
  }
}
function AlertsComponent_ForEmpty_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 22)(1, "div", 36);
    \u0275\u0275text(2, "\u2713");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 33);
    \u0275\u0275text(4, "No critical alarms");
    \u0275\u0275domElementEnd()();
  }
}
function AlertsComponent_For_58_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 33);
    \u0275\u0275text(1, "\u2713 Acknowledged");
    \u0275\u0275domElementEnd();
  }
}
function AlertsComponent_For_58_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 38);
    \u0275\u0275domListener("click", function AlertsComponent_For_58_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const alarm_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.acknowledge(alarm_r6.id));
    });
    \u0275\u0275text(1, "Acknowledge");
    \u0275\u0275domElementEnd();
  }
}
function AlertsComponent_For_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 24)(1, "div", 27);
    \u0275\u0275text(2, "\u{1F7E1}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 28)(4, "div", 29);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "div", 30);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "div", 19);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "div", 31)(11, "span", 32);
    \u0275\u0275text(12);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(13, AlertsComponent_For_58_Conditional_13_Template, 2, 0, "span", 33)(14, AlertsComponent_For_58_Conditional_14_Template, 2, 0, "button", 37);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const alarm_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(alarm_r6.device);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alarm_r6.detail);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alarm_r6.location);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.svc.formatTime(alarm_r6.time), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.acknowledged.has(alarm_r6.id) ? 13 : 14);
  }
}
function AlertsComponent_ForEmpty_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 22)(1, "div", 36);
    \u0275\u0275text(2, "\u2713");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 33);
    \u0275\u0275text(4, "No warnings");
    \u0275\u0275domElementEnd()();
  }
}
var _AlertsComponent = class _AlertsComponent {
  constructor() {
    this.svc = inject(DeviceService);
    this.acknowledged = /* @__PURE__ */ new Set();
    this.dismissed = /* @__PURE__ */ new Set();
    this.criticalAlarms = computed(() => this.svc.alarms().filter((a) => a.type === "Critical"), ...ngDevMode ? [{ debugName: "criticalAlarms" }] : []);
    this.warningAlarms = computed(() => this.svc.alarms().filter((a) => a.type === "Warning"), ...ngDevMode ? [{ debugName: "warningAlarms" }] : []);
    this.unackCount = computed(() => this.svc.alarms().filter((a) => !this.acknowledged.has(a.id)).length, ...ngDevMode ? [{ debugName: "unackCount" }] : []);
  }
  acknowledge(id) {
    this.dismissed.add(id);
    setTimeout(() => {
      this.acknowledged.add(id);
      this.dismissed.delete(id);
    }, 350);
  }
  acknowledgeAll() {
    this.svc.alarms().forEach((a) => this.acknowledged.add(a.id));
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.svc.fetchAlarms();
    });
  }
};
_AlertsComponent.\u0275fac = function AlertsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AlertsComponent)();
};
_AlertsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AlertsComponent, selectors: [["app-alerts"]], decls: 60, vars: 8, consts: [[1, "space-y-4"], [1, "page-hdr"], [1, "page-title"], [1, "page-subtitle"], [1, "btn", "btn-primary", "btn-xs"], [1, "grid", "grid-cols-2", "sm:grid-cols-4", "gap-3"], [1, "stat-card", 2, "--accent", "var(--critical-text)"], [1, "stat-lbl"], [1, "stat-val", 2, "color", "var(--critical-text)"], [1, "stat-delta"], [1, "stat-card", 2, "--accent", "var(--warning-text)"], [1, "stat-val", 2, "color", "var(--warning-text)"], [1, "stat-card", 2, "--accent", "var(--accent-teal)"], [1, "stat-val"], [1, "stat-card", 2, "--accent", "var(--normal-text)"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-4"], [1, "card"], [1, "card-header"], [1, "card-title", 2, "color", "var(--critical-text)"], [1, "text-[10px]", "mt-0.5", 2, "color", "var(--text-muted)"], [1, "space-y-2"], [1, "flex", "items-start", "gap-3", "p-3", "rounded-lg", "transition-all", "duration-300", 2, "border-left", "2px solid var(--critical-text)", "background", "rgba(194,80,80,0.05)", 3, "opacity-50"], [1, "flex", "flex-col", "items-center", "py-8", "gap-2"], [1, "card-title", 2, "color", "var(--warning-text)"], [1, "flex", "items-start", "gap-3", "p-3", "rounded-lg", 2, "border-left", "2px solid var(--warning-text)", "background", "rgba(196,162,62,0.05)"], [1, "btn", "btn-primary", "btn-xs", 3, "click"], [1, "flex", "items-start", "gap-3", "p-3", "rounded-lg", "transition-all", "duration-300", 2, "border-left", "2px solid var(--critical-text)", "background", "rgba(194,80,80,0.05)"], [1, "text-lg", "flex-shrink-0"], [2, "flex", "1", "min-width", "0"], [1, "text-xs", "font-bold", "font-mono"], [1, "text-xs", "mt-0.5", 2, "color", "var(--text-secondary)"], [1, "flex", "items-center", "gap-2", "mt-2"], [1, "text-[10px]", "font-mono", 2, "color", "var(--text-muted)"], [1, "text-[10px]", "font-mono", "text-ok"], [1, "btn", "btn-xs", "btn-danger", "ml-auto"], [1, "btn", "btn-xs", "btn-danger", "ml-auto", 3, "click"], [1, "text-2xl"], [1, "btn", "btn-xs", "ml-auto"], [1, "btn", "btn-xs", "ml-auto", 3, "click"]], template: function AlertsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
    \u0275\u0275text(4, "Alarm Center");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div", 3);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(7, AlertsComponent_Conditional_7_Template, 2, 0, "button", 4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "div", 5)(9, "div", 6)(10, "div", 7);
    \u0275\u0275text(11, "Critical");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "div", 8);
    \u0275\u0275text(13);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "div", 9);
    \u0275\u0275text(15, "Active alarms");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(16, "div", 10)(17, "div", 7);
    \u0275\u0275text(18, "Warning");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(19, "div", 11);
    \u0275\u0275text(20);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "div", 9);
    \u0275\u0275text(22, "Active warnings");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(23, "div", 12)(24, "div", 7);
    \u0275\u0275text(25, "Unacknowledged");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(26, "div", 13);
    \u0275\u0275text(27);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(28, "div", 9);
    \u0275\u0275text(29, "Pending action");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(30, "div", 14)(31, "div", 7);
    \u0275\u0275text(32, "Total");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(33, "div", 13);
    \u0275\u0275text(34);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(35, "div", 9);
    \u0275\u0275text(36, "This session");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(37, "div", 15)(38, "div", 16)(39, "div", 17)(40, "div")(41, "div", 18);
    \u0275\u0275text(42, "\u26A0 Critical Alarms");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(43, "div", 19);
    \u0275\u0275text(44, "Immediate action required");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(45, "div", 20);
    \u0275\u0275repeaterCreate(46, AlertsComponent_For_47_Template, 15, 7, "div", 21, _forTrack0, false, AlertsComponent_ForEmpty_48_Template, 5, 0, "div", 22);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(49, "div", 16)(50, "div", 17)(51, "div")(52, "div", 23);
    \u0275\u0275text(53, "\u26A1 Warning Alarms");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(54, "div", 19);
    \u0275\u0275text(55, "Monitor closely");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(56, "div", 20);
    \u0275\u0275repeaterCreate(57, AlertsComponent_For_58_Template, 15, 5, "div", 24, _forTrack0, false, AlertsComponent_ForEmpty_59_Template, 5, 0, "div", 22);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx.unackCount(), " alarm belum di-acknowledge");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.unackCount() > 0 ? 7 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx.criticalAlarms().length);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx.warningAlarms().length);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx.unackCount());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx.svc.alarms().length);
    \u0275\u0275advance(12);
    \u0275\u0275repeater(ctx.criticalAlarms());
    \u0275\u0275advance(11);
    \u0275\u0275repeater(ctx.warningAlarms());
  }
}, dependencies: [CommonModule], encapsulation: 2 });
var AlertsComponent = _AlertsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertsComponent, [{
    type: Component,
    args: [{
      selector: "app-alerts",
      standalone: true,
      imports: [CommonModule, BadgeComponent],
      template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Alarm Center</div>
          <div class="page-subtitle">{{ unackCount() }} alarm belum di-acknowledge</div>
        </div>
        @if (unackCount() > 0) {
          <button class="btn btn-primary btn-xs" (click)="acknowledgeAll()">
            \u2713 Acknowledge All
          </button>
        }
      </div>

      <!-- Summary -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="stat-card" style="--accent:var(--critical-text)">
          <div class="stat-lbl">Critical</div>
          <div class="stat-val" style="color:var(--critical-text)">{{ criticalAlarms().length }}</div>
          <div class="stat-delta">Active alarms</div>
        </div>
        <div class="stat-card" style="--accent:var(--warning-text)">
          <div class="stat-lbl">Warning</div>
          <div class="stat-val" style="color:var(--warning-text)">{{ warningAlarms().length }}</div>
          <div class="stat-delta">Active warnings</div>
        </div>
        <div class="stat-card" style="--accent:var(--accent-teal)">
          <div class="stat-lbl">Unacknowledged</div>
          <div class="stat-val">{{ unackCount() }}</div>
          <div class="stat-delta">Pending action</div>
        </div>
        <div class="stat-card" style="--accent:var(--normal-text)">
          <div class="stat-lbl">Total</div>
          <div class="stat-val">{{ svc.alarms().length }}</div>
          <div class="stat-delta">This session</div>
        </div>
      </div>

      <!-- Two-column alarms -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <!-- Critical -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title" style="color:var(--critical-text)">\u26A0 Critical Alarms</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">Immediate action required</div>
            </div>
          </div>
          <div class="space-y-2">
            @for (alarm of criticalAlarms(); track alarm.id) {
              <div class="flex items-start gap-3 p-3 rounded-lg transition-all duration-300"
                   [class.opacity-50]="dismissed.has(alarm.id)"
                   style="border-left:2px solid var(--critical-text);background:rgba(194,80,80,0.05)">
                <div class="text-lg flex-shrink-0">\u{1F534}</div>
                <div style="flex:1;min-width:0">
                  <div class="text-xs font-bold font-mono">{{ alarm.device }}</div>
                  <div class="text-xs mt-0.5" style="color:var(--text-secondary)">{{ alarm.detail }}</div>
                  <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ alarm.location }}</div>
                  <div class="flex items-center gap-2 mt-2">
                    <span class="text-[10px] font-mono" style="color:var(--text-muted)">
                      {{ svc.formatTime(alarm.time) }}
                    </span>
                    @if (acknowledged.has(alarm.id)) {
                      <span class="text-[10px] font-mono text-ok">\u2713 Acknowledged</span>
                    } @else {
                      <button class="btn btn-xs btn-danger ml-auto"
                              (click)="acknowledge(alarm.id)">Acknowledge</button>
                    }
                  </div>
                </div>
              </div>
            }
            @empty {
              <div class="flex flex-col items-center py-8 gap-2">
                <div class="text-2xl">\u2713</div>
                <div class="text-[10px] font-mono text-ok">No critical alarms</div>
              </div>
            }
          </div>
        </div>

        <!-- Warning -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title" style="color:var(--warning-text)">\u26A1 Warning Alarms</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">Monitor closely</div>
            </div>
          </div>
          <div class="space-y-2">
            @for (alarm of warningAlarms(); track alarm.id) {
              <div class="flex items-start gap-3 p-3 rounded-lg"
                   style="border-left:2px solid var(--warning-text);background:rgba(196,162,62,0.05)">
                <div class="text-lg flex-shrink-0">\u{1F7E1}</div>
                <div style="flex:1;min-width:0">
                  <div class="text-xs font-bold font-mono">{{ alarm.device }}</div>
                  <div class="text-xs mt-0.5" style="color:var(--text-secondary)">{{ alarm.detail }}</div>
                  <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ alarm.location }}</div>
                  <div class="flex items-center gap-2 mt-2">
                    <span class="text-[10px] font-mono" style="color:var(--text-muted)">
                      {{ svc.formatTime(alarm.time) }}
                    </span>
                    @if (acknowledged.has(alarm.id)) {
                      <span class="text-[10px] font-mono text-ok">\u2713 Acknowledged</span>
                    } @else {
                      <button class="btn btn-xs ml-auto"
                              (click)="acknowledge(alarm.id)">Acknowledge</button>
                    }
                  </div>
                </div>
              </div>
            }
            @empty {
              <div class="flex flex-col items-center py-8 gap-2">
                <div class="text-2xl">\u2713</div>
                <div class="text-[10px] font-mono text-ok">No warnings</div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AlertsComponent, { className: "AlertsComponent", filePath: "src/app/pages/alerts/alerts.component.ts", lineNumber: 135 });
})();
export {
  AlertsComponent
};
//# sourceMappingURL=chunk-K4HGV6VB.js.map
