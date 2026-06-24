import {
  ThemeService
} from "./chunk-DOBALCFU.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-2WCLYF3Y.js";
import {
  CommonModule,
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ULV6M2CP.js";

// src/app/pages/settings/settings.component.ts
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.label;
function SettingsComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div")(2, "div", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 22)(7, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_For_13_Template_input_ngModelChange_7_listener($event) {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.thresholds[t_r2.key], $event) || (ctx_r2.thresholds[t_r2.key] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 29);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2.sub);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.thresholds[t_r2.key]);
    \u0275\u0275property("step", t_r2.step);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2.unit);
  }
}
function SettingsComponent_For_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "div")(2, "div", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 17);
    \u0275\u0275listener("click", function SettingsComponent_For_52_Template_div_click_6_listener() {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggles[item_r5.key] = !ctx_r2.toggles[item_r5.key]);
    });
    \u0275\u0275element(7, "div", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r5.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.sub);
    \u0275\u0275advance();
    \u0275\u0275classProp("on", ctx_r2.toggles[item_r5.key]);
  }
}
function SettingsComponent_For_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r6.label);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", s_r6.ok ? "var(--normal-text)" : "var(--accent-gold)");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r6.val, " ");
  }
}
function SettingsComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2713 ", ctx_r2.toast());
  }
}
var _SettingsComponent = class _SettingsComponent {
  constructor() {
    this.themeSvc = inject(ThemeService);
    this.toast = signal("", ...ngDevMode ? [{ debugName: "toast" }] : []);
    this.toastVis = signal(false, ...ngDevMode ? [{ debugName: "toastVis" }] : []);
    this.thresholds = {
      rxCritical: -28,
      rxWarning: -24,
      tempCritical: 65,
      tempWarning: 55
    };
    this.mqtt = { broker: "mqtt://localhost:1883", port: 1883, topic: "fibersight/+/telemetry", interval: 4 };
    this.toggles = {
      emailNotif: true,
      smsNotif: false,
      mqttTLS: true,
      autoAck: false,
      liveUpdate: true
    };
    this.thresholdFields = [
      { key: "rxCritical", label: "Rx Power Critical", sub: "Trigger critical alarm di bawah nilai ini", unit: "dBm", step: 1 },
      { key: "rxWarning", label: "Rx Power Warning", sub: "Trigger warning alarm di bawah nilai ini", unit: "dBm", step: 1 },
      { key: "tempCritical", label: "Temperature Critical", sub: "Alert suhu terlalu tinggi", unit: "\xB0C", step: 1 },
      { key: "tempWarning", label: "Temperature Warning", sub: "Threshold suhu warning", unit: "\xB0C", step: 1 }
    ];
    this.notifItems = [
      { key: "emailNotif", label: "Email Notifications", sub: "Kirim alert via email" },
      { key: "smsNotif", label: "SMS Notifications", sub: "SMS untuk critical alarm" },
      { key: "autoAck", label: "Auto Acknowledge", sub: "Auto-ack alarm yang resolved" },
      { key: "liveUpdate", label: "Live Data Update", sub: "Simulasi data IoT tiap 4 detik" }
    ];
    this.sysInfo = [
      { label: "Framework", val: "Angular 17 Standalone", ok: false },
      { label: "Build Tool", val: "Angular CLI + Webpack", ok: false },
      { label: "Charts", val: "SVG Native", ok: false },
      { label: "State", val: "Angular Signals", ok: false },
      { label: "Data Collection", val: "Active", ok: true },
      { label: "MQTT Broker", val: "Connected", ok: true },
      { label: "API Server", val: "Healthy", ok: true },
      { label: "Database", val: "Healthy", ok: true }
    ];
  }
  save(section) {
    clearTimeout(this.toastTimer);
    this.toast.set(`${section} settings saved`);
    this.toastVis.set(true);
    this.toastTimer = setTimeout(() => this.toastVis.set(false), 2400);
  }
};
_SettingsComponent.\u0275fac = function SettingsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SettingsComponent)();
};
_SettingsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsComponent, selectors: [["app-settings"]], decls: 73, vars: 10, consts: [[1, "space-y-4"], [1, "page-hdr"], [1, "page-title"], [1, "page-subtitle"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-4"], [1, "card"], [1, "card-title", "mb-4"], [1, "space-y-3"], [1, "flex", "items-center", "justify-between", "py-2", "border-b", 2, "border-color", "rgba(200,195,170,0.07)"], [1, "btn", "btn-primary", "btn-xs", "mt-4", 3, "click"], [1, "form-label"], [1, "form-input", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-2", "gap-3"], ["type", "number", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "justify-between", "py-2", "border-t", 2, "border-color", "rgba(200,195,170,0.07)"], [1, "text-xs", "font-medium", 2, "color", "var(--text-primary)"], [1, "text-[10px]", "mt-0.5", 2, "color", "var(--text-muted)"], [1, "toggle-track", 3, "click"], [1, "toggle-thumb"], [1, "space-y-1"], [1, "flex", "items-center", "justify-between", "py-2.5", "border-b", 2, "border-color", "rgba(200,195,170,0.07)"], [1, "flex", "items-center", "justify-between", "py-2", "border-b", "mb-2", 2, "border-color", "rgba(200,195,170,0.07)"], [1, "flex", "items-center", "gap-2"], [1, "text-[10px]", "font-mono"], [1, "btn", "btn-xs", 3, "click"], [1, "flex", "items-center", "justify-between", "py-1"], [1, "text-[9px]", "font-mono", "text-center", "mt-4", "pt-3", "border-t", 2, "color", "rgba(200,195,170,0.2)", "border-color", "rgba(200,195,170,0.07)"], [1, "toast"], ["type", "number", 1, "form-input", "text-[11px]", "font-mono", "text-right", 2, "width", "72px", "padding", "4px 8px", 3, "ngModelChange", "ngModel", "step"], [1, "text-[10px]", "font-mono", 2, "color", "var(--accent-gold)"], [1, "text-[11px]", 2, "color", "var(--text-muted)"], [1, "text-[11px]", "font-mono"]], template: function SettingsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
    \u0275\u0275text(4, "Settings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 3);
    \u0275\u0275text(6, "System configuration & preferences");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 4)(8, "div", 5)(9, "div", 6);
    \u0275\u0275text(10, "\u26A1 Alarm Thresholds");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 7);
    \u0275\u0275repeaterCreate(12, SettingsComponent_For_13_Template, 10, 5, "div", 8, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 9);
    \u0275\u0275listener("click", function SettingsComponent_Template_button_click_14_listener() {
      return ctx.save("Threshold");
    });
    \u0275\u0275text(15, " Save Thresholds ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 5)(17, "div", 6);
    \u0275\u0275text(18, "\u{1F4E1} MQTT Configuration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 7)(20, "div")(21, "label", 10);
    \u0275\u0275text(22, "Broker Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 11);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.mqtt.broker, $event) || (ctx.mqtt.broker = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 12)(25, "div")(26, "label", 10);
    \u0275\u0275text(27, "Port");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 13);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.mqtt.port, $event) || (ctx.mqtt.port = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div")(30, "label", 10);
    \u0275\u0275text(31, "Poll Interval (sec)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "input", 13);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_32_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.mqtt.interval, $event) || (ctx.mqtt.interval = $event);
      return $event;
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div")(34, "label", 10);
    \u0275\u0275text(35, "Topic");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "input", 11);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_36_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.mqtt.topic, $event) || (ctx.mqtt.topic = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 14)(38, "div")(39, "div", 15);
    \u0275\u0275text(40, "Enable TLS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 16);
    \u0275\u0275text(42, "Enkripsi koneksi MQTT");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 17);
    \u0275\u0275listener("click", function SettingsComponent_Template_div_click_43_listener() {
      return ctx.toggles["mqttTLS"] = !ctx.toggles["mqttTLS"];
    });
    \u0275\u0275element(44, "div", 18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "button", 9);
    \u0275\u0275listener("click", function SettingsComponent_Template_button_click_45_listener() {
      return ctx.save("MQTT");
    });
    \u0275\u0275text(46, " Save MQTT Config ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 5)(48, "div", 6);
    \u0275\u0275text(49, "\u{1F514} Notifications");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "div", 19);
    \u0275\u0275repeaterCreate(51, SettingsComponent_For_52_Template, 8, 4, "div", 20, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 5)(54, "div", 6);
    \u0275\u0275text(55, "\u2299 System Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "div", 21)(57, "div")(58, "div", 15);
    \u0275\u0275text(59, "Theme Mode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "div", 16);
    \u0275\u0275text(61, " Auto: Dark 17:00\u201305:00 \xB7 Light 05:01\u201316:59 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 22)(63, "span", 23);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "button", 24);
    \u0275\u0275listener("click", function SettingsComponent_Template_button_click_65_listener() {
      return ctx.themeSvc.toggle();
    });
    \u0275\u0275text(66, "Toggle");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(67, "div", 19);
    \u0275\u0275repeaterCreate(68, SettingsComponent_For_69_Template, 5, 4, "div", 25, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "div", 26);
    \u0275\u0275text(71, " \xA9 2026 FiberSight v1.0.0 \u2014 Angular Edition \xB7 PT. SOLU ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(72, SettingsComponent_Conditional_72_Template, 2, 1, "div", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(12);
    \u0275\u0275repeater(ctx.thresholdFields);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx.mqtt.broker);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx.mqtt.port);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.mqtt.interval);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.mqtt.topic);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("on", ctx.toggles["mqttTLS"]);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx.notifItems);
    \u0275\u0275advance(12);
    \u0275\u0275styleProp("color", ctx.themeSvc.isDark() ? "var(--accent-gold)" : "var(--accent-blue)");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx.themeSvc.isDark() ? "\u{1F319} Dark" : "\u2600\uFE0F Light", " ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx.sysInfo);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.toastVis() ? 72 : -1);
  }
}, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
var SettingsComponent = _SettingsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettingsComponent, [{
    type: Component,
    args: [{
      selector: "app-settings",
      standalone: true,
      imports: [CommonModule, FormsModule],
      template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Settings</div>
          <div class="page-subtitle">System configuration & preferences</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <div class="card">
          <div class="card-title mb-4">\u26A1 Alarm Thresholds</div>
          <div class="space-y-3">
            @for (t of thresholdFields; track t.key) {
              <div class="flex items-center justify-between py-2 border-b"
                   style="border-color:rgba(200,195,170,0.07)">
                <div>
                  <div class="text-xs font-medium" style="color:var(--text-primary)">{{ t.label }}</div>
                  <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ t.sub }}</div>
                </div>
                <div class="flex items-center gap-2">
                  <input [(ngModel)]="thresholds[t.key]" type="number" [step]="t.step"
                         class="form-input text-[11px] font-mono text-right"
                         style="width:72px;padding:4px 8px"/>
                  <span class="text-[10px] font-mono" style="color:var(--accent-gold)">{{ t.unit }}</span>
                </div>
              </div>
            }
          </div>
          <button class="btn btn-primary btn-xs mt-4" (click)="save('Threshold')">
            Save Thresholds
          </button>
        </div>

        <div class="card">
          <div class="card-title mb-4">\u{1F4E1} MQTT Configuration</div>
          <div class="space-y-3">
            <div>
              <label class="form-label">Broker Address</label>
              <input [(ngModel)]="mqtt.broker" class="form-input"/>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="form-label">Port</label>
                <input [(ngModel)]="mqtt.port" type="number" class="form-input"/>
              </div>
              <div>
                <label class="form-label">Poll Interval (sec)</label>
                <input [(ngModel)]="mqtt.interval" type="number" class="form-input"/>
              </div>
            </div>
            <div>
              <label class="form-label">Topic</label>
              <input [(ngModel)]="mqtt.topic" class="form-input"/>
            </div>
            <div class="flex items-center justify-between py-2 border-t"
                 style="border-color:rgba(200,195,170,0.07)">
              <div>
                <div class="text-xs font-medium" style="color:var(--text-primary)">Enable TLS</div>
                <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">Enkripsi koneksi MQTT</div>
              </div>
              <div class="toggle-track" [class.on]="toggles['mqttTLS']"
                   (click)="toggles['mqttTLS'] = !toggles['mqttTLS']">
                <div class="toggle-thumb"></div>
              </div>
            </div>
          </div>
          <button class="btn btn-primary btn-xs mt-4" (click)="save('MQTT')">
            Save MQTT Config
          </button>
        </div>

        <div class="card">
          <div class="card-title mb-4">\u{1F514} Notifications</div>
          <div class="space-y-1">
            @for (item of notifItems; track item.key) {
              <div class="flex items-center justify-between py-2.5 border-b"
                   style="border-color:rgba(200,195,170,0.07)">
                <div>
                  <div class="text-xs font-medium" style="color:var(--text-primary)">{{ item.label }}</div>
                  <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ item.sub }}</div>
                </div>
                <div class="toggle-track" [class.on]="toggles[item.key]"
                     (click)="toggles[item.key] = !toggles[item.key]">
                  <div class="toggle-thumb"></div>
                </div>
              </div>
            }
          </div>
        </div>

        <div class="card">
          <div class="card-title mb-4">\u2299 System Information</div>

          <div class="flex items-center justify-between py-2 border-b mb-2"
               style="border-color:rgba(200,195,170,0.07)">
            <div>
              <div class="text-xs font-medium" style="color:var(--text-primary)">Theme Mode</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
                Auto: Dark 17:00\u201305:00 \xB7 Light 05:01\u201316:59
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-mono"
                    [style.color]="themeSvc.isDark() ? 'var(--accent-gold)' : 'var(--accent-blue)'">
                {{ themeSvc.isDark() ? '\u{1F319} Dark' : '\u2600\uFE0F Light' }}
              </span>
              <button class="btn btn-xs" (click)="themeSvc.toggle()">Toggle</button>
            </div>
          </div>

          <div class="space-y-1">
            @for (s of sysInfo; track s.label) {
              <div class="flex items-center justify-between py-1">
                <span class="text-[11px]" style="color:var(--text-muted)">{{ s.label }}</span>
                <span class="text-[11px] font-mono"
                      [style.color]="s.ok ? 'var(--normal-text)' : 'var(--accent-gold)'">
                  {{ s.val }}
                </span>
              </div>
            }
          </div>
          <div class="text-[9px] font-mono text-center mt-4 pt-3 border-t"
               style="color:rgba(200,195,170,0.2);border-color:rgba(200,195,170,0.07)">
            \xA9 2026 FiberSight v1.0.0 \u2014 Angular Edition \xB7 PT. SOLU
          </div>
        </div>
      </div>

      @if (toastVis()) {
        <div class="toast">\u2713 {{ toast() }}</div>
      }
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsComponent, { className: "SettingsComponent", filePath: "src/app/pages/settings/settings.component.ts", lineNumber: 146 });
})();
export {
  SettingsComponent
};
//# sourceMappingURL=chunk-5XXLDPJM.js.map
