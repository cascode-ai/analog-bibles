# Detailed solution - R650

**Approach.** The phase detector (PD) output consists of a dc (slowly varying) part that carries the phase error, plus high-frequency components at the input frequency and its harmonics. In lock the VCO needs a steady control voltage, a dc level that must come through the loop filter. A high-pass filter blocks exactly that dc part and passes exactly the unwanted high-frequency part; the linearized phase-domain model confirms that lock cannot hold and clarifies how the real bounded PD settles into cycle slipping.

### Step 1 — The signals in the loop

The VCO obeys $\omega_{out} = \omega_0 + K_{VCO}V_{cont}$, where $\omega_0$ is its free-running frequency (at $V_{cont} = 0$, or at the filter's dc reference level). The PD output $V_{PD}$ contains:

- a **dc or slowly varying component**, $K_{PD}\Delta\phi$, proportional to the phase error $\Delta\phi = \phi_{in} - \phi_{out}$: the useful information;
- **high-frequency components**, pulses or ripple at the input frequency or its harmonics (for an XOR PD, a pulse train at $2\omega_{in}$ whose duty cycle encodes $\Delta\phi$): unwanted by-products.

### Step 2 — What the VCO needs in lock

In lock $\omega_{out} = \omega_{in}$ (on average), which requires a **constant** control voltage

$$V_{cont} = \frac{\omega_{in} - \omega_0}{K_{VCO}} ,$$

a nonzero dc level unless $\omega_{in} = \omega_0$ exactly. Its only source is the PD output passed through the filter, so the filter must pass dc: the PD settles at the phase error whose average output provides this level.

### Step 3 — What a high-pass filter does to dc

A high-pass filter has zero dc gain; for a first-order example,

$$H_{HPF}(s) = \frac{s}{s + \omega_H}, \qquad H_{HPF}(0) = 0.$$

In the time domain, this filter satisfies $\frac{dV_{cont}}{dt} + \omega_H V_{cont} = \frac{dV_{PD}}{dt}$. Integrating over $[0, T]$ and dividing by $T$ gives

$$\omega_H\,\frac{1}{T}\int_0^T V_{cont}(t)\,dt = \frac{V_{PD}(T) - V_{PD}(0) - \bigl(V_{cont}(T) - V_{cont}(0)\bigr)}{T} \xrightarrow{T \to \infty} 0$$

for **any bounded** physical PD waveform $V_{PD}(t)$. Thus the long-term average $\overline{V_{cont}}$ is pinned at the filter's dc reference level (here $0$), and the VCO's **average** frequency stays at $\omega_0$. A constant PD output step produces only a transient $V_{cont}$ correction that decays with time constant $1/\omega_H$. Whenever $\omega_{in} \ne \omega_0$, the loop cannot hold $\omega_{out} = \omega_{in}$, so it can neither lock nor track the input frequency.

### Step 4 — The same conclusion from the loop transfer function

In the linearized phase-domain model (treating $V_{PD} = K_{PD}\Delta\phi$ around lock), the VCO is an integrator, $\phi_{out}(s)/V_{cont}(s) = K_{VCO}/s$. With the high-pass filter the loop gain is

$$G(s) = K_{PD}\cdot\frac{s}{s + \omega_H}\cdot\frac{K_{VCO}}{s} = \frac{K_{PD}K_{VCO}}{s + \omega_H}.$$

The filter's zero at the origin **cancels the VCO's integrator**, turning the Type-I loop into a Type-0 loop with finite dc gain $G(0) = K_{PD}K_{VCO}/\omega_H$. Defining small-signal excess frequencies $\Delta\omega_{in}(t) = \omega_{in}(t) - \omega_0 = d\phi_{in}/dt$ and $\Delta\omega_{out}(t) = \omega_{out}(t) - \omega_0 = d\phi_{out}/dt$, the closed-loop frequency transfer function equals the phase transfer function:

$$\frac{\Delta\omega_{out}(s)}{\Delta\omega_{in}(s)} = \frac{\phi_{out}(s)}{\phi_{in}(s)} = \frac{G(s)}{1 + G(s)} = \frac{K_{PD}K_{VCO}}{s + \omega_H + K_{PD}K_{VCO}} .$$

For an input frequency step $\Delta\omega$, the linearized model ($s \to 0$) predicts

$$\Delta\omega_{out} = \frac{K_{PD}K_{VCO}}{\omega_H + K_{PD}K_{VCO}}\,\Delta\omega, \qquad \Delta\omega_{err} = \Delta\omega - \Delta\omega_{out} = \frac{\omega_H}{\omega_H + K_{PD}K_{VCO}}\,\Delta\omega \ne 0 .$$

Notice why this nonzero $\Delta\omega_{out}$ does not contradict Step 3: it is strictly an artifact of assuming an **unbounded** linear PD, where $\Delta\phi(t)$ ramps linearly forever and the HPF differentiates the ramping $V_{PD}(t) = K_{PD}\Delta\phi(t)$ into a constant $V_{cont}(\infty) = K_{PD}\Delta\omega/(\omega_H + K_{PD}K_{VCO})$. Because even the linearized model predicts a permanent frequency error and an unboundedly ramping phase error, it proves by contradiction that phase lock cannot exist. In a real PLL, $\Delta\phi(t)$ rapidly exceeds the PD's finite linear range and wraps around (**cycle slipping**); because the physical $V_{PD}(t)$ stays bounded, Step 3 applies, forcing $\overline{V_{cont}} = 0$ and collapsing the true average VCO frequency back to $\omega_0$ (full average frequency error $\Delta\omega$).

Even if $\omega_{in} = \omega_0$ exactly and only a small input phase step $\Delta\phi_{in}$ occurs, the Type-0 loop leaves a permanent static phase error $\Delta\phi_{err}(\infty) = \frac{\omega_H}{\omega_H + K_{PD}K_{VCO}}\Delta\phi_{in}$ while $V_{cont}(t)$ decays to $0$ with closed-loop time constant $1/(\omega_H + K_{PD}K_{VCO})$. By contrast, with a unit-dc-gain low-pass filter $H_{LPF}(s) = \omega_L/(s + \omega_L)$, the loop gain $G_{LPF}(s) = \frac{K_{PD}K_{VCO}\omega_L}{s(s+\omega_L)}$ preserves the VCO integrator (infinite dc loop gain), giving zero steady-state frequency error for any in-range $\Delta\omega$ and a finite static phase error $\Delta\phi(\infty) = \Delta\omega/(K_{PD}K_{VCO})$.

### Step 5 — What a high-pass filter does to the high-frequency components

The loop filter's second job is to suppress the high-frequency PD components. For $\omega \gg \omega_H$ (such as $\omega_{in}$ or $2\omega_{in}$), $|H_{HPF}(j\omega)| \approx 1$, so a high-pass filter passes those components straight to $V_{cont}$ with virtually no attenuation. The VCO frequency is then strongly modulated at the input frequency or its harmonics, producing large ripple, reference sidebands (spurs), and jitter even if $\omega_{in} = \omega_0$. Choosing a very high corner frequency $\omega_H \gg 2\omega_{in}$ does not rescue the loop either: it attenuates dc and low frequencies even more severely while still blocking the dc control voltage.

### Result

A high-pass filter cannot replace the low-pass filter because:

1. **It blocks the useful signal.** The phase-error information is the dc (average) component of the PD output, $K_{PD}\Delta\phi$. In lock the VCO needs a steady control voltage $(\omega_{in} - \omega_0)/K_{VCO}$, which must come through the filter. A high-pass filter has zero dc gain, so for any bounded PD waveform $\overline{V_{cont}}$ is pinned at its reference level and the VCO's average frequency stays at $\omega_0$. In linearized loop terms, the filter's zero at $s = 0$ cancels the VCO integrator, leaving a finite dc gain and a linear-model frequency error $\Delta\omega\,\omega_H/(\omega_H + K_{PD}K_{VCO}) \ne 0$ that drives $\Delta\phi$ out of the PD's linear range into cycle slipping, so the loop cannot lock or track.
2. **It passes the unwanted signal.** The high-frequency PD components (ripple at $\omega_{in}$ or $2\omega_{in}$) reach $V_{cont}$ unattenuated and modulate the VCO frequency, creating large ripple, sidebands (spurs), and jitter.

**Common mistake.** Arguing only that "the PD output contains high-frequency components that must be removed". That explains why a filter is needed, not why it must be *low-pass*: the dc component, which a high-pass filter removes, is what sets the VCO frequency in lock.

**Common mistake.** Claiming the loop would still lock with a high-pass filter, only with more ripple or a different bandwidth. Without a dc path the VCO's average frequency cannot leave $\omega_0$, so the loop loses lock for any $\omega_{in} \ne \omega_0$.

**Common mistake.** Believing that the phase information is carried by the high-frequency PD components. Those are by-products; the phase error appears in the average value.
