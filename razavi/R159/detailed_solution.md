# Detailed solution - R159

### 1. Find the current and overdrive of each device

At equilibrium $V_{in1}=V_{in2}$. The matched NMOS devices have the same source voltage and threshold, so their overdrives $V_{ov}=V_{GS}-V_{TH}$ are equal. Because neither the drain voltages $V_{DS}$ nor a drain load resistance $R_D$ is specified, we assume sufficient drain headroom ($V_{DS}\ge V_{ov}$) and follow Section 4.2.2 by modeling the pair with an ideal tail current source $I_{SS}$ and the $\lambda=0$ saturation square-law model (neglecting Table 2.1's $\lambda = 0.1\ \mathrm{V^{-1}}$). With $\lambda=0$, the same overdrive gives the same current in each device, so

$$
I_{D1}+I_{D2}=I_{SS},\qquad I_{D1}=I_{D2}=I_{SS}/2.
$$

The current in one device is $I_D=\beta V_{ov}^2/2$, with $\beta=\mu_nC_{ox}(W/L)$. Setting it equal to $I_{SS}/2$ and taking the positive root for the conducting NMOS gives

$$
V_{ov}=\sqrt{\frac{I_{SS}}{\beta}}.
$$

### 2. Evaluate and compare both sizes

From Table 2.1, $\mu_n = \mathrm{UO} = 350\ \mathrm{cm^2/(V\cdot s)}$ and $t_{ox} = \mathrm{TOX} = 9\ \mathrm{nm}$, so

$$C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9 \times 8.854\times 10^{-12}\ \mathrm{F/m}}{9\times 10^{-9}\ \mathrm{m}} \approx 3.84\ \mathrm{fF/\mu m^2}, \qquad \mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}.$$

For $W/L=25/0.5=50$, the device coefficient and overdrive are

$$
\begin{aligned}
\beta &=(134\ \mu\mathrm{A/V^2})(50)=6.7\ \mathrm{mA/V^2},\\
V_{ov}&=\sqrt{\frac{1\ \mathrm{mA}}{6.7\ \mathrm{mA/V^2}}}
       \approx 0.386\ \mathrm V.
\end{aligned}
$$

For $W/L=50/0.5=100$, $\beta$ doubles to $13.4\ \mathrm{mA/V^2}$. The same formula gives $V_{ov}=\sqrt{1\ \mathrm{mA}/(13.4\ \mathrm{mA/V^2})}\approx 0.273\ \mathrm V$.

Each device carries $0.5\ \mathrm{mA}$ in either pair. At fixed current, halving $W/L$ doubles the required $V_{ov}^2$. Thus $25/0.5$ requires $\sqrt2$ times the per-device overdrive of $50/0.5$.
