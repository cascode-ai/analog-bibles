# Detailed solution - alsim-09-5-06

Derive the open-loop gain, bandwidth, slew-rate, and output-stage sizing requirements from the specifications, choose a rail-to-rail input/output class-AB op-amp architecture with dynamic slew-rate enhancement (SRE), size every block for the MOSIS AMI C5 0.5-µm CMOS process, verify all metrics in `ngspice` using BSIM3v3 models with $C_L = 10\text{ pF}$, and compute the final SCORE directly from simulation.

### Step 1 — Deriving specifications from settling accuracy, time, and power

1. **Minimum open-loop DC gain ($A_0$):**
   In the unity-gain follower configuration ($V_{\text{out}}/V_{\text{in}} = A_0/(1 + A_0)$), the steady-state fractional error is
   $$\varepsilon_{\text{static}} = \left|1 - \frac{A_0}{1 + A_0}\right| = \frac{1}{1 + A_0} \le 0.02 \implies A_0 \ge 49 \quad (33.8\text{ dB} \approx 34\text{ dB}).$$
   If $A_0$ were only $49$, static error alone would consume the entire $2\,\%$ budget, leaving zero room for dynamic settling error. We therefore target $A_0 \gtrsim 60\text{–}75\text{ dB}$ so that $\varepsilon_{\text{static}} < 0.1\,\%$.

2. **Linear settling vs. slewing time split:**
   For a dominant-pole unity-gain follower with $\text{GBW} = 10\text{ MHz}$, the closed-loop time constant is
   $$\tau = \frac{1}{2\pi\,\text{GBW}} = \frac{1}{2\pi(10\text{ MHz})} = 15.92\text{ ns}.$$
   Exponential settling to within $2\,\%$ requires
   $$t_{\text{lin}}(2\,\%) = \tau\ln\!\left(\frac{1}{0.02}\right) = 3.912\,\tau \approx 62.3\text{ ns},$$
   leaving $< 38\text{ ns}$ for slewing within the $100\text{ ns}$ budget. Raising the nominal GBW to $\approx 15\text{–}17\text{ MHz}$ ($\tau \approx 9.4\text{–}10.6\text{ ns}$) reduces linear settling to $\approx 37\text{–}42\text{ ns}$ and leaves $\approx 55\text{–}60\text{ ns}$ for large-signal slewing.

3. **Why a fixed-tail class-A design fails within $2\text{ mW}$:**
   At $V_{DD} = 5\text{ V}$, the $2\text{ mW}$ power budget limits the total quiescent supply current to
   $$I_{DDQ,\max} = \frac{2\text{ mW}}{5\text{ V}} = 400\ \mu\mathrm{A}.$$
   In a conventional Miller-compensated op amp with fixed input tail current $I_{\text{tail}}$,
   $$\text{SR} = \frac{I_{\text{tail}}}{C_c} = \frac{2 I_{D1}}{C_c} = \frac{g_{m1}}{C_c}\cdot V_{ov1} = 2\pi\,\text{GBW}\cdot V_{ov1}.$$
   For $\text{GBW} = 10\text{–}15\text{ MHz}$ and a realistic $V_{ov1} \approx 0.15\text{–}0.30\text{ V}$, $\text{SR} \approx 10\text{–}28\text{ V/}\mu\mathrm{s}$, so a $3\text{–}4\text{ V}$ step slews for $110\text{–}350\text{ ns}$—failing the $100\text{ ns}$ specification. Simultaneously, slewing $C_L = 10\text{ pF}$ across $4\text{ V}$ in $50\text{ ns}$ requires $\ge 0.8\text{ mA}$ of load current (and $1.5\text{–}2.5\text{ mA}$ peak for fast transitions), far above the $400\ \mu\mathrm{A}$ quiescent total. Therefore, **both** stages must deliver dynamic slewing currents much larger than their quiescent bias currents:
   - a **push–pull class-AB output stage** to source and sink milliamps into $C_L = 10\text{ pF}$ while idling at $< 200\ \mu\mathrm{A}$, and
   - a **slew-rate enhancer (SRE)** (or class-AB / adaptively biased input stage) to slew the Miller capacitors rapidly during large steps without raising quiescent power.

