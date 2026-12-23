# Detailed solution - grsim-09-18

In a single-pole two-stage op amp, the unity-gain frequency is $\omega_u=G_{m1}/C$ and the slew rate is $\mathrm{SR}=I_{EE}/C$, so $\mathrm{SR}=\omega_u\,(I_{EE}/G_{m1})$. Emitter degeneration lowers $G_{m1}$ without changing $I_{EE}$; keeping $\omega_u$ fixed then requires a proportionally smaller $C$, and the slew rate rises by the same factor. Below we compute the degenerated transconductance, the new compensation capacitor, and the new slew rate using unrounded intermediate values, then verify both $f_u$ and the large-step slew rate in ngspice.

### Step 1 — Original design

Neglecting base currents, each input $pnp$ transistor carries $|I_{C1}|=|I_{C2}|=I_{EE}/2=10\ \mu\mathrm{A}$, so

$$
g_{m1}=\frac{|I_{C1}|}{V_T}=\frac{10\ \mu\mathrm{A}}{26\ \mathrm{mV}}=0.3846\ \mathrm{mA/V}\approx 0.385\ \mathrm{mA/V}.
$$

With the $Q_3$–$Q_4$ current-mirror load, the two halves of the differential pair add at node $X$ (base of $Q_5$), giving $G_{m1}=g_{m1}$. With the $C=10\ \mathrm{pF}$ Miller capacitor around the inverting second stage ($Q_5$ emitter follower and $Q_6$ common-emitter stage),

$$
\omega_u=\frac{g_{m1}}{C}=\frac{0.3846\ \mathrm{mA/V}}{10\ \mathrm{pF}}=3.846\times10^{7}\ \mathrm{rad/s}\approx 3.85\times10^{7}\ \mathrm{rad/s}\quad(f_u=6.12\ \mathrm{MHz}\approx 6.1\ \mathrm{MHz}),
$$

$$
\mathrm{SR}=\frac{I_{EE}}{C}=\frac{20\ \mu\mathrm{A}}{10\ \mathrm{pF}}=2\ \mathrm{V/\mu s}.
$$

### Step 2 — Transconductance with 10-kΩ emitter resistors

Inserting a matched resistor $R_E=10\ \mathrm{k\Omega}$ in each emitter shifts the common emitter node upward by $I_{EE}R_E/2=0.1\ \mathrm{V}$ without changing the bias currents or mirror balance. For a differential input $v_{id}$, the common emitter node is an ac ground, and $R_E$ adds in series with the intrinsic emitter resistance $1/g_{m1}$ (base currents neglected), so each half carries $i_c=(v_{id}/2)/(1/g_{m1}+R_E)$:

$$
1+g_{m1}R_E=1+\frac{10\ \mu\mathrm{A}}{26\ \mathrm{mV}}(10\ \mathrm{k\Omega})=1+\frac{50}{13}=\frac{63}{13}=4.846\approx 4.85,
$$

$$
G_{m1}'=\frac{g_{m1}}{1+g_{m1}R_E}=\frac{0.3846\ \mathrm{mA/V}}{4.846}=0.07937\ \mathrm{mA/V}\approx 0.0794\ \mathrm{mA/V}.
$$

### Step 3 — New capacitor and slew rate

To achieve the same unity-gain frequency $\omega_u$, the compensation capacitor must scale down by the same factor as the first-stage transconductance:

$$
C'=\frac{G_{m1}'}{\omega_u}=\frac{C}{1+g_{m1}R_E}=\frac{10\ \mathrm{pF}}{63/13}=2.0635\ \mathrm{pF}\approx 2.06\ \mathrm{pF}.
$$

The maximum current available to charge $C'$ is still the full tail current $I_{EE}=20\ \mu\mathrm{A}$ (well within the $300\ \mu\mathrm{A}$ headroom of $Q_6$), because a large differential input switches the entire tail current to one side regardless of $R_E$:

$$
\mathrm{SR}'=\frac{I_{EE}}{C'}=\frac{20\ \mu\mathrm{A}}{2.0635\ \mathrm{pF}}=9.69\ \mathrm{V/\mu s}\approx 9.7\ \mathrm{V/\mu s},
$$

an improvement by the factor $1+g_{m1}R_E=4.846\approx 4.85$. The input stage's linear range widens correspondingly: the pair now requires roughly $\pm(I_{EE}R_E+4V_T)\approx\pm 0.3\ \mathrm{V}$ to switch fully, instead of about $\pm 4V_T$, because the full tail current must drop $I_{EE}R_E=0.2\ \mathrm{V}$ across one emitter resistor. Equivalently, the slewing-to-linear boundary $\mathrm{SR}'/\omega_u=I_{EE}/G_{m1}'=2V_T+I_{EE}R_E$ grows from $52\ \mathrm{mV}$ to $0.252\ \mathrm{V}$.

### Step 4 — SPICE check

