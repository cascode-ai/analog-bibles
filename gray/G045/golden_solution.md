# Golden Solution - G045

## Reference answer

Three continuous discharge phases follow a constant $I=10\ \mu\mathrm A$ sink at the source ($V_G=0$, $V_B=-1.5\ \mathrm V$, $V_t=0.6\ \mathrm V$, initial $V_S=V_D=+1.5\ \mathrm V$).

Model and process parameters (long-channel square-law, $\gamma=0$, $\lambda=0$, constant extrinsic capacitances; standard Gray Ch. 2 NMOS parameters):
- $C_{jA}=0.2\ \mathrm{fF/\mu m^2}$, $C_{jsw}=1.2\ \mathrm{fF/\mu m}$, $c_{ov}=0.35\ \mathrm{fF/\mu m}$, $k'=194\ \mu\mathrm{A/V^2}$, $L_D=0.09\ \mu\mathrm m$, and $t_{ox}=8\ \mathrm{nm}$ ($C_{ox}\approx4.32\ \mathrm{fF/\mu m^2}$, used for the Meyer check below).
- From Fig. 2.74 ($W=10\ \mu\mathrm m$, $L=1\ \mu\mathrm m$, $A=10\ \mu\mathrm m^2$, $P=12\ \mu\mathrm m$):

$$C_S=C_D=C_{jA}A+C_{jsw}P+c_{ov}W=19.9\ \mathrm{fF},\qquad \beta=k'\frac{W}{L-2L_D}=2.366\ \mathrm{mA/V^2},\qquad \alpha=\frac{I}{C_S}=0.5025\ \mathrm{V/ns}.$$

| Phase | Time interval | $V_S(t)$ | $V_D(t)$ |
| --- | --- | --- | --- |
| Cutoff | $0\le t\le 4.179\ \mathrm{ns}$ | $1.5\ \mathrm V-\alpha t$ down to $-0.6\ \mathrm V$ | Constant at $+1.5\ \mathrm V$ |
| Saturation | $4.179\text{–}8.541\ \mathrm{ns}$ | Settles smoothly to $-(V_t+\sqrt{2I/\beta})=-0.692\ \mathrm V$ | Falls at $-0.5025\ \mathrm{V/ns}$ to $V_D=-0.6\ \mathrm V$ |
| Triode | $8.541\text{–}11.945\ \mathrm{ns}$ | Tracks just below $V_D$ to $-1.50235\ \mathrm V$ | Both fall at $-I/(C_S+C_D)=-0.251\ \mathrm{V/ns}$ to $-1.5\ \mathrm V$ |

Near $t_f\approx11.945\ \mathrm{ns}$, the channel carries $I_D\approx I/2$, giving $V_{DS}\approx I/[2\beta(-V_S-V_t)]\approx2.35\ \mathrm{mV}$.

Conditional capacitance-model check (the statement does not require neglecting intrinsic channel capacitance):
- Meyer intrinsic capacitance ($W L_{\mathrm{eff}} C_{ox}\approx35.4\ \mathrm{fF}$, saturation $C_{gsi}=\frac{2}{3}W L_{\mathrm{eff}} C_{ox}$, triode $C_{gsi}+C_{gdi}=W L_{\mathrm{eff}} C_{ox}$): same shape and $t_1=4.179\ \mathrm{ns}$, $t_2\approx8.76\ \mathrm{ns}$, triode slope $-I/75.2\ \mathrm{fF}\approx-0.133\ \mathrm{V/ns}$, $t_f\approx15.1\ \mathrm{ns}$.
- Junction capacitances only ($16.4\ \mathrm{fF}$/node): slopes $-0.61$ and $-0.305\ \mathrm{V/ns}$, $t_f\approx9.8\ \mathrm{ns}$.

![Source and drain voltage waveforms for the constant-capacitance model](/q/G045/solution-waveforms.svg)

## Grading notes

Grade the shape and levels first, timing second. +2: (i) source ramps linearly while the drain stays at +1.5 V, until $V_S\approx-0.6\ \mathrm V$; (ii) source then held at approximately −0.6 to −0.7 V while the drain ramps down at about the same rate for equal node capacitances, to approximately −0.6 V; (iii) both then fall together, more slowly (about half the rate or less), to −1.5 V; slopes and times consistent with the stated capacitances (end time 9–16 ns).

+1: correct three-phase shape with a timing error >40% or capacitances from a different perimeter convention, or phase 3 drawn at the same slope as phases 1–2.

0: phases 1–2 right but phase 3 wrong or missing.

−2 (asserted as fact): drain moving during phase 1, the source continuing to ramp to −1.5 V alone while the drain stays put, the transistor treated as on at $t=0$, or the source rising.
