# Golden Solution - G011

## Reference answer

At $I_C=1\ \mathrm{mA}$, use the forward-active hybrid-π model with $V_T=26\ \mathrm{mV}$ and $C_{je}\approx2C_{je0}$ for the forward-biased emitter junction.

| Elements | Model and values |
|---|---|
| $g_m,\ r_\pi$ | $g_m=I_C/V_T=38.5\ \mathrm{mA/V}$, $r_\pi=\beta_0/g_m=2.60\ \mathrm{k\Omega}$ |
| $r_o,\ r_\mu$ | $r_o=1/(\eta g_m)=26.0\ \mathrm{k\Omega}$, $r_\mu=5\beta_0r_o=13.0\ \mathrm{M\Omega}$ |
| $C_\pi$ | $C_\pi=\tau_Fg_m+C_{je}=0.577\ \mathrm{pF}+40\ \mathrm{fF}=0.617\ \mathrm{pF}$ |
| $C_\mu,\ C_{cs}$ | $C=C_0/\sqrt{1+V_R/\psi_0}$, giving $C_\mu=5.96\ \mathrm{fF}$ at 1 V and $C_{cs}=9.29\ \mathrm{fF}$ at 2 V |
| $r_b,\ r_c,\ r_{ex}$ | $200\ \Omega,\ 100\ \Omega,\ 4\ \Omega$, respectively |

The lead resistances connect B, C, and E to B′, C′, and E′. Inside the model, $r_\pi\parallel C_\pi$ spans B′–E′, $r_\mu\parallel C_\mu$ spans B′–C′, and $r_o$ is in parallel with the source $g_mv_1$ directed from C′ to E′, where $v_1=v_{B'}-v_{E'}$. $C_{cs}$ connects C′ to the substrate S at ac ground. Lumping $C_{cs}$ at C is also accepted. The scale associated with $r_cC_{cs}\approx0.93\ \mathrm{ps}$ is about 170 GHz.

![Complete hybrid-π equivalent circuit at the specified bias](/q/G011/solution-hybrid-pi.svg)

## Grading notes

+2: correct topology and all element values within ±5%. $C_{cs}$ connected from either C′ or the external collector C to the substrate is correct (lumping convention, see reference), and the substrate may be drawn as a terminal S or as ac ground; a remark that the two $C_{cs}$ placements differ negligibly at frequencies well below $1/(2\pi r_cC_{cs}) \approx 170$ GHz is correct. A sign slip in an intermediate linearization step whose final element (e.g. $r_\mu$ between B′ and C′) is right is trivial. +1: correct topology with one value wrong through a slip, or one parasitic element omitted. 0: topology right but two or three values wrong (e.g. $r_o$ from misreading η, junction capacitances not adjusted for bias). -2 (asserted as fact): wrong topology (e.g. $g_mv_1$ controlled by the external $v_{be}$, $r_\pi$/$C_\pi$ or $r_\mu$/$C_\mu$ connected to external rather than internal nodes, $r_o$ or the current source across the wrong nodes), or several values off by formula errors ($r_\pi = g_m/\beta_0$, $C_b = \tau_F/g_m$, $r_o = \eta/g_m$).