Polarity check: raising $Q_1$'s base decreases $|I_{C1}|$ and $I_{C4}$ while increasing $|I_{C2}|$, which injects positive current into node $X$, raises $Q_5$'s emitter, and drives $Q_6$ to pull $V_o$ down. Thus, despite the $+$ and $-$ labels in [Fig. 1], $Q_1$'s base is the inverting input with respect to $V_o$ and $Q_2$'s base is the noninverting input.

The transient follower netlist below adds $10\ \mathrm{k\Omega}$ resistors in the emitters of $Q_1$ and $Q_2$, sets $C'=2.0635\ \mathrm{pF}$, returns $V_o$ to $Q_1$'s base (`Vfb`), and applies a $-5\ \mathrm{V}$ to $+5\ \mathrm{V}$ step on $Q_2$'s base (reversing `pulse(-5 5 ...)` to `pulse(5 -5 ...)` measures the falling slew rate). Temperature is set to $28.57^\circ\mathrm{C}$ so $V_T=26.0\ \mathrm{mV}$. To measure the open-loop ac response $v(o)$ at the same dc operating point, replace `Vfb` with a $1\ \mathrm{GH}$ dc-feedback inductor (`Lfb o b1 1G`), ac-ground `b1` through a $1\ \mathrm{F}$ capacitor (`Cac b1 0 1`), and drive `b2` with `Vin b2 0 dc 0 ac 1`, sweeping well above the $\sim 7\ \mathrm{mHz}$ $LC$ resonance.

```spice
* grsim-09-18 op amp with emitter degeneration
.options temp=28.57 tnom=28.57
.param CC=2.0635p
.model qn npn is=1e-15 bf=100 vaf=130
.model qp pnp is=1e-15 bf=100 vaf=130
VCC vcc 0 15
VEE vee 0 -15
IEE vcc e 20u
RE1 e e1 10k
RE2 e e2 10k
Q1 c1 b1 e1 qp
Q2 x b2 e2 qp
Q3 c1 c1 vee qn
Q4 x c1 vee qn
Q5 vcc x e5 qn
R5 e5 vee 50k
Q6 o e5 vee qn
I6 vcc o 300u
CC x o {CC}
Vfb b1 o 0
Vin b2 0 pulse(-5 5 0 1n 1n 100u 200u)
.tran 2n 20u 0 2n
.end
```

| Configuration | $f_u$ (ngspice) | Slew rate rise / fall (ngspice) |
|---|---|---|
| Original ($R_E=0$, $C=10\ \mathrm{pF}$) | $6.02\ \mathrm{MHz}$ | $1.97\ /\ 1.97\ \mathrm{V/\mu s}$ |
| $R_E=10\ \mathrm{k\Omega}$, $C=10\ \mathrm{pF}$ | $1.24\ \mathrm{MHz}$ | $1.97\ /\ 1.97\ \mathrm{V/\mu s}$ |
| $R_E=10\ \mathrm{k\Omega}$, $C'=2.0635\ \mathrm{pF}$ | $6.02\ \mathrm{MHz}$ | $9.53\ /\ 9.53\ \mathrm{V/\mu s}$ |

![Follower output versus time for the original design (dashed, about 5 µs ramp) and the degenerated design with 2.06 pF (solid, about 1 µs ramp) for a −5 V to +5 V step](/q/grsim-09-18/solution-step.svg)

The three rows confirm each step of the hand analysis:

- Degeneration alone (second row) lowers $f_u$ by a factor of $4.85$ ($6.02 \to 1.24\ \mathrm{MHz}$) and leaves the slew rate unchanged at $1.97\ \mathrm{V/\mu s}$.
- Reducing $C$ to $C'=2.0635\ \mathrm{pF}$ ($\approx 2.06\ \mathrm{pF}$) restores $f_u$ to $6.02\ \mathrm{MHz}$ (phase $-90.5^\circ$, versus $-92.2^\circ$ originally because the right-half-plane zero moves up by $4.85\times$) and raises the slew rate to $9.53\ \mathrm{V/\mu s}$ in both directions ($9.528\ /\ 9.535\ \mathrm{V/\mu s}$), a $4.85\times$ improvement over $1.97\ \mathrm{V/\mu s}$ and within $1.6\%$ of the hand value $9.69\ \mathrm{V/\mu s}$. The small shortfall in both columns comes from finite $\beta$ (base currents of $Q_1$–$Q_2$, the $Q_3$–$Q_4$ mirror error $\approx 2/\beta$, and the base current of $Q_5$), partially offset by Early-voltage modulation of $Q_4$.
- In the unity-gain follower, $V_o$ now settles within $10\ \mathrm{mV}$ of $+5\ \mathrm{V}$ at $1.11\ \mu\mathrm{s}$ instead of $5.11\ \mu\mathrm{s}$. The linear settling tail after the ramp retains the same time constant, $\tau = 1/\omega_u \approx 26\ \mathrm{ns}$.
