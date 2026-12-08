# Detailed solution - R043

**Approach:** Find the gate capacitances from the saturated channel and the gate overlap. Use the folded diffusion geometry for the junction capacitances and the short-circuit current gain for $f_T$.

### Effective length and gate capacitances

Take $L=0.50\,\mu\mathrm m$ as the drawn length in the main calculation. Table 2.1 gives the lateral source/drain diffusion length $L_D=0.08\,\mu\mathrm m$ at each end.

$$L_{\mathrm{eff}}=L-2L_D=(0.50-2\times 0.08)\,\mu\mathrm m=0.34\,\mu\mathrm m.$$

Use the oxide thickness $t_{ox}=9\,\mathrm{nm}$ and the permittivity $\epsilon_{ox}$ of silicon dioxide to obtain the oxide capacitance per unit area.

$$C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=\frac{3.9(8.854\times10^{-12}\,\mathrm{F/m})}{9\times10^{-9}\,\mathrm m}\approx3.84\,\mathrm{fF/\mu m^2}.$$

Then $\mu_nC_{ox}\approx134.3\,\mathrm{\mu A/V^2}$ using $\mu_n=350\,\mathrm{cm^2/(V\,s)}$. Take symmetric source and drain overlap, with $C_{\mathrm{ov}}=0.4\,\mathrm{fF/\mu m}$ per side per unit width from the table's drain-overlap value. The two fingers have combined width $W=50\,\mu\mathrm m$, so each side has total gate overlap $WC_{\mathrm{ov}}=20.0\,\mathrm{fF}$.

In saturation, the source supplies the channel charge up to pinch-off, giving the intrinsic $\tfrac23WL_{\mathrm{eff}}C_{ox}$ contribution to $C_{GS}$. The gate–drain term is the overlap in this model. The inversion layer screens the body, and gate end fringing is neglected. With $WL_{\mathrm{eff}}C_{ox}\approx65.2\,\mathrm{fF}$,

$$\begin{aligned}
C_{GS}&=\tfrac23 WL_{\mathrm{eff}}C_{ox}+WC_{\mathrm{ov}}
       \approx\tfrac23(65.2\,\mathrm{fF})+20.0\,\mathrm{fF}=63.5\,\mathrm{fF},\\
C_{GD}&=WC_{\mathrm{ov}}=20.0\,\mathrm{fF},\\
C_{GB}&\approx 0.
\end{aligned}$$

### Zero-bias junction capacitances of the folded device

Let $E=1.5\,\mu\mathrm m$ be the minimum lateral dimension of a source/drain region. In Fig. 2.33(b), each finger has width $W/2=25\,\mu\mathrm m$. The shared drain forms one $25\,\mu\mathrm m\times1.5\,\mu\mathrm m$ region, so $A_D=WE/2=37.5\,\mu\mathrm m^2$. Two outer source regions give $A_S=WE=75\,\mu\mathrm m^2$.

For the sidewall term, count the edges away from the gate. Both long drain edges face gates, giving $P_D=2E=3\,\mu\mathrm m$. Each source has one long outer edge and two short edges, so $P_S=2(W/2+2E)=56\,\mu\mathrm m$. Use zero-bias bottom-plate density $C_j=0.56\,\mathrm{fF/\mu m^2}$ and sidewall density $C_{jsw}=0.0035\,\mathrm{fF/\mu m}$, converted from $0.35\times10^{-11}\,\mathrm{F/m}$.

$$\begin{aligned}
C_{DB0}&=A_DC_j+P_DC_{jsw}=[37.5(0.56)+3(0.0035)]\,\mathrm{fF}=21.0105\,\mathrm{fF},\\
C_{SB0}&=A_SC_j+P_SC_{jsw}=[75(0.56)+56(0.0035)]\,\mathrm{fF}=42.196\,\mathrm{fF}.
\end{aligned}$$

