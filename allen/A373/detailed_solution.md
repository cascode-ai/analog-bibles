# Detailed solution - A373

The comparator slews when the linear single-pole response would require the output to change faster than the slew rate. The single-pole step response is steepest at the start, so compare that initial slope with SR and solve for the input step.

### Step 1 — Slope of the linear response

Measuring the output change $v_{out}(t)$ from its initial logic level $V_{OL}$ (prior to clipping at $V_{OH}$, with binary swing $V_{OH}-V_{OL}=1\ \mathrm V$), the linear single-pole step response to an input step $V_{in}$ is

$$
v_{out}(t)=A_v(0)V_{in}\bigl(1-e^{-\omega_ct}\bigr),\qquad
\frac{dv_{out}}{dt}=A_v(0)V_{in}\,\omega_c\,e^{-\omega_ct},
$$

whose largest value, at $t=0$, is $A_v(0)V_{in}\omega_c$.

### Step 2 — Slewing condition

The output enters slewing when this initial slope exceeds the slew rate:

$$
A_v(0)V_{in}\,\omega_c>SR\quad\Rightarrow\quad
V_{in}>\frac{SR}{A_v(0)\,\omega_c}=\frac{10^6\ \mathrm{V/s}}{(10^4)(10^3\ \mathrm{s^{-1}})}=0.1\ \mathrm V=100\ \mathrm{mV}.
$$

So input steps larger than about 100 mV give a slewing response; smaller steps give a linear, single-pole response.

### Step 3 — Check with propagation-delay and half-swing criteria

The propagation delay is defined at half the output swing, $\Delta V/2 = (V_{OH}-V_{OL})/2 = 0.5\ \mathrm V$, with time constant $\tau_c = 1/\omega_c = 1\ \mathrm{ms}$, minimum input resolution $V_{in}(\min) = (V_{OH}-V_{OL})/A_v(0) = 0.1\ \mathrm{mV}$, and overdrive factor $k = V_{in}/V_{in}(\min)$.

- **Propagation-delay comparison:** The linear single-pole delay is $t_{p,\mathrm{lin}} = \tau_c\ln\!\bigl(\frac{2k}{2k-1}\bigr)$, while the slew-rate-limited delay is $t_{p,\mathrm{slew}} = \frac{V_{OH}-V_{OL}}{2\,SR} = \frac{1\ \mathrm V}{2\times 10^6\ \mathrm{V/s}} = 0.5\ \mu\mathrm s$. Requiring $t_{p,\mathrm{lin}} < t_{p,\mathrm{slew}}$ gives

$$
\frac{2k}{2k-1} < e^{t_{p,\mathrm{slew}}/\tau_c} = e^{5\times 10^{-4}} \quad\Rightarrow\quad k > \frac{e^{5\times 10^{-4}}}{2\bigl(e^{5\times 10^{-4}}-1\bigr)} \approx 1000.25 \quad\Rightarrow\quad V_{in} > 100.025\ \mathrm{mV}.
$$

- **Slope at half swing (and full swing):** Requiring the linear slope still to exceed $SR$ at the moment the output has moved $0.5\ \mathrm V$ gives, since there $A_v(0)V_{in}e^{-\omega_ct}=A_v(0)V_{in}-0.5\ \mathrm V$,

$$
\omega_c\bigl(A_v(0)V_{in}-0.5\ \mathrm V\bigr)>SR\quad\Rightarrow\quad V_{in}>100.05\ \mathrm{mV},
$$

and requiring slewing across the full $1\ \mathrm V$ swing gives $V_{in} > 100.1\ \mathrm{mV}$. All criteria yield practically the same threshold, so $V_{in}\gtrsim100$ mV.