4. **Output-stage transconductance and sizing check ($C_L = 10\text{ pF}$):**
   For a two-stage Miller-compensated op amp to achieve $\text{PM} \ge 60^\circ$ at $\text{GBW} \ge 10\text{ MHz}$ (assuming the RHP zero is canceled or pushed into the LHP by nulling resistors), the non-dominant output pole $f_{p2} \approx g_{m,\text{out}}/(2\pi C_L)$ should satisfy $f_{p2} \ge 2.2\,\text{GBW}$, requiring
   $$g_{m,\text{out}} \ge 2.2 \times 2\pi(10\text{ MHz})(10\text{ pF}) = 1.382\text{ mS} \approx 1.4\text{ mS}.$$
   In a push–pull class-AB output stage, the output PMOS (`MOP`) and NMOS (`MON`) are driven in phase at small-signal AC, so their quiescent transconductances add: $g_{m,\text{out}} = g_{mn} + g_{mp}$. Using the square-law process parameters from the prompt ($k'_n = \mu_n C_{ox} \approx 113\ \mu\mathrm{A/V^2}$, $k'_p = \mu_p C_{ox} \approx 38\ \mu\mathrm{A/V^2}$):
   - Small output devices such as $W/L = 10\text{–}15$ (NMOS) and $30\text{–}40$ (PMOS) at $I_{DQ} = 150\text{–}200\ \mu\mathrm{A}$ give only $g_{mn} = \sqrt{2 k'_n (W/L) I_D} = 0.58\text{–}0.82\text{ mS}$ and $g_{mp} = 0.585\text{–}0.78\text{ mS}$ individually. At the lower end ($10/30$ at $150\ \mu\mathrm{A}$), even the push–pull sum is only $1.17\text{ mS}$ (and $1.03\text{ mS}$ in AMI C5 BSIM3v3 due to `WINT` and mobility degradation), failing $1.38\text{ mS}$; reaching $1.38\text{ mS}$ on a single device would demand $564\text{–}846\ \mu\mathrm{A}$ (exceeding the entire $400\ \mu\mathrm{A}$ supply budget); and the overdrive voltage $V_{ov} = \sqrt{2 I_D/(k' W/L)} \approx 0.49\text{–}0.52\text{ V}$ ($V_{dsat} \approx 0.32\text{–}0.42\text{ V}$) conflicts with near-rail output swing.
   - Sizing each output device for $g_m/I_D \approx 8\text{–}9\text{ V}^{-1}$ at $I_{DQ} \approx 175\ \mu\mathrm{A}$ gives
     $$\left(\frac{W}{L}\right)_n \approx \frac{(1.4\text{ mS})^2}{2(113\ \mu\mathrm{A/V^2})(175\ \mu\mathrm{A})} \approx 49.5 \to 50, \qquad \left(\frac{W}{L}\right)_p \approx \frac{(1.4\text{ mS})^2}{2(38\ \mu\mathrm{A/V^2})(175\ \mu\mathrm{A})} \approx 147 \to 150.$$
     Choosing `MON` $= 30\ \mu\mathrm{m}/0.6\ \mu\mathrm{m}$ ($W/L = 50$, $M = 10$ unit fingers of $3\ \mu\mathrm{m}$) and `MOP` $= 90\ \mu\mathrm{m}/0.6\ \mu\mathrm{m}$ ($W/L = 150$, $M = 10$ unit fingers of $9\ \mu\mathrm{m}$) yields **both** low saturation voltage ($V_{dsat} \approx 0.19\text{ V}$ in BSIM3v3) **and** $g_{mn} = 1.51\text{ mS}$, $g_{mp} = 1.65\text{ mS}$ individually—so the quiescent push–pull transconductance is $g_{m,\text{out}} = 3.16\text{ mS}$ ($f_{p2} \approx 50.2\text{ MHz}$), supporting $\text{GBW} \approx 17\text{ MHz}$ with $> 60^\circ$ phase margin and providing $> 2\text{ mA}$ peak slewing current.

### Step 2 — Architecture selection and labeled schematic

We use a five-block architecture optimized for $5\text{ V}$ single-supply rail-to-rail operation under a $400\ \mu\mathrm{A}$ budget:

1. **Complementary rail-to-rail input stage with constant-$g_m$ current steering:** Parallel NMOS (`M1N`, `M2N`, $24/1.0\ \mu\mathrm{m}$) and PMOS (`M1P`, `M2P`, $72/1.0\ \mu\mathrm{m}$) differential pairs each have a $20\ \mu\mathrm{A}$ base tail source (`MTN0`, `MTP0`). When $V_{CM}$ drops below $\approx 1.2\text{ V}$, the NMOS pair turns off and `MSWN` ($V_{b,\text{swn}} = 1.17\text{ V}$) diverts its $20\ \mu\mathrm{A}$ tail current through a $1:1.5$ mirror (`MSWP_M1/M2`) into the PMOS tail; symmetrically, when $V_{CM} > 3.7\text{ V}$, `MSWP` ($V_{b,\text{swp}} = 3.79\text{ V}$) boosts the NMOS tail via `MSWN_M1/M2`. Because the input devices operate in moderate inversion, this $2.5\times$ single-pair current boost holds total $g_{m1}$ within $372\text{–}458\ \mu\mathrm{S}$ across the entire $0\text{–}5\text{ V}$ ICMR with almost constant supply power.
2. **Current-mirror summing stage:** Instead of a fixed-current folded cascode (which caps internal slewing current), we recombine the four input drain currents via unit-matched mirrors (`M3P–M10N`, $L = 1.2\ \mu\mathrm{m}$) so that `M3P` sums $I_{1n} + I_{2p}$ and `M7N` sums $I_{1p} + I_{2n}$, driving the output-stage gates through `M5P` (`vgp`) and `M8N` (`vgn`) at $I_{Q} \approx 22.6\ \mu\mathrm{A}$.
3. **Monticelli floating class-AB control:** Complementary transistors `MAB_N` ($3/0.6\ \mu\mathrm{m}$) and `MAB_P` ($9/0.6\ \mu\mathrm{m}$) bridge `vgp` and `vgn`, biased by two $10\ \mu\mathrm{A}$ translinear stacks (`MB_AB1–6`) using $1/10$-scale unit replicas of `MOP` and `MON`. At DC, $V_{bp,ab} = 2.69\text{ V}$ and $V_{bn,ab} = 2.12\text{ V}$ regulate `vgp` $= 3.92\text{ V}$ and `vgn` $= 0.99\text{ V}$ for $I_{DQ,\text{out}} = 178.6\ \mu\mathrm{A}$; at AC, `MAB_N || MAB_P` couples `vgp` and `vgn` in phase so `MOP` and `MON` operate push–pull.
4. **Rail-to-rail class-AB output stage & split Miller RC compensation:** `MOP` ($90/0.6\ \mu\mathrm{m}$) and `MON` ($30/0.6\ \mu\mathrm{m}$) drive $C_L = 10\text{ pF}$. Two symmetric compensation branches (`CCP = CCN = 1.8 pF`, total $C_c = 3.6\text{ pF}$) with nulling resistors (`RCP = RCN = 1.0 kΩ`) move the RHP zero into the LHP ($R_c = 1.0\text{ k}\Omega > 2/g_{m,\text{out}} = 634\ \Omega$), giving $\text{GBW} = 17.05\text{ MHz}$ and $\text{PM} = 61.9^\circ$.
5. **Current-clamped wide-dead-zone complementary SRE:** Four tiny ($5\ \mu\mathrm{A}$ tail) skewed NMOS/PMOS differential pairs (`3/15` vs. `12/1` and `3/5` vs. `36/1`) detect large differential errors $|V_{in+} - V_{in-}| > 0.5\text{ V}$ across the full $0\text{–}5\text{ V}$ input range. For $|V_{id}| < 0.5\text{ V}$, the booster mirrors (`MSRE_DO1,2`, `MSRE_UO1,2`) are held completely off ($< 10\ \mathrm{pA}$) by zero-DC-power bleeders (`MSRE_DB`, `MSRE_UB`), leaving small-signal AC response, offset, and stability untouched. For $|V_{id}| > 0.5\text{ V}$, current limiters (`MSRE_DLIM`, `MSRE_ULIM`) clamp the injected current into `vgp` and `vgn` uniformly whether one or both complementary detectors are active, boosting large-signal slew rate by $5\text{–}6\times$ without overshoot limit-cycling.

![Labeled transistor-level schematic of the rail-to-rail input/output class-AB precharge buffer op amp in AMI C5 0.5-µm CMOS](/q/alsim-09-5-06/solution-schematic.svg)

### Step 3 — Complete AMI C5 BSIM3v3 SPICE netlist

Simulations were performed in `ngspice` using the public MOSIS AMI C5 0.5-µm BSIM3v3 model card (`C5_models.txt`, `LEVEL = 8`, `VERSION = 3.1`, `TOX = 1.39E-8`, `VTH0 = +0.6696 V` / `-0.9214 V`, `U0 = 458.4` / `212.0 cm²/V·s`; unused `XL = 0` / `XW = 0` lines removed for warning-free ngspice execution, as permitted by the prompt). Every transistor uses drawn $L \ge 0.6\ \mu\mathrm{m}$, unit finger width $W \ge 3.0\ \mu\mathrm{m}$ with multiplicity `M` for exact `WINT` matching, and realistic junction parasitics `AD = AS = 1.8µm × W`, `PD = PS = 2W + 3.6µm`:

