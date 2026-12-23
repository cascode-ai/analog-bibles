# Detailed solution - G117

The driver sees the base of $Q_1$: its signal voltage is essentially the output voltage (the follower gain is close to 1), and its signal current is the load current divided by $\beta_F$. Compute the maximum unclipped amplitude for each load, the corresponding signal base current, the driver power, and the ratio of load to driver power.

### Step 1 — Bias current and maximum amplitudes

With $R_1=R_2=0$, the diode-connected $Q_3$ sets the base of $Q_2$ at $-V_{CC}+V_{BE(\text{on})}=-14.3$ V. Neglecting the base currents of $Q_2$ and $Q_3$, the mirror bias current is

$$
I_Q=I_R=\frac{0-(-V_{CC}+V_{BE(\text{on})})}{R_3}=\frac{15\ \mathrm V-0.7\ \mathrm V}{5\ \mathrm{k\Omega}}=2.86\ \mathrm{mA}.
$$

With $V_o=0$ in the quiescent state, the positive swing is limited by $Q_1$ saturation at $V_{CC}-V_{CE(\text{sat})}=14.8$ V (assuming the driver can swing $V_i$ up to $V_{CC}+V_{BE(\text{on})}-V_{CE(\text{sat})}=15.5$ V, as in the standard standalone model of Fig. 1). On the negative half-cycle, $Q_1$ cuts off when $I_{e1}=I_Q+V_o/R_L=0$, i.e. at $V_o=-I_QR_L$, while $Q_2$ saturates at $V_o=-V_{CC}+V_{CE(\text{sat})}=-14.8$ V. For a symmetric unclipped sinusoid, $\hat V_o=\min(14.8\ \mathrm V,\ I_QR_L)$:

| $R_L$ | $I_QR_L$ | $\hat V_o$ | Limiting mechanism | $P_L=\hat V_o^2/(2R_L)$ |
|---|---|---|---|---|
| 2 kΩ | 5.72 V | 5.72 V | $Q_1$ cutoff | 8.18 mW |
| 10 kΩ | 28.6 V | 14.8 V | $Q_1$/$Q_2$ saturation | 10.95 mW |

### Step 2 — Signal current and voltage at the base of $Q_1$

While $Q_2$ remains active, it sinks a constant $I_Q$, so KCL at the output node gives $I_{e1}=I_Q+I_o=I_Q+V_o/R_L$; the signal component of the emitter current of $Q_1$ is therefore the load current $i_{e1}=i_o=v_o/R_L$. Since $i_{e1}=(\beta_F+1)i_{b1}$ and $\beta_F=100\gg1$, using the standard approximation $i_{c1}\approx i_{e1}$ ($i_{c1}=\beta_Fi_{b1}$) gives a signal base current amplitude of

$$
\hat I_b\approx\frac{\hat V_o}{\beta_FR_L}\qquad\left(\text{or exactly }\frac{\hat V_o}{(\beta_F+1)R_L}\right).
$$

At the quiescent point ($V_T\approx26$ mV), $1/g_m=V_T/I_Q\approx9.1\ \Omega\ll R_L$, so the emitter follower's voltage gain $A_v\approx R_L/(R_L+1/g_m)$ exceeds $0.995$ for both loads, and the signal voltage at the base has amplitude $\hat V_i\approx\hat V_o$ in phase with $i_{b1}$. Writing $V_i(t)=V_{BE(\text{on})}+v_i(t)$ and $I_{b1}(t)=I_{BQ}+i_{b1}(t)$, the cross terms between dc quantities and zero-mean sinusoids average to zero over a period; excluding the dc bias power $V_{BE(\text{on})}I_{BQ}$, the average signal power delivered by the driver stage to $Q_1$ is

$$
P_i=\overline{v_i(t)\,i_{b1}(t)}=\tfrac{1}{2}\hat V_i\hat I_b\approx\frac{\hat V_o^2}{2\beta_FR_L}=\frac{P_L}{\beta_F}.
$$

### Step 3 — Driver power for each load

For $R_L=2\ \mathrm{k\Omega}$:

$$
\hat I_b=\frac{5.72\ \mathrm V}{(100)(2\ \mathrm{k\Omega})}=28.6\ \mu\mathrm A,\qquad
P_i=\tfrac{1}{2}(5.72\ \mathrm V)(28.6\ \mu\mathrm A)=81.8\ \mu\mathrm W.
$$

For $R_L=10\ \mathrm{k\Omega}$:

$$
\hat I_b=\frac{14.8\ \mathrm V}{(100)(10\ \mathrm{k\Omega})}=14.8\ \mu\mathrm A,\qquad
P_i=\tfrac{1}{2}(14.8\ \mathrm V)(14.8\ \mu\mathrm A)=109.5\ \mu\mathrm W.
$$

### Step 4 — Power gain

$$
G_P=\frac{P_L}{P_i}=\frac{8.18\ \mathrm{mW}}{81.8\ \mu\mathrm W}=\frac{10.95\ \mathrm{mW}}{109.5\ \mu\mathrm W}=\beta_F=100\quad(20\ \mathrm{dB})
$$

for both loads. The voltage gain is about 1, so all of the power gain comes from current gain. Keeping the exact emitter relation $i_{e1}=(\beta_F+1)i_{b1}$ gives $P_i=81.0\ \mu\mathrm W$ ($2\ \mathrm{k\Omega}$) and $108.4\ \mu\mathrm W$ ($10\ \mathrm{k\Omega}$), and $G_P=\beta_F+1=101$ ($20.0$ dB).

If $\beta_F=100$ is also applied to $Q_2$ and $Q_3$, their two base currents reduce the mirror output to $I_Q=2.86\ \mathrm{mA}/(1+2/100)=2.86\ \mathrm{mA}/1.02=2.804$ mA ($\approx2.80$ mA). At $R_L=2\ \mathrm{k\Omega}$ this lowers $\hat V_o$ to $5.608\ \mathrm V\approx5.61$ V ($P_L=7.86$ mW) and $P_i=P_L/\beta_F=78.6\ \mu\mathrm W$ (or $77.8\ \mu\mathrm W$ with $\beta_F+1$); at $10\ \mathrm{k\Omega}$, $I_QR_L=28.04\ \mathrm V>14.8$ V so the amplitude is still $14.8$ V, and the power gain is unchanged.
