import {
  BadgeComponent
} from "./chunk-SC6QZYCO.js";
import {
  DeviceService,
  getRxClass
} from "./chunk-A2NADUXR.js";
import {
  CommonModule,
  Component,
  __async,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ULV6M2CP.js";

// src/app/pages/analytics/analytics.component.ts
var _c0 = () => ["1H", "6H", "24H", "ALL"];
var _forTrack0 = ($index, $item) => $item.y;
var _forTrack1 = ($index, $item) => $item.id;
function AnalyticsComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function AnalyticsComponent_For_9_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.timeRange.set(t_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.timeRange() === t_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2);
  }
}
function AnalyticsComponent_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "line", 26);
    \u0275\u0275elementStart(1, "text", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r4 = ctx.$implicit;
    \u0275\u0275attribute("x1", 48)("y1", line_r4.y)("y2", line_r4.y);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", 44)("y", line_r4.y + 4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", line_r4.label, " dBm ");
  }
}
function AnalyticsComponent_For_28_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "polyline", 28);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    const ds_r6 = ctx_r4.$implicit;
    const \u0275$index_51_r7 = ctx_r4.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("points", ds_r6.points)("stroke", ctx_r2.palette[\u0275$index_51_r7 % ctx_r2.palette.length]);
  }
}
function AnalyticsComponent_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AnalyticsComponent_For_28_Conditional_0_Template, 1, 2, ":svg:polyline", 28);
  }
  if (rf & 2) {
    const ds_r6 = ctx.$implicit;
    \u0275\u0275conditional(ds_r6.points ? 0 : -1);
  }
}
function AnalyticsComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "div", 29);
    \u0275\u0275elementStart(2, "span", 30);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ds_r8 = ctx.$implicit;
    const \u0275$index_57_r9 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r2.palette[\u0275$index_57_r9 % ctx_r2.palette.length]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ds_r8.id);
  }
}
function AnalyticsComponent_For_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 32);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275element(8, "app-badge", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 34);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r10 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r10.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r10.location);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.getRxClass(d_r10.rxPower));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", d_r10.rxPower, " dBm");
    \u0275\u0275advance(2);
    \u0275\u0275property("status", d_r10.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.svc.formatTime(d_r10.lastSeen), " ");
  }
}
function AnalyticsComponent_For_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 36);
    \u0275\u0275element(4, "div", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 38);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r11.id);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", d_r11.temperature / 80 * 100 + "%")("background", d_r11.temperature >= 65 ? "var(--critical-text)" : d_r11.temperature >= 55 ? "var(--warning-text)" : "var(--accent-teal)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", d_r11.temperature, "\xB0C ");
  }
}
var _AnalyticsComponent = class _AnalyticsComponent {
  constructor() {
    this.svc = inject(DeviceService);
    this.timeRange = signal("1H", ...ngDevMode ? [{ debugName: "timeRange" }] : []);
    this.palette = ["#c25050", "#6aaa56", "#c4a23e", "#4a9282", "#c47030"];
    this.getRxClass = getRxClass;
    this.gridLines = [
      { y: 20, label: "-5" },
      { y: 60, label: "-15" },
      { y: 100, label: "-25" },
      { y: 140, label: "-35" },
      { y: 180, label: "-45" }
    ];
    this.chartDatasets = computed(() => this.svc.odps().slice(0, 5).map((d) => {
      const hist = this.svc.getDeviceHistory(d.id);
      if (hist.length < 2)
        return { id: d.id, points: "" };
      const W = 800;
      const pts = hist.map((p, i) => {
        const x = 50 + i / (hist.length - 1) * (W - 60);
        return `${x},${this.rxToY(p.value)}`;
      }).join(" ");
      return { id: d.id, points: pts };
    }), ...ngDevMode ? [{ debugName: "chartDatasets" }] : []);
    this.worstDevices = computed(() => [...this.svc.devices()].sort((a, b) => a.rxPower - b.rxPower).slice(0, 8), ...ngDevMode ? [{ debugName: "worstDevices" }] : []);
  }
  rxToY(rx) {
    const min = -45, max = -5, h = 200;
    return h - (rx - min) / (max - min) * (h - 20) + 10;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      if (!this.svc.devices().length)
        yield this.svc.fetchDevices();
      this.svc.startLiveSimulation();
      this.liveTimer = setInterval(() => {
      }, 5e3);
    });
  }
  ngOnDestroy() {
    this.svc.stopLiveSimulation();
    clearInterval(this.liveTimer);
  }
};
_AnalyticsComponent.\u0275fac = function AnalyticsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AnalyticsComponent)();
};
_AnalyticsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnalyticsComponent, selectors: [["app-analytics"]], decls: 72, vars: 7, consts: [[1, "space-y-4"], [1, "page-hdr"], [1, "page-title"], [1, "page-subtitle"], [1, "flex", "gap-1"], [1, "filter-tab", 3, "active"], [1, "card"], [1, "card-header"], [1, "card-title"], [1, "text-[10px]", "mt-0.5", 2, "color", "var(--text-muted)"], [1, "overflow-x-auto"], ["width", "100%", "height", "220", 2, "display", "block", "min-width", "500px"], ["x1", "48", "x2", "98%", "stroke", "rgba(196,162,62,0.5)", "stroke-width", "1", "stroke-dasharray", "4"], ["x", "50", "fill", "#c4a23e", "font-size", "8", "font-family", "Space Mono"], ["x1", "48", "x2", "98%", "stroke", "rgba(194,80,80,0.5)", "stroke-width", "1", "stroke-dasharray", "4"], ["x", "50", "fill", "#c25050", "font-size", "8", "font-family", "Space Mono"], [1, "flex", "flex-wrap", "gap-4", "mt-3"], [1, "flex", "items-center", "gap-2"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-4"], [1, "text-[10px]", 2, "color", "var(--text-muted)"], [1, "data-table"], [1, "text-ok"], [1, "text-warn", "ml-2"], [1, "text-crit", "ml-2"], [1, "space-y-2.5"], [1, "filter-tab", 3, "click"], ["x2", "98%", "stroke", "rgba(200,195,170,0.07)", "stroke-width", "1", "stroke-dasharray", "3"], ["fill", "var(--text-muted)", "font-size", "8", "font-family", "Space Mono", "text-anchor", "end"], ["stroke-width", "2", "fill", "none", "stroke-linejoin", "round"], [1, "w-4", "h-0.5", "rounded"], [1, "text-[10px]", "font-mono", 2, "color", "var(--text-secondary)"], [1, "td-mono", "font-bold"], [1, "text-xs"], [3, "status"], [1, "td-mono", 2, "color", "var(--text-muted)"], [1, "text-[10px]", "font-mono", "text-right", "flex-shrink-0", 2, "width", "50px", "color", "var(--text-muted)"], [1, "bar-track", "flex-1"], [1, "bar-fill"], [1, "text-[10px]", "font-mono", "flex-shrink-0", 2, "width", "40px", "color", "var(--text-secondary)"]], template: function AnalyticsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
    \u0275\u0275text(4, "Analytics & Trends");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 3);
    \u0275\u0275text(6, "Multi-device Rx Power deep analysis");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 4);
    \u0275\u0275repeaterCreate(8, AnalyticsComponent_For_9_Template, 2, 3, "button", 5, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "div")(13, "div", 8);
    \u0275\u0275text(14, "Rx Power Trend \u2014 Multi Device");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 9);
    \u0275\u0275text(16, " Optical receive power (dBm) \u2014 FIFO 30 points ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(18, "svg", 11);
    \u0275\u0275repeaterCreate(19, AnalyticsComponent_For_20_Template, 3, 6, null, null, _forTrack0);
    \u0275\u0275element(21, "line", 12);
    \u0275\u0275elementStart(22, "text", 13);
    \u0275\u0275text(23, "Warning");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "line", 14);
    \u0275\u0275elementStart(25, "text", 15);
    \u0275\u0275text(26, "Critical");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(27, AnalyticsComponent_For_28_Template, 1, 1, null, null, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(29, "div", 16);
    \u0275\u0275repeaterCreate(30, AnalyticsComponent_For_31_Template, 4, 3, "div", 17, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 18)(33, "div", 6)(34, "div", 7)(35, "div", 8);
    \u0275\u0275text(36, "Worst Performing Devices");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 19);
    \u0275\u0275text(38, "Sorted by Rx Power \u2191");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "table", 20)(40, "thead")(41, "tr")(42, "th");
    \u0275\u0275text(43, "Device");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "th");
    \u0275\u0275text(45, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "th");
    \u0275\u0275text(47, "Rx Power");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "th");
    \u0275\u0275text(49, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "th");
    \u0275\u0275text(51, "Last Seen");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(52, "tbody");
    \u0275\u0275repeaterCreate(53, AnalyticsComponent_For_54_Template, 11, 7, "tr", null, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(55, "div", 6)(56, "div", 7)(57, "div", 8);
    \u0275\u0275text(58, "Temperature per Device");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 19)(60, "span", 21);
    \u0275\u0275text(61, "\u25A0");
    \u0275\u0275elementEnd();
    \u0275\u0275text(62, " Normal ");
    \u0275\u0275elementStart(63, "span", 22);
    \u0275\u0275text(64, "\u25A0");
    \u0275\u0275elementEnd();
    \u0275\u0275text(65, " \u226555\xB0C ");
    \u0275\u0275elementStart(66, "span", 23);
    \u0275\u0275text(67, "\u25A0");
    \u0275\u0275elementEnd();
    \u0275\u0275text(68, " \u226565\xB0C ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(69, "div", 24);
    \u0275\u0275repeaterCreate(70, AnalyticsComponent_For_71_Template, 7, 6, "div", 17, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(6, _c0));
    \u0275\u0275advance(11);
    \u0275\u0275repeater(ctx.gridLines);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("y1", ctx.rxToY(-24))("y2", ctx.rxToY(-24));
    \u0275\u0275advance();
    \u0275\u0275attribute("y", ctx.rxToY(-24) - 4);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("y1", ctx.rxToY(-28))("y2", ctx.rxToY(-28));
    \u0275\u0275advance();
    \u0275\u0275attribute("y", ctx.rxToY(-28) - 4);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.chartDatasets());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.chartDatasets());
    \u0275\u0275advance(23);
    \u0275\u0275repeater(ctx.worstDevices());
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx.svc.odps().slice(0, 8));
  }
}, dependencies: [CommonModule, BadgeComponent], encapsulation: 2 });
var AnalyticsComponent = _AnalyticsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnalyticsComponent, [{
    type: Component,
    args: [{
      selector: "app-analytics",
      standalone: true,
      imports: [CommonModule, BadgeComponent],
      template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Analytics & Trends</div>
          <div class="page-subtitle">Multi-device Rx Power deep analysis</div>
        </div>
        <div class="flex gap-1">
          @for (t of ['1H','6H','24H','ALL']; track t) {
            <button class="filter-tab" [class.active]="timeRange() === t"
                    (click)="timeRange.set(t)">{{ t }}</button>
          }
        </div>
      </div>

      <!-- Trend SVG Chart -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Rx Power Trend \u2014 Multi Device</div>
            <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
              Optical receive power (dBm) \u2014 FIFO 30 points
            </div>
          </div>
        </div>
        <div class="overflow-x-auto">
          <svg width="100%" height="220" style="display:block;min-width:500px">
            <!-- Grid -->
            @for (line of gridLines; track line.y) {
              <line [attr.x1]="48" [attr.y1]="line.y" x2="98%" [attr.y2]="line.y"
                    stroke="rgba(200,195,170,0.07)" stroke-width="1" stroke-dasharray="3"/>
              <text [attr.x]="44" [attr.y]="line.y + 4" fill="var(--text-muted)"
                    font-size="8" font-family="Space Mono" text-anchor="end">
                {{ line.label }} dBm
              </text>
            }
            <!-- Threshold lines -->
            <line x1="48" [attr.y1]="rxToY(-24)" x2="98%" [attr.y2]="rxToY(-24)"
                  stroke="rgba(196,162,62,0.5)" stroke-width="1" stroke-dasharray="4"/>
            <text x="50" [attr.y]="rxToY(-24) - 4" fill="#c4a23e"
                  font-size="8" font-family="Space Mono">Warning</text>
            <line x1="48" [attr.y1]="rxToY(-28)" x2="98%" [attr.y2]="rxToY(-28)"
                  stroke="rgba(194,80,80,0.5)" stroke-width="1" stroke-dasharray="4"/>
            <text x="50" [attr.y]="rxToY(-28) - 4" fill="#c25050"
                  font-size="8" font-family="Space Mono">Critical</text>
            <!-- Lines -->
            @for (ds of chartDatasets(); track ds.id; let i = $index) {
              @if (ds.points) {
                <polyline [attr.points]="ds.points"
                          [attr.stroke]="palette[i % palette.length]"
                          stroke-width="2" fill="none" stroke-linejoin="round"/>
              }
            }
          </svg>
        </div>
        <!-- Legend -->
        <div class="flex flex-wrap gap-4 mt-3">
          @for (ds of chartDatasets(); track ds.id; let i = $index) {
            <div class="flex items-center gap-2">
              <div class="w-4 h-0.5 rounded" [style.background]="palette[i % palette.length]"></div>
              <span class="text-[10px] font-mono" style="color:var(--text-secondary)">{{ ds.id }}</span>
            </div>
          }
        </div>
      </div>

      <!-- Bottom row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <!-- Worst performers -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">Worst Performing Devices</div>
            <div class="text-[10px]" style="color:var(--text-muted)">Sorted by Rx Power \u2191</div>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Device</th><th>Location</th><th>Rx Power</th>
                <th>Status</th><th>Last Seen</th>
              </tr>
            </thead>
            <tbody>
              @for (d of worstDevices(); track d.id) {
                <tr>
                  <td class="td-mono font-bold">{{ d.id }}</td>
                  <td class="text-xs">{{ d.location }}</td>
                  <td [class]="getRxClass(d.rxPower)">{{ d.rxPower }} dBm</td>
                  <td><app-badge [status]="d.status"/></td>
                  <td class="td-mono" style="color:var(--text-muted)">
                    {{ svc.formatTime(d.lastSeen) }}
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Temperature bars -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">Temperature per Device</div>
            <div class="text-[10px]" style="color:var(--text-muted)">
              <span class="text-ok">\u25A0</span> Normal
              <span class="text-warn ml-2">\u25A0</span> \u226555\xB0C
              <span class="text-crit ml-2">\u25A0</span> \u226565\xB0C
            </div>
          </div>
          <div class="space-y-2.5">
            @for (d of svc.odps().slice(0,8); track d.id) {
              <div class="flex items-center gap-2">
                <span class="text-[10px] font-mono text-right flex-shrink-0"
                      style="width:50px;color:var(--text-muted)">{{ d.id }}</span>
                <div class="bar-track flex-1">
                  <div class="bar-fill"
                       [style.width]="(d.temperature / 80 * 100) + '%'"
                       [style.background]="d.temperature >= 65 ? 'var(--critical-text)' : d.temperature >= 55 ? 'var(--warning-text)' : 'var(--accent-teal)'">
                  </div>
                </div>
                <span class="text-[10px] font-mono flex-shrink-0"
                      style="width:40px;color:var(--text-secondary)">
                  {{ d.temperature }}\xB0C
                </span>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnalyticsComponent, { className: "AnalyticsComponent", filePath: "src/app/pages/analytics/analytics.component.ts", lineNumber: 142 });
})();
export {
  AnalyticsComponent
};
//# sourceMappingURL=chunk-DXY3752B.js.map
