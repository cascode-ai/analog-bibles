# Detailed solution - A159

With device capacitances neglected, the load capacitor is the only capacitance in the circuit, so the response has a single pole set by $C_L$ and the resistance at the output node. Find that resistance from the bias currents, then the pole frequency.

### Step 1 — Output resistance

The 1:1 mirrors bias M6, M7 at 100 µA and M1–M4 at 50 µA (KCL at M1's drain gives $I_3=I_6-I_1=50\ \mu\mathrm{A}$), yielding $g_{m1}=g_{m2}=g_{m3}=g_{m4}=g_m=\sqrt{2K'_N(W/L)I_D}=\sqrt{2(110\ \mu\mathrm{A/V^2})(100)(50\ \mu\mathrm{A})}=1.05\ \mathrm{mS}$, far larger than every channel-length-modulation conductance $g_{ds}=\lambda I_D$ (2–5 µS). The output node joins the drains of M2, M4, and M7.

To find the small-signal output conductance, ground the inputs ($v_1=v_2=0$) and apply a test voltage $v_t$ at the output:

- **M7** has a fixed dc gate bias, so it contributes $g_{ds7}$.
- **M4** directly contributes its own channel-length-modulation conductance $g_{ds4}$.
- **M2 and the M1–M3–M4 mirror path**: because the tail node is high impedance ($g_{ds5}\ll g_m$), the perturbation current entering through $r_{o2}$ splits equally between M1 and M2, raising the tail voltage by $v_s\approx(g_{ds2}/2g_m)v_t$. M2 itself therefore sinks only $\tfrac{1}{2}g_{ds2}v_t$ from the output (contributing $g_{ds2}/2$). Simultaneously, the rise in $v_s$ reduces M1's drain current by $\tfrac{1}{2}g_{ds2}v_t$, diverting that current into diode-connected M3; the 1:1 mirror M3–M4 copies it to M4, which sinks an extra $g_{m4}v_{G4}\approx\tfrac{1}{2}g_{ds2}v_t$ (contributing another $g_{ds2}/2$).

Adding all contributions gives (within $0.1\%$ of the exact full-node value $8.99\ \mu\mathrm{S}$):

$$
\begin{aligned}
g_{out}&\approx\left(\tfrac{1}{2}g_{ds2}+\tfrac{1}{2}g_{ds2}\right)+g_{ds4}+g_{ds7}=g_{ds2}+g_{ds4}+g_{ds7}\\
&=\lambda_NI_2+\lambda_NI_4+\lambda_PI_7=(0.04\ \mathrm{V^{-1}})(50\ \mu\mathrm{A})+(0.04\ \mathrm{V^{-1}})(50\ \mu\mathrm{A})+(0.05\ \mathrm{V^{-1}})(100\ \mu\mathrm{A})=9\ \mu\mathrm{S},
\end{aligned}
$$

so $R_{out}=1/g_{out}=111\ \mathrm{k\Omega}$.

### Step 2 — Transfer function and −3 dB frequency

The input pair and the M3–M4 mirror inject $g_{m1}V_{in}$ into the output node; with no other capacitance, the mirror node responds instantly. KCL at the output with $C_L=10$ pF gives

$$
\frac{V_o(s)}{V_{in}(s)}=\frac{g_{m1}}{g_{out}+sC_L}=\frac{g_{m1}/g_{out}}{1+s/\omega_{-3\,\mathrm{dB}}},\qquad
\omega_{-3\,\mathrm{dB}}=\frac{g_{out}}{C_L}=\frac{9\ \mu\mathrm S}{10\ \mathrm{pF}}=9.0\times10^{5}\ \mathrm{rad/s}.
$$

In hertz,

$$
f_{-3\,\mathrm{dB}}=\frac{g_{out}}{2\pi C_L}=\frac{9\ \mu\mathrm S}{2\pi(10\ \mathrm{pF})}=143\ \mathrm{kHz}.
$$