Counting all four edges instead gives $P_D=53\,\mu\mathrm m$ and $P_S=106\,\mu\mathrm m$, hence $21.2\,\mathrm{fF}$ and $42.4\,\mathrm{fF}$. Both changes are below 0.9%. Sharing the central drain roughly halves its junction capacitance compared with an unfolded $W\times E$ drain.

### Transconductance and transition frequency

Use the first-order saturation law $I_D=\tfrac12\mu_nC_{ox}(W/L_{\mathrm{eff}})(V_{GS}-V_{TH})^2$. Differentiate it with respect to $V_{GS}$ and eliminate the overdrive at $I_D=1.00\,\mathrm{mA}$ to obtain the following result for $W/L_{\mathrm{eff}}=50/0.34\approx147.1$.

$$g_m=\sqrt{2\,\mu_nC_{ox}(W/L_{\mathrm{eff}})I_D}\approx\sqrt{2(134.3\times10^{-6}\,\mathrm{A/V^2})(147.1)(1.00\times10^{-3}\,\mathrm A)}\approx6.28\,\mathrm{mS}.$$

The overdrive $2I_D/g_m\approx0.318\,\mathrm V$ is the saturation-boundary value of $V_{DS}$ in this approximation.

Use the short-circuit current-gain definition of the transit frequency: the frequency at which the small-signal drain current, with the drain shorted to AC ground, equals the gate current in magnitude. With the source, drain, and body at AC ground, $C_{GS}$ and $C_{GD}$ both draw gate current. The junction capacitors have zero AC voltage across them. At angular frequency $\omega$, retaining the transconductance term in the drain current gives

$$i_g=j\omega(C_{GS}+C_{GD})v_{gs},\qquad i_d\approx g_m v_{gs}.$$

Set the magnitude of the drain-to-gate current ratio to unity.

$$f_T\approx \frac{g_m}{2\pi(C_{GS}+C_{GD})}\approx\frac{6.28\times10^{-3}\,\mathrm S}{2\pi(83.5\times10^{-15}\,\mathrm F)}\approx12.0\,\mathrm{GHz}.$$

### Results for both length conventions and reverse junction bias

If the given length is already effective, $W/L_{\mathrm{eff}}=100$ and $WL_{\mathrm{eff}}C_{ox}\approx96.0\,\mathrm{fF}$. This changes the intrinsic gate–source term and $g_m$. The gate overlap, folded junction geometry, and capacitance model stay the same.

| Quantity | $L_{\mathrm{eff}}=0.34\,\mu\mathrm m$ | $L_{\mathrm{eff}}=0.50\,\mu\mathrm m$ |
| --- | --- | --- |
| $C_{GS}$ | 63.5 fF | 84.0 fF |
| $C_{GD}$ | 20.0 fF | 20.0 fF |
| $C_{GB}$ | $\approx 0$ fF | $\approx 0$ fF |
| $C_{DB0}$ | 21.0 fF | 21.0 fF |
| $C_{SB0}$ | 42.2 fF | 42.2 fF |
| $g_m$ | 6.28 mS | 5.18 mS |
| $f_T$ | $\approx 12.0$ GHz | $\approx 7.94$ GHz |

For the two junctions at DC reverse bias, use $V_R=V_{DB}$ or $V_R=V_{SB}$, respectively. The area $A$ and perimeter $P$ are those of the corresponding junction. The built-in potential is $P_B=0.9\,\mathrm V$, and the grading exponents are $M_J=0.45$ and $M_{JSW}=0.2$.

$$C_J(V_R)=\frac{A\,C_j}{(1+V_R/P_B)^{M_J}}+\frac{P\,C_{jsw}}{(1+V_R/P_B)^{M_{JSW}}}.$$

The first-order $f_T$ values above neglect channel-length modulation in $g_m$. When a DC $V_{DS}$ is specified, the square law with modulation at fixed $I_D$ gives

$$g_m=\sqrt{2\,\mu_nC_{ox}(W/L_{\mathrm{eff}})I_D(1+\lambda V_{DS})},\qquad\lambda=0.1\,\mathrm{V^{-1}}.$$