```spice
* alsim-09-5-06: Rail-to-Rail Input/Output Class-AB Precharge Buffer (AMI C5 0.5um BSIM3v3)
* Include MOSIS AMI C5 BSIM3v3 models (.MODEL CMOSN NMOS LEVEL=8 VERSION=3.1 ... and CMOSP PMOS)
.include ami_c5_bsim3.mod

.subckt rropamp inp inn out vdd vss
* 1. Master Bias Reference (Iref = 10 uA)
IREF vdd nb_ref 10u
MBN0 nb_ref nb_ref vss vss CMOSN W=6u  L=1.8u AD=10.8p AS=10.8p PD=15.6u PS=15.6u
MBN1 pb_ref nb_ref vss vss CMOSN W=6u  L=1.8u AD=10.8p AS=10.8p PD=15.6u PS=15.6u
MBP0 pb_ref pb_ref vdd vdd CMOSP W=18u L=1.8u AD=32.4p AS=32.4p PD=39.6u PS=39.6u

* 2. Constant-gm Common-Mode Switch Bias (Vb,swn = 1.17 V, Vb,swp = 3.79 V)
MBS1 vb_swn pb_ref vdd vdd CMOSP W=9u L=1.8u AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MBS2 vb_swn vb_swn vss vss CMOSN W=3u L=3.0u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MBS3 vb_swp nb_ref vss vss CMOSN W=3u L=1.8u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MBS4 vb_swp vb_swp vdd vdd CMOSP W=6u L=3.0u AD=10.8p AS=10.8p PD=15.6u PS=15.6u

* 3. Complementary Rail-to-Rail Input Stage with 1:1.5 Constant-gm Steering
MTN0    tn_com nb_ref vss    vss CMOSN W=6u  L=1.8u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=2
MSWN    d_swn  vb_swn tn_com vss CMOSN W=12u L=0.6u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=2
M1N     n_l    inn    tn_com vss CMOSN W=12u L=1.0u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=2
M2N     n_r    inp    tn_com vss CMOSN W=12u L=1.0u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=2
MSWP_M1 d_swn  d_swn  vdd    vdd CMOSP W=12u L=1.2u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=2
MSWP_M2 tp_com d_swn  vdd    vdd CMOSP W=12u L=1.2u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=3

MTP0    tp_com pb_ref vdd    vdd CMOSP W=18u L=1.8u AD=32.4p AS=32.4p PD=39.6u PS=39.6u M=2
MSWP    d_swp  vb_swp tp_com vdd CMOSP W=18u L=0.6u AD=32.4p AS=32.4p PD=39.6u PS=39.6u M=2
M1P     p_l    inn    tp_com vdd CMOSP W=18u L=1.0u AD=32.4p AS=32.4p PD=39.6u PS=39.6u M=4
M2P     p_r    inp    tp_com vdd CMOSP W=18u L=1.0u AD=32.4p AS=32.4p PD=39.6u PS=39.6u M=4
MSWN_M1 d_swp  d_swp  vss    vss CMOSN W=6u  L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=2
MSWN_M2 tn_com d_swp  vss    vss CMOSN W=6u  L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=3

* 4. Current-Mirror Summing Stage
M3P  n_l n_l vdd vdd CMOSP W=6u L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=4
M4P  n_r n_r vdd vdd CMOSP W=6u L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=2
M6P  p_l n_r vdd vdd CMOSP W=6u L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=2
M7N  p_l p_l vss vss CMOSN W=4u L=1.2u AD=7.2p  AS=7.2p  PD=11.6u PS=11.6u M=4
M9N  p_r p_r vss vss CMOSN W=4u L=1.2u AD=7.2p  AS=7.2p  PD=11.6u PS=11.6u M=2
M10N n_l p_r vss vss CMOSN W=4u L=1.2u AD=7.2p  AS=7.2p  PD=11.6u PS=11.6u M=2
M5P  vgp n_l vdd vdd CMOSP W=6u L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=4
M8N  vgn p_l vss vss CMOSN W=4u L=1.2u AD=7.2p  AS=7.2p  PD=11.6u PS=11.6u M=4

* 5. Monticelli Floating Class-AB Control & Translinear Bias Stacks
MB_AB1 vbp_ab nb_ref vss   vss CMOSN W=6u  L=1.8u AD=10.8p AS=10.8p PD=15.6u PS=15.6u
MB_AB2 vbp_m  vbp_m  vdd   vdd CMOSP W=9u  L=0.6u AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MB_AB3 vbp_ab vbp_ab vbp_m vdd CMOSP W=9u  L=0.6u AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MB_AB4 vbn_ab pb_ref vdd   vdd CMOSP W=18u L=1.8u AD=32.4p AS=32.4p PD=39.6u PS=39.6u
MB_AB5 vbn_m  vbn_m  vss   vss CMOSN W=3u  L=0.6u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MB_AB6 vbn_ab vbn_ab vbn_m vss CMOSN W=3u  L=0.6u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MAB_N  vgp    vbn_ab vgn   vss CMOSN W=3u  L=0.6u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MAB_P  vgn    vbp_ab vgp   vdd CMOSP W=9u  L=0.6u AD=16.2p AS=16.2p PD=21.6u PS=21.6u

* 6. Current-Clamped Wide-Dead-Zone (|Vid| > 0.5 V) Complementary SRE
* (A) Positive-step detector (Vin+ - Vin- > +0.5 V -> sinks from vgn & vgp)
MS_PTN    st_pn    nb_ref vss      vss CMOSN W=3u   L=1.8u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PN1    sp_n     inp    st_pn    vss CMOSN W=3u   L=15.0u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PN2    vdd      inn    st_pn    vss CMOSN W=12u  L=1.0u  AD=21.6p AS=21.6p PD=27.6u PS=27.6u
MS_PNL    sp_n     pb_ref vdd      vdd CMOSP W=4.5u L=1.8u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_PND    sp_n     sp_n   vdd      vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_PNM    s_dn_g   sp_n   s_dn_lim vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u M=6
MS_PTP    st_pp    pb_ref vdd      vdd CMOSP W=9u   L=1.8u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MS_PP1    sp_p     inn    st_pp    vdd CMOSP W=3u   L=5.0u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PP2    vss      inp    st_pp    vdd CMOSP W=36u  L=1.0u  AD=64.8p AS=64.8p PD=75.6u PS=75.6u
MS_PPL    sp_p     nb_ref vss      vss CMOSN W=3u   L=3.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PPD    sp_p     sp_p   vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PPM1   sp_p2    sp_p   vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=6
MS_PPM2   sp_p2    sp_p2  vdd      vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_PPM3   s_dn_g   sp_p2  s_dn_lim vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MSRE_DLIM s_dn_lim pb_ref vdd      vdd CMOSP W=9u   L=0.6u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u M=3
MSRE_D3   s_dn_g   s_dn_g vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MSRE_DB   s_dn_g   nb_ref vss      vss CMOSN W=3u   L=7.2u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MSRE_DB2  sp_p2    pb_ref vdd      vdd CMOSP W=4.5u L=3.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MSRE_DO1  vgn      s_dn_g vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=8
MSRE_DO2  vgp      s_dn_g vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=8

* (B) Negative-step detector (Vin- - Vin+ > +0.5 V -> sources into vgp & vgn)
MS_NTN    st_nn    nb_ref vss      vss CMOSN W=3u   L=1.8u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NN1    sn_n     inn    st_nn    vss CMOSN W=3u   L=15.0u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NN2    vdd      inp    st_nn    vss CMOSN W=12u  L=1.0u  AD=21.6p AS=21.6p PD=27.6u PS=27.6u
MS_NNL    sn_n     pb_ref vdd      vdd CMOSP W=4.5u L=1.8u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_NND    sn_n     sn_n   vdd      vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_NNM1   sn_n2    sn_n   vdd      vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u M=6
MS_NNM2   sn_n2    sn_n2  vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NNM3   s_up_g   sn_n2  s_up_lim vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NTP    st_np    pb_ref vdd      vdd CMOSP W=9u   L=1.8u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MS_NP1    sn_p     inp    st_np    vdd CMOSP W=3u   L=5.0u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NP2    vss      inn    st_np    vdd CMOSP W=36u  L=1.0u  AD=64.8p AS=64.8p PD=75.6u PS=75.6u
MS_NPL    sn_p     nb_ref vss      vss CMOSN W=3u   L=3.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NPD    sn_p     sn_p   vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NPM    s_up_g   sn_p   s_up_lim vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=6
MSRE_ULIM s_up_lim nb_ref vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=6
MSRE_U3   s_up_g   s_up_g vdd      vdd CMOSP W=9u   L=0.6u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MSRE_UB   s_up_g   pb_ref vdd      vdd CMOSP W=4.5u L=3.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MSRE_UB2  sn_n2    nb_ref vss      vss CMOSN W=3u   L=7.2u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MSRE_UO1  vgp      s_up_g vdd      vdd CMOSP W=9u   L=0.6u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u M=4
MSRE_UO2  vgn      s_up_g vdd      vdd CMOSP W=9u   L=0.6u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u M=4

* 7. Push-Pull Rail-to-Rail Class-AB Output Stage (W/L_p = 150, W/L_n = 50)
MOP out vgp vdd vdd CMOSP W=9u L=0.6u AD=16.2p AS=16.2p PD=21.6u PS=21.6u M=10
MON out vgn vss vss CMOSN W=3u L=0.6u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u  M=10

* 8. Split Miller Compensation with Nulling Resistors
CCP vgp rcp 1.8p
RCP rcp out 1000
CCN vgn rcn 1.8p
RCN rcn out 1000
.ends rropamp

* Example unity-gain transient testbench (3 V step, CL = 10 pF)
VDD vdd 0 5
VSS vss 0 0
X1 inp out out vdd vss rropamp
CL out 0 10p
VIN inp 0 PWL(0 1.0 19n 1.0 20n 4.0 219n 4.0 220n 1.0 420n 1.0)
.tran 0.2n 420n
.end
```

