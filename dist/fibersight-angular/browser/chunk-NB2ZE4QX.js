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
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-ULV6M2CP.js";

// src/app/pages/topology/topology.component.ts
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.id;
function TopologyComponent_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "line", 14);
  }
  if (rf & 2) {
    const odc_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("x1", ctx_r1.oltX())("y1", 80)("x2", odc_r1.x)("y2", 160);
  }
}
function TopologyComponent_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "g");
    \u0275\u0275element(1, "rect", 23);
    \u0275\u0275elementStart(2, "text", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const olt_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("x", ctx_r1.oltX() - 50);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", ctx_r1.oltX());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", olt_r3.id, " ");
  }
}
function TopologyComponent_For_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "g");
    \u0275\u0275element(1, "rect", 25);
    \u0275\u0275elementStart(2, "text", 26);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const odc_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("x", odc_r4.x - 38);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", odc_r4.x);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(odc_r4.label);
  }
}
function TopologyComponent_For_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "line", 15);
  }
  if (rf & 2) {
    const od_r5 = ctx.$implicit;
    \u0275\u0275attribute("x1", od_r5.parentX)("y1", 178)("x2", od_r5.x)("y2", 250)("stroke", od_r5.edgeColor);
  }
}
function TopologyComponent_For_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "g", 27);
    \u0275\u0275listener("click", function TopologyComponent_For_38_Template_g_click_0_listener() {
      const od_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.svc.selectDevice(od_r7.id));
    });
    \u0275\u0275element(1, "rect", 28)(2, "circle", 29);
    \u0275\u0275elementStart(3, "text", 30);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "text", 31);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "text", 32);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const od_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("x", od_r7.x - 44)("fill", od_r7.bg)("stroke", od_r7.border)("stroke-width", od_r7.status === "Critical" ? 2 : 1);
    \u0275\u0275advance();
    \u0275\u0275attribute("cx", od_r7.x - 30)("fill", od_r7.dotColor);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", od_r7.x - 18);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(od_r7.id);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", od_r7.x - 18)("fill", od_r7.dotColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", od_r7.rxPower, " dBm");
    \u0275\u0275advance();
    \u0275\u0275attribute("x", od_r7.x);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", od_r7.onu, " ONU ");
  }
}
function TopologyComponent_For_67_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 33);
    \u0275\u0275listener("click", function TopologyComponent_For_67_Template_tr_click_0_listener() {
      const d_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.svc.selectDevice(d_r9.id));
    });
    \u0275\u0275elementStart(1, "td", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 36);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 36);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 37);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275element(14, "app-badge", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 37);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r1.svc.selectedDeviceId() === d_r9.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r9.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r9.location);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.getRxClass(d_r9.rxPower));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r9.rxPower);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r9.txPower);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r9.onu);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r9.uptime);
    \u0275\u0275advance(2);
    \u0275\u0275property("status", d_r9.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.svc.formatTime(d_r9.lastSeen), " ");
  }
}
var _TopologyComponent = class _TopologyComponent {
  constructor() {
    this.svc = inject(DeviceService);
    this.getRxClass = getRxClass;
    this.svgWidth = computed(() => {
      const half = Math.ceil(this.svc.odps().length / 2);
      const perSide = Math.max(half, 1);
      const needed = perSide * 120 + 80;
      return Math.max(900, needed * 2);
    }, ...ngDevMode ? [{ debugName: "svgWidth" }] : []);
    this.oltX = computed(() => Math.round(this.svgWidth() / 2), ...ngDevMode ? [{ debugName: "oltX" }] : []);
    this.odcPositions = computed(() => {
      const w = this.svgWidth();
      return [
        { label: "ODC-01", x: Math.round(w * 0.28) },
        { label: "ODC-02", x: Math.round(w * 0.72) }
      ];
    }, ...ngDevMode ? [{ debugName: "odcPositions" }] : []);
    this.odpPositions = computed(() => {
      const odps = this.svc.odps();
      const half = Math.ceil(odps.length / 2);
      const w = this.svgWidth();
      const colW = w / 2;
      const pad = 60;
      return odps.map((d, i) => {
        const isLeft = i < half;
        const colIdx = isLeft ? i : i - half;
        const total = isLeft ? half : odps.length - half;
        const spacing = total > 1 ? (colW - pad * 2) / (total - 1) : 0;
        const startX = isLeft ? pad : colW + pad;
        const x = total === 1 ? startX : startX + colIdx * spacing;
        const odc = this.odcPositions();
        const color = d.status === "Critical" ? "#c25050" : d.status === "Warning" ? "#c4a23e" : "#6aaa56";
        return {
          id: d.id,
          rxPower: d.rxPower,
          onu: d.onu,
          status: d.status,
          x: Math.round(x),
          parentX: isLeft ? odc[0].x : odc[1].x,
          bg: d.status === "Critical" ? "#211010" : d.status === "Warning" ? "#22200e" : "#1c2418",
          border: d.status === "Critical" ? "rgba(194,80,80,0.6)" : d.status === "Warning" ? "rgba(196,162,62,0.5)" : "rgba(106,170,86,0.4)",
          dotColor: color,
          edgeColor: d.status === "Critical" ? "rgba(194,80,80,0.3)" : "rgba(160,158,140,0.12)"
        };
      });
    }, ...ngDevMode ? [{ debugName: "odpPositions" }] : []);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      if (!this.svc.devices().length)
        yield this.svc.fetchDevices();
    });
  }
};
_TopologyComponent.\u0275fac = function TopologyComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TopologyComponent)();
};
_TopologyComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopologyComponent, selectors: [["app-topology"]], decls: 68, vars: 4, consts: [[1, "space-y-4"], [1, "page-hdr"], [1, "page-title"], [1, "page-subtitle"], [1, "flex", "items-center", "gap-3", "text-[10px]", "font-mono", 2, "color", "var(--text-muted)"], [2, "color", "var(--normal-text)"], [2, "color", "var(--warning-text)"], [2, "color", "var(--critical-text)"], [1, "card", 2, "overflow", "hidden", "padding", "0"], [1, "px-4", "pt-4", "pb-2", "flex", "items-center", "justify-between", "border-b", 2, "border-color", "rgba(200,195,170,0.08)"], [1, "card-title"], [1, "text-[10px]", "mt-0.5", 2, "color", "var(--text-muted)"], [1, "overflow-x-auto", 2, "background", "#0e0f0a"], ["height", "420", 2, "display", "block", "min-width", "600px"], ["stroke", "rgba(200,195,170,0.15)", "stroke-width", "1.5"], ["stroke-width", "1.2"], [2, "cursor", "pointer"], [1, "card"], [1, "card-header"], [1, "text-[10px]", "font-mono", 2, "color", "var(--text-muted)"], [1, "overflow-x-auto"], [1, "data-table", 2, "min-width", "600px"], [1, "cursor-pointer", 3, "selected"], ["y", "50", "width", "100", "height", "32", "rx", "6", "fill", "#1d1a10", "stroke", "rgba(196,162,62,0.5)", "stroke-width", "1.5"], ["y", "71", "text-anchor", "middle", "fill", "#c4a23e", "font-size", "11", "font-family", "Space Mono", "font-weight", "bold"], ["y", "150", "width", "76", "height", "28", "rx", "5", "fill", "#161512", "stroke", "rgba(160,158,140,0.2)", "stroke-width", "1"], ["y", "168", "text-anchor", "middle", "fill", "#9a9480", "font-size", "10", "font-family", "Space Mono"], [2, "cursor", "pointer", 3, "click"], ["y", "248", "width", "88", "height", "36", "rx", "5"], ["cy", "268", "r", "4"], ["y", "263", "fill", "#e8e4d8", "font-size", "9", "font-family", "Space Mono", "font-weight", "bold"], ["y", "275", "font-size", "8", "font-family", "Space Mono"], ["y", "300", "text-anchor", "middle", "fill", "rgba(200,195,170,0.3)", "font-size", "8", "font-family", "Space Mono"], [1, "cursor-pointer", 3, "click"], [1, "td-mono", "font-bold"], [1, "text-xs"], [1, "td-mono"], [1, "td-mono", 2, "color", "var(--text-muted)"], [3, "status"]], template: function TopologyComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
    \u0275\u0275text(4, "Fiber Topology");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 3);
    \u0275\u0275text(6, "Visualisasi hierarki jaringan OLT \u2192 ODC \u2192 ODP");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 4)(8, "span")(9, "span", 5);
    \u0275\u0275text(10, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Normal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span")(13, "span", 6);
    \u0275\u0275text(14, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " Warning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span")(17, "span", 7);
    \u0275\u0275text(18, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19, " Critical");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 8)(21, "div", 9)(22, "div")(23, "div", 10);
    \u0275\u0275text(24, "Network Topology \u2014 Live");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 11);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 12);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(28, "svg", 13);
    \u0275\u0275repeaterCreate(29, TopologyComponent_For_30_Template, 1, 4, ":svg:line", 14, _forTrack0);
    \u0275\u0275repeaterCreate(31, TopologyComponent_For_32_Template, 4, 3, ":svg:g", null, _forTrack1);
    \u0275\u0275repeaterCreate(33, TopologyComponent_For_34_Template, 4, 3, ":svg:g", null, _forTrack0);
    \u0275\u0275repeaterCreate(35, TopologyComponent_For_36_Template, 1, 5, ":svg:line", 15, _forTrack1);
    \u0275\u0275repeaterCreate(37, TopologyComponent_For_38_Template, 9, 13, ":svg:g", 16, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(39, "div", 17)(40, "div", 18)(41, "div", 10);
    \u0275\u0275text(42, "ODP Status List");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 19);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 20)(46, "table", 21)(47, "thead")(48, "tr")(49, "th");
    \u0275\u0275text(50, "Device");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "th");
    \u0275\u0275text(52, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "th");
    \u0275\u0275text(54, "Rx Power (dBm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "th");
    \u0275\u0275text(56, "Tx Power");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "th");
    \u0275\u0275text(58, "ONUs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "th");
    \u0275\u0275text(60, "Uptime");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "th");
    \u0275\u0275text(62, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "th");
    \u0275\u0275text(64, "Last Seen");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(65, "tbody");
    \u0275\u0275repeaterCreate(66, TopologyComponent_For_67_Template, 17, 12, "tr", 22, _forTrack1);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(26);
    \u0275\u0275textInterpolate2(" ", ctx.svc.olts().length, " OLT \xB7 ", ctx.svc.odps().length, " ODP ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("width", ctx.svgWidth());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx.odcPositions());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.svc.olts());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.odcPositions());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.odpPositions());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.odpPositions());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx.svc.odps().length, " devices ");
    \u0275\u0275advance(22);
    \u0275\u0275repeater(ctx.svc.odps());
  }
}, dependencies: [CommonModule, BadgeComponent], encapsulation: 2 });
var TopologyComponent = _TopologyComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopologyComponent, [{
    type: Component,
    args: [{
      selector: "app-topology",
      standalone: true,
      imports: [CommonModule, BadgeComponent],
      template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Fiber Topology</div>
          <div class="page-subtitle">Visualisasi hierarki jaringan OLT \u2192 ODC \u2192 ODP</div>
        </div>
        <div class="flex items-center gap-3 text-[10px] font-mono" style="color:var(--text-muted)">
          <span><span style="color:var(--normal-text)">\u25CF</span> Normal</span>
          <span><span style="color:var(--warning-text)">\u25CF</span> Warning</span>
          <span><span style="color:var(--critical-text)">\u25CF</span> Critical</span>
        </div>
      </div>

      <!-- SVG Topology Canvas -->
      <div class="card" style="overflow:hidden;padding:0">
        <div class="px-4 pt-4 pb-2 flex items-center justify-between border-b"
             style="border-color:rgba(200,195,170,0.08)">
          <div>
            <div class="card-title">Network Topology \u2014 Live</div>
            <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
              {{ svc.olts().length }} OLT \xB7 {{ svc.odps().length }} ODP
            </div>
          </div>
        </div>
        <div class="overflow-x-auto" style="background:#0e0f0a">
          <svg [attr.width]="svgWidth()" height="420" style="display:block;min-width:600px">
            <!-- Edges OLT \u2192 ODC -->
            @for (odc of odcPositions(); track odc.label) {
              <line [attr.x1]="oltX()" [attr.y1]="80"
                    [attr.x2]="odc.x" [attr.y2]="160"
                    stroke="rgba(200,195,170,0.15)" stroke-width="1.5"/>
            }
            <!-- OLT Node -->
            @for (olt of svc.olts(); track olt.id) {
              <g>
                <rect [attr.x]="oltX() - 50" y="50" width="100" height="32"
                      rx="6" fill="#1d1a10" stroke="rgba(196,162,62,0.5)" stroke-width="1.5"/>
                <text [attr.x]="oltX()" y="71" text-anchor="middle"
                      fill="#c4a23e" font-size="11" font-family="Space Mono" font-weight="bold">
                  {{ olt.id }}
                </text>
              </g>
            }
            <!-- ODC nodes -->
            @for (odc of odcPositions(); track odc.label) {
              <g>
                <rect [attr.x]="odc.x - 38" y="150" width="76" height="28"
                      rx="5" fill="#161512" stroke="rgba(160,158,140,0.2)" stroke-width="1"/>
                <text [attr.x]="odc.x" y="168" text-anchor="middle"
                      fill="#9a9480" font-size="10" font-family="Space Mono">{{ odc.label }}</text>
              </g>
            }
            <!-- Edges ODC \u2192 ODP -->
            @for (od of odpPositions(); track od.id) {
              <line [attr.x1]="od.parentX" [attr.y1]="178"
                    [attr.x2]="od.x" [attr.y2]="250"
                    [attr.stroke]="od.edgeColor" stroke-width="1.2"/>
            }
            <!-- ODP nodes -->
            @for (od of odpPositions(); track od.id) {
              <g (click)="svc.selectDevice(od.id)" style="cursor:pointer">
                <rect [attr.x]="od.x - 44" y="248" width="88" height="36"
                      rx="5"
                      [attr.fill]="od.bg"
                      [attr.stroke]="od.border"
                      [attr.stroke-width]="od.status === 'Critical' ? 2 : 1"/>
                <circle [attr.cx]="od.x - 30" cy="268" r="4"
                        [attr.fill]="od.dotColor"/>
                <text [attr.x]="od.x - 18" y="263" fill="#e8e4d8"
                      font-size="9" font-family="Space Mono" font-weight="bold">{{ od.id }}</text>
                <text [attr.x]="od.x - 18" y="275"
                      [attr.fill]="od.dotColor"
                      font-size="8" font-family="Space Mono">{{ od.rxPower }} dBm</text>
                <!-- ONU count below -->
                <text [attr.x]="od.x" y="300" text-anchor="middle"
                      fill="rgba(200,195,170,0.3)" font-size="8" font-family="Space Mono">
                  {{ od.onu }} ONU
                </text>
              </g>
            }
          </svg>
        </div>
      </div>

      <!-- ODP Table -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">ODP Status List</div>
          <span class="text-[10px] font-mono" style="color:var(--text-muted)">
            {{ svc.odps().length }} devices
          </span>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" style="min-width:600px">
            <thead>
              <tr>
                <th>Device</th><th>Location</th><th>Rx Power (dBm)</th>
                <th>Tx Power</th><th>ONUs</th><th>Uptime</th>
                <th>Status</th><th>Last Seen</th>
              </tr>
            </thead>
            <tbody>
              @for (d of svc.odps(); track d.id) {
                <tr class="cursor-pointer"
                    [class.selected]="svc.selectedDeviceId() === d.id"
                    (click)="svc.selectDevice(d.id)">
                  <td class="td-mono font-bold">{{ d.id }}</td>
                  <td class="text-xs">{{ d.location }}</td>
                  <td [class]="getRxClass(d.rxPower)">{{ d.rxPower }}</td>
                  <td class="td-mono">{{ d.txPower }}</td>
                  <td class="td-mono">{{ d.onu }}</td>
                  <td class="td-mono" style="color:var(--text-muted)">{{ d.uptime }}</td>
                  <td><app-badge [status]="d.status"/></td>
                  <td class="td-mono" style="color:var(--text-muted)">
                    {{ svc.formatTime(d.lastSeen) }}
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopologyComponent, { className: "TopologyComponent", filePath: "src/app/pages/topology/topology.component.ts", lineNumber: 137 });
})();
export {
  TopologyComponent
};
//# sourceMappingURL=chunk-NB2ZE4QX.js.map
