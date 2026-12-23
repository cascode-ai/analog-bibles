# Detailed solution - A385

For a step input to a single-pole open-loop comparator, compute the linear step response first and compare the slope it demands with the slew rate $SR$ across the entire half-swing. If the demanded slope exceeds $SR$ from the initial state to the midpoint, the output slews throughout that interval and the propagation delay is the half-swing divided by $SR$.

### Step 1 — Overdrive ratio and the linear single-pole estimate

The comparator resolution (minimum input needed to traverse the full output swing $V_{OH}-V_{OL} = 1\ \mathrm{V}$) and the overdrive ratio $k$ are

$$
V_{in}(\min) = \frac{V_{OH}-V_{OL}}{A_v(0)} = \frac{1\ \mathrm{V}}{10^4} = 0.1\ \mathrm{mV},
\qquad
k = \frac{V_{in}}{V_{in}(\min)} = \frac{100\ \mathrm{mV}}{0.1\ \mathrm{mV}} = 1000.
$$

With the dominant pole at $\omega_p = 10^5\ \mathrm{rad/s}$, the time constant is $\tau_c = 1/\omega_p = 10\ \mu\mathrm{s}$. Starting from one output state (measuring the output change $\Delta v_{out}$ from $V_{OL}$, so $\Delta v_{out}(0)=0$), the unclipped single-pole linear step response is

$$
\Delta v_{out}(t) = A_v(0)V_{in}\left(1 - e^{-t/\tau_c}\right),
$$

whose asymptotic change is $A_v(0)V_{in} = 10^4 \times 0.1\ \mathrm{V} = 1000\ \mathrm{V}$. Reaching the half-swing $(V_{OH}-V_{OL})/2 = 0.5\ \mathrm{V}$, which is a fraction $1/(2k) = 1/2000$ of $A_v(0)V_{in}$, would take

$$
t_{p,\mathrm{lin}} = \tau_c\ln\frac{2k}{2k-1} = (10\ \mu\mathrm{s})\ln\frac{2000}{1999} = 5.001\ \mathrm{ns} \approx 5.00\ \mathrm{ns}.
$$

### Step 2 — Demanded slope versus slew rate

From the single-pole linear differential equation $\tau_c\,d(\Delta v_{out})/dt + \Delta v_{out} = A_v(0)V_{in}$, the initial linear slope at $t=0$ ($\Delta v_{out}=0$) is

$$
\left.\frac{d(\Delta v_{out})}{dt}\right|_{t=0} = \frac{A_v(0)V_{in}}{\tau_c} = A_v(0)V_{in}\omega_p = (1000\ \mathrm{V})(10^5\ \mathrm{s^{-1}}) = 100\ \mathrm{V/\mu s}.
$$

Across the entire $0.5\ \mathrm{V}$ half-swing ($\Delta v_{out} \in [0,\,0.5\ \mathrm{V}]$), the slope demanded by the linear equation stays at

$$
\left.\frac{d(\Delta v_{out})}{dt}\right|_{\mathrm{lin}} = \frac{A_v(0)V_{in} - \Delta v_{out}}{\tau_c} \ge \frac{1000\ \mathrm{V} - 0.5\ \mathrm{V}}{10\ \mu\mathrm{s}} = 99.95\ \mathrm{V/\mu s},
$$

falling by only $0.05\%$ from its initial value (and even on the time-domain linear response over the full $0.100\ \mu\mathrm{s}$ slewing interval below, $e^{-t/\tau_c} \ge e^{-0.01} \approx 0.990$, still giving $99.0\ \mathrm{V/\mu s}$). Equivalently, slewing begins once the step exceeds $V_{in,\mathrm{slew}} = SR/[A_v(0)\omega_p] = (5\ \mathrm{V/\mu s})/(10^9\ \mathrm{s^{-1}}) = 5\ \mathrm{mV}$ ($k=50$). Because $V_{in} = 100\ \mathrm{mV} = 20\,V_{in,\mathrm{slew}}$, the demanded slope is twenty times the $5\ \mathrm{V/\mu s}$ slew rate throughout the half-swing, so the output slews continuously from start to midpoint and the $5.00\ \mathrm{ns}$ linear estimate is unattainable.

### Step 3 — Slew-limited propagation delay

At the constant slew rate $SR = 5\ \mathrm{V/\mu s}$, the output covers half of its $1\ \mathrm{V}$ swing in

$$
t_p = \frac{(V_{OH}-V_{OL})/2}{SR} = \frac{0.5\ \mathrm{V}}{5\ \mathrm{V/\mu s}} = 0.100\ \mu\mathrm{s} = 100\ \mathrm{ns}.
$$

Once the input step exceeds the $5\ \mathrm{mV}$ slewing threshold (so the output slews over the entire half-swing), increasing the overdrive further—for instance from $10\ \mathrm{mV}$ to $100\ \mathrm{mV}$—no longer reduces the delay, which remains fixed at $0.100\ \mu\mathrm{s}$. (Even if the finite-pole term $v_{out}/\tau_c$ is retained during slewing, with $SR\,\tau_c = 50\ \mathrm{V}$, solving $\tau_c\,\dot{v}_{out} + v_{out} = SR\,\tau_c$ gives $\tau_c\ln[50/(50-0.5)] = 0.1005\ \mu\mathrm{s}$ from $0$ to $0.5\ \mathrm{V}$, or $\tau_c\ln(50.5/50) = 0.0995\ \mu\mathrm{s}$ from $-0.5\ \mathrm{V}$ to $0$, both within $\pm 0.5\%$ of $0.100\ \mu\mathrm{s}$.)