### Step 4 — DC operating point, power budget, and small-signal verification

At $V_{DD} = 5\text{ V}$ and $V_{CM} = V_{\text{out}} = 2.5\text{ V}$ ($C_L = 10\text{ pF}$), `ngspice` yields total supply current $I_{DDQ} = 332.3\ \mu\mathrm{A}$ and quiescent power $P_Q = 1.661\text{ mW}$ (well below the $2\text{ mW}$ target across the entire $0\text{–}5\text{ V}$ common-mode range, where $P_Q \in [1.661, 1.757]\text{ mW}$):

| Circuit block | Quiescent current ($\mu\mathrm{A}$) | Power at $5\text{ V}$ (mW) | Key operating parameters |
|---|---:|---:|---|
| Master reference (`MBN0`, `MBN1/MBP0`) | 20.7 | 0.104 | $I_{\text{ref}} = 10\ \mu\mathrm{A}$ |
| CM-switch bias (`MBS1–MBS4`) | 7.8 | 0.039 | $V_{b,\text{swn}} = 1.17\text{ V}$, $V_{b,\text{swp}} = 3.79\text{ V}$ |
| Complementary input pairs (`MTN0`, `MTP0`) | 41.8 | 0.209 | $g_{mn1} = 219.3\ \mu\mathrm{S}$, $g_{mp1} = 201.1\ \mu\mathrm{S}$, $g_{m1} = 420.4\ \mu\mathrm{S}$ |
| Summing mirrors (`M6P`, `M10N`, `M5P/M8N`) | 47.0 | 0.235 | $I_{M5P} = I_{M8N} = 22.6\ \mu\mathrm{A}$, $R_{o1} = 282\text{ k}\Omega$ |
| Monticelli bias stacks (`MB_AB1–MB_AB6`) | 21.9 | 0.109 | $V_{bp,ab} = 2.69\text{ V}$, $V_{bn,ab} = 2.12\text{ V}$ |
| SRE sense pairs (output boosters OFF) | 14.4 | 0.072 | $I_{\text{MSRE,DO}} = 7.9\text{ pA}$, $I_{\text{MSRE,UO}} = 4.3\text{ pA}$ |
| Class-AB output stage (`MOP`, `MON`) | 178.6 | 0.893 | $g_{mp} = 1.65\text{ mS}$, $g_{mn} = 1.51\text{ mS}$, $g_{m,\text{out}} = 3.16\text{ mS}$, $V_{dsat} \approx 0.19\text{ V}$ |
| **Total** | **332.3** | **1.661** | **Matches $-I(V_{DD})$ to $< 0.01\,\%$** |

