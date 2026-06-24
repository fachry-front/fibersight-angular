import {
  BadgeComponent
} from "./chunk-SC6QZYCO.js";
import {
  DeviceService,
  getRxColor
} from "./chunk-A2NADUXR.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-2WCLYF3Y.js";
import {
  CommonModule,
  Component,
  __async,
  __spreadValues,
  computed,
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
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ULV6M2CP.js";

// src/app/pages/devices/devices.component.ts
var _c0 = () => ["All", "Normal", "Warning", "Critical"];
var _forTrack0 = ($index, $item) => $item.id;
function DevicesComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function DevicesComponent_For_10_Template_button_click_0_listener() {
      const s_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterStatus.set(s_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.filterStatus() === s_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r2);
  }
}
function DevicesComponent_For_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275listener("click", function DevicesComponent_For_41_Template_div_click_0_listener() {
      const d_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.svc.selectDevice(d_r5.id));
    });
    \u0275\u0275elementStart(1, "div", 30)(2, "span", 31);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "app-badge", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 33);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 34)(8, "span", 35);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 36);
    \u0275\u0275text(11, "dBm");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 37)(13, "span", 38);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 39)(16, "button", 40);
    \u0275\u0275listener("click", function DevicesComponent_For_41_Template_button_click_16_listener($event) {
      \u0275\u0275restoreView(_r4);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(17, "\u{1F441}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 41);
    \u0275\u0275listener("click", function DevicesComponent_For_41_Template_button_click_18_listener($event) {
      const d_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.deleteDevice(d_r5.id));
    });
    \u0275\u0275text(19, "\u2715");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const d_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.svc.selectedDeviceId() === d_r5.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r5.id);
    \u0275\u0275advance();
    \u0275\u0275property("status", d_r5.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r5.location);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r2.getRxColor(d_r5.rxPower));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r5.rxPower);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r5.type);
  }
}
function DevicesComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 42)(2, "div")(3, "div", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 45)(8, "button", 41);
    \u0275\u0275listener("click", function DevicesComponent_Conditional_42_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteDevice(ctx_r2.svc.selectedDevice().id));
    });
    \u0275\u0275text(9, "Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 40);
    \u0275\u0275listener("click", function DevicesComponent_Conditional_42_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.svc.selectDevice(ctx_r2.svc.selectedDevice().id));
    });
    \u0275\u0275text(11, "\u2715 Close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 46)(13, "div", 21)(14, "div", 15);
    \u0275\u0275text(15, "Rx Power");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 47);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 14)(19, "div", 15);
    \u0275\u0275text(20, "Tx Power");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 47);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 48)(24, "div", 15);
    \u0275\u0275text(25, "Temperature");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 47);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 21)(29, "div", 15);
    \u0275\u0275text(30, "ONUs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 49);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 14)(34, "div", 15);
    \u0275\u0275text(35, "Uptime");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 50);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r2.svc.selectedDevice().id, " \u2014 Detail");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.svc.selectedDevice().location, " ");
    \u0275\u0275advance(10);
    \u0275\u0275styleProp("color", ctx_r2.getRxColor(ctx_r2.svc.selectedDevice().rxPower));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.svc.selectedDevice().rxPower, " dBm ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r2.svc.selectedDevice().txPower, " dBm");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("text-crit", ctx_r2.svc.selectedDevice().temperature >= 65)("text-warn", ctx_r2.svc.selectedDevice().temperature >= 55);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.svc.selectedDevice().temperature, "\xB0C ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.svc.selectedDevice().onu, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.svc.selectedDevice().uptime, " ");
  }
}
function DevicesComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275listener("click", function DevicesComponent_Conditional_43_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView($event.target === $event.currentTarget && ctx_r2.showModal.set(false));
    });
    \u0275\u0275elementStart(1, "div", 52)(2, "div", 53);
    \u0275\u0275text(3, "Add New Device");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 54)(5, "div", 55)(6, "label", 56);
    \u0275\u0275text(7, "Device ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 57);
    \u0275\u0275twoWayListener("ngModelChange", function DevicesComponent_Conditional_43_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.id, $event) || (ctx_r2.form.id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 55)(10, "label", 56);
    \u0275\u0275text(11, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function DevicesComponent_Conditional_43_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.location, $event) || (ctx_r2.form.location = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div")(14, "label", 56);
    \u0275\u0275text(15, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "select", 59);
    \u0275\u0275twoWayListener("ngModelChange", function DevicesComponent_Conditional_43_Template_select_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.type, $event) || (ctx_r2.form.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(17, "option");
    \u0275\u0275text(18, "OLT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option");
    \u0275\u0275text(20, "ODP");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div")(22, "label", 56);
    \u0275\u0275text(23, "Area");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "select", 59);
    \u0275\u0275twoWayListener("ngModelChange", function DevicesComponent_Conditional_43_Template_select_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.area, $event) || (ctx_r2.form.area = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(25, "option");
    \u0275\u0275text(26, "Jakarta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "option");
    \u0275\u0275text(28, "Bogor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "option");
    \u0275\u0275text(30, "Depok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "option");
    \u0275\u0275text(32, "Tangerang");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "option");
    \u0275\u0275text(34, "Bekasi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div")(36, "label", 56);
    \u0275\u0275text(37, "Rx Power (dBm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "input", 60);
    \u0275\u0275twoWayListener("ngModelChange", function DevicesComponent_Conditional_43_Template_input_ngModelChange_38_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.rxPower, $event) || (ctx_r2.form.rxPower = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div")(40, "label", 56);
    \u0275\u0275text(41, "Tx Power (dBm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "input", 60);
    \u0275\u0275twoWayListener("ngModelChange", function DevicesComponent_Conditional_43_Template_input_ngModelChange_42_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.txPower, $event) || (ctx_r2.form.txPower = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div")(44, "label", 56);
    \u0275\u0275text(45, "Temperature (\xB0C)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "input", 61);
    \u0275\u0275twoWayListener("ngModelChange", function DevicesComponent_Conditional_43_Template_input_ngModelChange_46_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.temperature, $event) || (ctx_r2.form.temperature = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(47, "div", 62)(48, "button", 63);
    \u0275\u0275listener("click", function DevicesComponent_Conditional_43_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showModal.set(false));
    });
    \u0275\u0275text(49, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "button", 64);
    \u0275\u0275listener("click", function DevicesComponent_Conditional_43_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addDevice());
    });
    \u0275\u0275text(51, "Add Device");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.id);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.location);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.type);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.area);
    \u0275\u0275advance(14);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.rxPower);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.txPower);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.temperature);
  }
}
function DevicesComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.toast());
  }
}
var _DevicesComponent = class _DevicesComponent {
  constructor() {
    this.svc = inject(DeviceService);
    this.searchQ = signal("", ...ngDevMode ? [{ debugName: "searchQ" }] : []);
    this.filterStatus = signal("All", ...ngDevMode ? [{ debugName: "filterStatus" }] : []);
    this.showModal = signal(false, ...ngDevMode ? [{ debugName: "showModal" }] : []);
    this.toast = signal("", ...ngDevMode ? [{ debugName: "toast" }] : []);
    this.toastVis = signal(false, ...ngDevMode ? [{ debugName: "toastVis" }] : []);
    this.getRxColor = getRxColor;
    this.form = {
      id: "",
      type: "ODP",
      location: "",
      area: "Jakarta",
      rxPower: -18.5,
      txPower: 2.2,
      temperature: 42
    };
    this.filtered = computed(() => this.svc.devices().filter((d) => {
      if (this.filterStatus() !== "All" && d.status !== this.filterStatus())
        return false;
      const q = this.searchQ().toLowerCase();
      if (q)
        return d.id.toLowerCase().includes(q) || d.location.toLowerCase().includes(q);
      return true;
    }), ...ngDevMode ? [{ debugName: "filtered" }] : []);
  }
  addDevice() {
    return __async(this, null, function* () {
      if (!this.form.id || !this.form.location) {
        this.showToast("Isi semua field!");
        return;
      }
      const ok = yield this.svc.addDevice(__spreadValues({}, this.form));
      if (!ok) {
        this.showToast(`${this.form.id} sudah ada!`);
        return;
      }
      this.showModal.set(false);
      this.showToast(`\u2713 ${this.form.id} ditambahkan`);
      this.form = {
        id: "",
        type: "ODP",
        location: "",
        area: "Jakarta",
        rxPower: -18.5,
        txPower: 2.2,
        temperature: 42
      };
    });
  }
  deleteDevice(id) {
    return __async(this, null, function* () {
      yield this.svc.deleteDevice(id);
      this.showToast(`${id} dihapus`);
    });
  }
  showToast(msg) {
    clearTimeout(this.toastTimer);
    this.toast.set(msg);
    this.toastVis.set(true);
    this.toastTimer = setTimeout(() => this.toastVis.set(false), 2500);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      if (!this.svc.devices().length)
        yield this.svc.fetchDevices();
      this.svc.startLiveSimulation();
    });
  }
  ngOnDestroy() {
    this.svc.stopLiveSimulation();
  }
};
_DevicesComponent.\u0275fac = function DevicesComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DevicesComponent)();
};
_DevicesComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DevicesComponent, selectors: [["app-devices"]], decls: 45, vars: 9, consts: [[1, "space-y-4"], [1, "page-hdr"], [1, "page-title"], [1, "page-subtitle"], [1, "flex", "items-center", "gap-2", "flex-wrap"], [1, "flex", "gap-1", "flex-wrap"], [1, "filter-tab", 3, "active"], [2, "position", "relative"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 2, "position", "absolute", "left", "10px", "top", "50%", "transform", "translateY(-50%)", "width", "12px", "height", "12px", "color", "var(--text-muted)", "pointer-events", "none"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], ["type", "text", "placeholder", "Search...", 1, "form-input", "pl-8", "py-1.5", "text-[11px]", 2, "width", "150px", 3, "ngModelChange", "ngModel"], [1, "btn", "btn-primary", "btn-xs", 3, "click"], [1, "grid", "grid-cols-2", "sm:grid-cols-4", "gap-3"], [1, "stat-card", 2, "--accent", "var(--normal-text)"], [1, "stat-lbl"], [1, "stat-val", 2, "color", "var(--normal-text)"], [1, "stat-card", 2, "--accent", "var(--warning-text)"], [1, "stat-val", 2, "color", "var(--warning-text)"], [1, "stat-card", 2, "--accent", "var(--critical-text)"], [1, "stat-val", 2, "color", "var(--critical-text)"], [1, "stat-card", 2, "--accent", "var(--accent-teal)"], [1, "stat-val", 2, "color", "var(--accent-teal)"], [1, "grid", "gap-3", 2, "grid-template-columns", "repeat(auto-fill,minmax(185px,1fr))"], [1, "device-card", 3, "selected"], [1, "card"], [1, "modal-overlay"], [1, "toast"], [1, "filter-tab", 3, "click"], [1, "device-card", 3, "click"], [1, "flex", "items-center", "justify-between", "mb-2"], [1, "text-xs", "font-bold", "font-mono", 2, "color", "var(--text-primary)"], [3, "status"], [1, "text-xs", "mb-2", 2, "color", "var(--text-secondary)"], [1, "mb-2"], [1, "text-xl", "font-bold"], [1, "text-xs", "ml-1", 2, "color", "var(--text-muted)"], [1, "flex", "items-center", "justify-between", "mt-2"], [1, "text-[10px]", "font-mono", 2, "color", "var(--text-muted)"], [1, "flex", "gap-1"], [1, "btn", "btn-xs", 3, "click"], [1, "btn", "btn-xs", "btn-danger", 3, "click"], [1, "card-header"], [1, "card-title"], [1, "text-[10px]", "mt-0.5", 2, "color", "var(--text-muted)"], [1, "flex", "gap-2"], [1, "grid", "grid-cols-2", "sm:grid-cols-3", "lg:grid-cols-5", "gap-3"], [1, "stat-val", "text-base"], [1, "stat-card", 2, "--accent", "var(--accent-gold)"], [1, "stat-val", "text-base", 2, "color", "var(--accent-teal)"], [1, "stat-val", 2, "font-size", "14px", "padding-top", "3px"], [1, "modal-overlay", 3, "click"], [1, "modal-box"], [1, "modal-title"], [1, "grid", "grid-cols-2", "gap-3"], [1, "col-span-2", "sm:col-span-1"], [1, "form-label"], ["placeholder", "ODP-99", 1, "form-input", 3, "ngModelChange", "ngModel"], ["placeholder", "Jakarta Selatan", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "number", "step", "0.1", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "number", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "flex", "justify-end", "gap-2", "mt-5"], [1, "btn", 3, "click"], [1, "btn", "btn-primary", 3, "click"]], template: function DevicesComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
    \u0275\u0275text(4, "Devices");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 3);
    \u0275\u0275text(6, "OLT & ODP Device Management");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 4)(8, "div", 5);
    \u0275\u0275repeaterCreate(9, DevicesComponent_For_10_Template, 2, 3, "button", 6, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 7);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(12, "svg", 8);
    \u0275\u0275element(13, "circle", 9)(14, "path", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(15, "input", 11);
    \u0275\u0275listener("ngModelChange", function DevicesComponent_Template_input_ngModelChange_15_listener($event) {
      return ctx.searchQ.set($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 12);
    \u0275\u0275listener("click", function DevicesComponent_Template_button_click_16_listener() {
      return ctx.showModal.set(true);
    });
    \u0275\u0275text(17, "+ Add Device");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 13)(19, "div", 14)(20, "div", 15);
    \u0275\u0275text(21, "Normal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 16);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 17)(25, "div", 15);
    \u0275\u0275text(26, "Warning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 18);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 19)(30, "div", 15);
    \u0275\u0275text(31, "Critical");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 20);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 21)(35, "div", 15);
    \u0275\u0275text(36, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 22);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 23);
    \u0275\u0275repeaterCreate(40, DevicesComponent_For_41_Template, 20, 9, "div", 24, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(42, DevicesComponent_Conditional_42_Template, 38, 13, "div", 25);
    \u0275\u0275conditionalCreate(43, DevicesComponent_Conditional_43_Template, 52, 7, "div", 26);
    \u0275\u0275conditionalCreate(44, DevicesComponent_Conditional_44_Template, 2, 1, "div", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(8, _c0));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngModel", ctx.searchQ());
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx.svc.analytics().normal);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.svc.analytics().warning);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.svc.analytics().critical);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.svc.analytics().total);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.filtered());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.svc.selectedDevice() ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.showModal() ? 43 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.toastVis() ? 44 : -1);
  }
}, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, BadgeComponent], encapsulation: 2 });
var DevicesComponent = _DevicesComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DevicesComponent, [{
    type: Component,
    args: [{
      selector: "app-devices",
      standalone: true,
      imports: [CommonModule, FormsModule, BadgeComponent],
      template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Devices</div>
          <div class="page-subtitle">OLT & ODP Device Management</div>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <div class="flex gap-1 flex-wrap">
            @for (s of ['All','Normal','Warning','Critical']; track s) {
              <button class="filter-tab" [class.active]="filterStatus() === s"
                      (click)="filterStatus.set(s)">{{ s }}</button>
            }
          </div>
          <div style="position:relative">
            <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);
                       width:12px;height:12px;color:var(--text-muted);pointer-events:none"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input [ngModel]="searchQ()" (ngModelChange)="searchQ.set($event)" type="text" placeholder="Search..."
                   class="form-input pl-8 py-1.5 text-[11px]" style="width:150px"/>
          </div>
          <button class="btn btn-primary btn-xs" (click)="showModal.set(true)">+ Add Device</button>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="stat-card" style="--accent:var(--normal-text)">
          <div class="stat-lbl">Normal</div>
          <div class="stat-val" style="color:var(--normal-text)">{{ svc.analytics().normal }}</div>
        </div>
        <div class="stat-card" style="--accent:var(--warning-text)">
          <div class="stat-lbl">Warning</div>
          <div class="stat-val" style="color:var(--warning-text)">{{ svc.analytics().warning }}</div>
        </div>
        <div class="stat-card" style="--accent:var(--critical-text)">
          <div class="stat-lbl">Critical</div>
          <div class="stat-val" style="color:var(--critical-text)">{{ svc.analytics().critical }}</div>
        </div>
        <div class="stat-card" style="--accent:var(--accent-teal)">
          <div class="stat-lbl">Total</div>
          <div class="stat-val" style="color:var(--accent-teal)">{{ svc.analytics().total }}</div>
        </div>
      </div>

      <div class="grid gap-3" style="grid-template-columns:repeat(auto-fill,minmax(185px,1fr))">
        @for (d of filtered(); track d.id) {
          <div class="device-card" [class.selected]="svc.selectedDeviceId() === d.id"
               (click)="svc.selectDevice(d.id)">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold font-mono"
                    style="color:var(--text-primary)">{{ d.id }}</span>
              <app-badge [status]="d.status"/>
            </div>
            <div class="text-xs mb-2" style="color:var(--text-secondary)">{{ d.location }}</div>
            <div class="mb-2">
              <span class="text-xl font-bold"
                    [style.color]="getRxColor(d.rxPower)">{{ d.rxPower }}</span>
              <span class="text-xs ml-1" style="color:var(--text-muted)">dBm</span>
            </div>
            <div class="flex items-center justify-between mt-2">
              <span class="text-[10px] font-mono" style="color:var(--text-muted)">{{ d.type }}</span>
              <div class="flex gap-1">
                <button class="btn btn-xs" (click)="$event.stopPropagation()">\u{1F441}</button>
                <button class="btn btn-xs btn-danger"
                        (click)="$event.stopPropagation(); deleteDevice(d.id)">\u2715</button>
              </div>
            </div>
          </div>
        }
      </div>

      @if (svc.selectedDevice()) {
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">{{ svc.selectedDevice()!.id }} \u2014 Detail</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
                {{ svc.selectedDevice()!.location }}
              </div>
            </div>
            <div class="flex gap-2">
              <button class="btn btn-xs btn-danger"
                      (click)="deleteDevice(svc.selectedDevice()!.id)">Delete</button>
              <button class="btn btn-xs"
                      (click)="svc.selectDevice(svc.selectedDevice()!.id)">\u2715 Close</button>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div class="stat-card" style="--accent:var(--accent-teal)">
              <div class="stat-lbl">Rx Power</div>
              <div class="stat-val text-base"
                    [style.color]="getRxColor(svc.selectedDevice()!.rxPower)">
                {{ svc.selectedDevice()!.rxPower }} dBm
              </div>
            </div>
            <div class="stat-card" style="--accent:var(--normal-text)">
              <div class="stat-lbl">Tx Power</div>
              <div class="stat-val text-base">{{ svc.selectedDevice()!.txPower }} dBm</div>
            </div>
            <div class="stat-card" style="--accent:var(--accent-gold)">
              <div class="stat-lbl">Temperature</div>
              <div class="stat-val text-base"
                    [class.text-crit]="svc.selectedDevice()!.temperature >= 65"
                    [class.text-warn]="svc.selectedDevice()!.temperature >= 55">
                {{ svc.selectedDevice()!.temperature }}\xB0C
              </div>
            </div>
            <div class="stat-card" style="--accent:var(--accent-teal)">
              <div class="stat-lbl">ONUs</div>
              <div class="stat-val text-base" style="color:var(--accent-teal)">
                {{ svc.selectedDevice()!.onu }}
              </div>
            </div>
            <div class="stat-card" style="--accent:var(--normal-text)">
              <div class="stat-lbl">Uptime</div>
              <div class="stat-val" style="font-size:14px;padding-top:3px">
                {{ svc.selectedDevice()!.uptime }}
              </div>
            </div>
          </div>
        </div>
      }

      @if (showModal()) {
        <div class="modal-overlay" (click)="$event.target === $event.currentTarget && showModal.set(false)">
          <div class="modal-box">
            <div class="modal-title">Add New Device</div>
            <div class="grid grid-cols-2 gap-3">
              <div class="col-span-2 sm:col-span-1">
                <label class="form-label">Device ID</label>
                <input [(ngModel)]="form.id" class="form-input" placeholder="ODP-99"/>
              </div>
              <div class="col-span-2 sm:col-span-1">
                <label class="form-label">Location</label>
                <input [(ngModel)]="form.location" class="form-input" placeholder="Jakarta Selatan"/>
              </div>
              <div>
                <label class="form-label">Type</label>
                <select [(ngModel)]="form.type" class="form-input">
                  <option>OLT</option><option>ODP</option>
                </select>
              </div>
              <div>
                <label class="form-label">Area</label>
                <select [(ngModel)]="form.area" class="form-input">
                  <option>Jakarta</option><option>Bogor</option>
                  <option>Depok</option><option>Tangerang</option><option>Bekasi</option>
                </select>
              </div>
              <div>
                <label class="form-label">Rx Power (dBm)</label>
                <input [(ngModel)]="form.rxPower" type="number" step="0.1" class="form-input"/>
              </div>
              <div>
                <label class="form-label">Tx Power (dBm)</label>
                <input [(ngModel)]="form.txPower" type="number" step="0.1" class="form-input"/>
              </div>
              <div>
                <label class="form-label">Temperature (\xB0C)</label>
                <input [(ngModel)]="form.temperature" type="number" class="form-input"/>
              </div>
            </div>
            <div class="flex justify-end gap-2 mt-5">
              <button class="btn" (click)="showModal.set(false)">Cancel</button>
              <button class="btn btn-primary" (click)="addDevice()">Add Device</button>
            </div>
          </div>
        </div>
      }

      @if (toastVis()) {
        <div class="toast">{{ toast() }}</div>
      }
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DevicesComponent, { className: "DevicesComponent", filePath: "src/app/pages/devices/devices.component.ts", lineNumber: 190 });
})();
export {
  DevicesComponent
};
//# sourceMappingURL=chunk-ZLTO75GU.js.map