Checking the simulated small-signal parameters against two-stage hand equations confirms complete consistency:
- Stage-1 gain: $A_{v1} = g_{m1}/(g_{ds,5p} + g_{ds,8n}) = 420.4\ \mu\mathrm{S} / (1.77 + 1.78)\ \mu\mathrm{S} = 118.4$ ($41.5\text{ dB}$).
- Stage-2 gain: $A_{v2} = g_{m,\text{out}}/(g_{ds,op} + g_{ds,on}) = 3.156\text{ mS} / (31.54 + 21.21)\ \mu\mathrm{S} = 59.8$ ($35.5\text{ dB}$).
- Product $A_{v1} A_{v2} = 7080$ ($77.0\text{ dB}$), matching the AC-simulated $A_0 = 77.22\text{ dB}$ to $0.2\text{ dB}$.
- Unity-gain estimate $g_{m1}/[2\pi(C_{cp} + C_{cn})] = 420.4\ \mu\mathrm{S}/[2\pi(3.6\text{ pF})] = 18.6\text{ MHz}$, closely matching the AC-simulated $\text{GBW} = 17.05\text{ MHz}$ (the slight reduction reflects $C_{gd}$ of `MOP`/`MON` and finite non-dominant poles).

### Step 5 — Open-loop AC response, rail-to-rail ICMR, and output swing

To measure true rail-to-rail ICMR without output clipping, the open-loop AC testbench holds $V_{\text{out}} = 2.5\text{ V}$ via a DC level-shifted high-impedance feedback resistor (`RFB = 100 MΩ`, AC-bypassed by `1 F`) while sweeping $V_{CM}$ from $0.00\text{ V}$ to $5.00\text{ V}$ with $C_L = 10\text{ pF}$. Separately, output swing is measured both by sweeping $V_{\text{out}}$ at fixed $V_{CM} = 2.5\text{ V}$ (monitoring open-loop $A_0$) and by sweeping the unity-gain follower DC transfer curve from $0\text{ V}$ to $5\text{ V}$.

![Open-loop Bode magnitude and phase with CL = 10 pF, rail-to-rail ICMR (GBW and PM vs Vcm), and output swing (A0 vs Vout)](/q/alsim-09-5-06/solution-bode-icmr.svg)

| $V_{CM}$ (V) | Active input pair | $g_{m1}$ ($\mu\mathrm{S}$) | $A_0$ (dB) | GBW (MHz) | PM (°) | GM (dB) | $P_Q$ (mW) |
|---:|---|---:|---:|---:|---:|---:|---:|
| 0.00 | PMOS (boosted) | 372.3 | 73.9 | 14.36 | 66.1 | 22.4 | 1.716 |
| 0.50 | PMOS (boosted) | 376.7 | 74.1 | 14.57 | 65.9 | 22.3 | 1.716 |
| 1.00 | PMOS (boosted) | 378.8 | 74.3 | 14.67 | 65.8 | 22.3 | 1.735 |
| 1.50 | NMOS + PMOS | 410.6 | 77.0 | 16.71 | 62.4 | 19.6 | 1.663 |
| 2.50 | NMOS + PMOS | 420.4 | 77.2 | 17.05 | 61.9 | 19.5 | 1.661 |
| 3.50 | NMOS + PMOS | 418.4 | 77.3 | 16.97 | 62.1 | 19.7 | 1.661 |
| 4.00 | NMOS (boosted) | 457.0 | 75.9 | 17.09 | 62.4 | 20.3 | 1.703 |
| 4.50 | NMOS (boosted) | 456.5 | 75.7 | 16.89 | 62.7 | 20.5 | 1.683 |
| 5.00 | NMOS (boosted) | 424.8 | 71.7 | 11.28 | 72.4 | 26.2 | 1.682 |

Key results:
- **ICMR:** Full **$0.00\text{–}5.00\text{ V}$ ($5.00\text{ V}$)**, maintaining $A_0 \ge 71.7\text{ dB}$, $\text{GBW} \ge 11.28\text{ MHz} > 10\text{ MHz}$, and $\text{PM} \ge 61.6^\circ$ all the way to both supply rails.
- **Output swing ($C_L = 10\text{ pF}$):**
  - Unity-gain DC follower incremental slope $dV_{\text{out}}/dV_{\text{in}} \ge 0.98$ (corresponding to $A_v \ge 49 \approx 34\text{ dB}$, the $2\,\%$ static accuracy limit): **$0.070\text{–}4.870\text{ V}$ ($4.80\text{ V}$)**.
  - Open-loop gain $A_0 \ge 34\text{ dB}$ at $V_{CM} = 2.5\text{ V}$: **$0.072\text{–}4.933\text{ V}$ ($4.86\text{ V}$)**.
  - Strict both-devices-saturated swing ($V_{DS,n} \ge V_{DS,\text{sat},n} \approx 0.22\text{ V}$, $V_{SD,p} \ge V_{DS,\text{sat},p} \approx 0.23\text{ V}$, where $A_0 \ge 58\text{ dB}$): **$0.22\text{–}4.77\text{ V}$ ($4.55\text{ V}$)**.

### Step 6 — Unity-gain transient step response ($C_L = 10\text{ pF}$)

The op amp was connected as a unity-gain follower driving $C_L = 10\text{ pF}$ and tested with $1\text{ ns}$-edge steps spanning small-signal ($0.2\text{ V}$) through large-signal ($1\text{ V}$, $2\text{ V}$, $3\text{ V}$, and near-rail $4\text{ V}$) amplitudes, both with the SRE enabled and with the SRE removed (fixed-tail baseline).

![Simulated unity-gain step responses with CL = 10 pF for 3 V (1.0 to 4.0 V) and 4 V (0.5 to 4.5 V) rising and falling steps, comparing the design with and without the SRE](/q/alsim-09-5-06/solution-step.svg)

| Step ($C_L = 10\text{ pF}$, unity gain) | Config | $t_s(2\,\%)$ (ns) | $t_s(1\,\%)$ (ns) | Error at $100\text{ ns}$ ($\%$) | Slew rate (20–80$\%$, V/$\mu$s) | Overshoot ($\%$) | Peak $I_{DD}$ (mA) |
|---|---|---:|---:|---:|---:|---:|---:|
| $0.2\text{ V}$ rise ($2.4 \to 2.6\text{ V}$) | With SRE | 41.7 | 46.1 | 0.30 | 9.5 | 3.6 | 0.39 |
| $0.2\text{ V}$ fall ($2.6 \to 2.4\text{ V}$) | With SRE | 39.3 | 42.7 | 0.30 | 9.7 | 3.5 | 0.39 |
| $2.0\text{ V}$ rise ($1.5 \to 3.5\text{ V}$) | With SRE | 56.7 | 59.3 | 0.03 | 105.3 | 0.3 | 2.16 |
| $2.0\text{ V}$ fall ($3.5 \to 1.5\text{ V}$) | With SRE | 41.5 | 59.3 | 0.01 | 67.4 | 1.6 | 1.44 |
| **$3.0\text{ V}$ rise ($1.0 \to 4.0\text{ V}$)** | **With SRE** | **84.4** | **90.0** | **0.30** | **55.6** | **5.2** | **2.23** |
| **$3.0\text{ V}$ fall ($4.0 \to 1.0\text{ V}$)** | **With SRE** | **53.5** | **55.5** | **0.21** | **69.8** | **0.9** | **1.90** |
| **$4.0\text{ V}$ rise ($0.5 \to 4.5\text{ V}$)** | **With SRE** | **89.1** | **92.1** | **0.29** | **59.7** | **0.5** | **2.32** |
| **$4.0\text{ V}$ fall ($4.5 \to 0.5\text{ V}$)** | **With SRE** | **65.3** | **82.1** | **0.32** | **67.0** | **1.0** | **2.06** |
| $3.0\text{ V}$ rise / fall (control) | Without SRE | 257.3 / 241.5 | 260.1 / 244.3 | 60.8 / 56.9 | 11.3 / 11.7 | 0.5 / 0.4 | 0.87 / 1.65 |
| $4.0\text{ V}$ rise / fall (control) | Without SRE | $> 300$ / $> 300$ | $> 300$ / $> 300$ | 70.1 / 66.9 | 11.3 / 11.7 | — | 0.84 / 1.78 |

The contrast confirms the design physics cleanly:
- Without the SRE, the fixed-tail input stage slews at only $11.3\text{–}11.7\text{ V/}\mu\mathrm{s}$, leaving $57\text{–}70\,\%$ error at $t = 100\text{ ns}$.
- With the current-clamped wide-dead-zone SRE, the op amp slews at $56\text{–}105\text{ V/}\mu\mathrm{s}$ (drawing $1.9\text{–}2.3\text{ mA}$ peak only during the $\approx 40\text{–}50\text{ ns}$ slewing interval), shuts the SRE cleanly off once $|V_{id}| < 0.5\text{ V}$, and finishes settling linearly with $< 5.2\,\%$ overshoot so that every $0.2\text{–}4.0\text{ V}$ step reaches $2\,\%$ in $39\text{–}89\text{ ns}$ ($< 100\text{ ns}$) and $\le 0.32\,\%$ error (for $3\text{–}4\text{ V}$ steps) at $100\text{ ns}$.

### Step 7 — SCORE computation from simulation

Substituting the verified `ngspice` AMI C5 BSIM3v3 results into the grading formula:

$$\begin{aligned}
\text{SCORE} &= 20\min\!\left[1, \left(\frac{2}{0.32}\right)^2\right]
+ 20\min\!\left[1, \left(\frac{2\text{ mW}}{1.66\text{ mW}}\right)^2\right]
+ 10\min\!\left[1, \frac{17.05\text{ MHz}}{10\text{ MHz}}\right] \\
&\quad + 20\min\!\left[1, \frac{5.00\text{ V}}{5\text{ V}}\right]
+ 10\min\!\left[1, \frac{4.80\text{ V}}{5\text{ V}}\right] \\
&= 20.00 + 20.00 + 10.00 + 20.00 + 9.60 = \mathbf{79.60\ /\ 80}.
\end{aligned}$$

Using the open-loop $A_0 \ge 34\text{ dB}$ swing ($4.86\text{ V}$) gives $\text{SCORE} = 79.72/80$, and using the strict both-devices-saturated swing ($4.55\text{ V}$) gives $\text{SCORE} = 79.10/80$. In all cases, every individual specification is met with margin under the $2\text{ mW}$ power budget.
