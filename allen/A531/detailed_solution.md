# Detailed solution - A531

A folding and interpolating converter splits the conversion into a coarse flash ADC that finds which coarse segment (fold) the input lies in and a fine quantizer that resolves the position within that segment. Count the comparators of each path (noting that interpolation reduces the number of folding amplifiers rather than the number of comparators), and compare with an equivalent 7-bit flash ADC.

### Step 1 — Coarse quantizer

The $N_1=3$ coarse bits divide the full-scale input range into $2^{N_1}=8$ coarse segments (folds) and come from a 3-bit flash converter:

$$
N_{\text{coarse}} = 2^{N_1}-1 = 2^3-1 = 7\ \text{comparators}.
$$

### Step 2 — Fine quantizer and the role of interpolation

The $N_2=4$ fine bits require $2^{N_2}=16$ equally spaced zero crossings per fold (one coarse segment of width $V_{\text{REF}}/2^{N_1}$, corresponding to one half-period of a differential triangular or pseudo-sinusoidal folding waveform; over a full cycle spanning two coarse segments, the same 16 signals cross zero once rising and once falling, forming a 16-bit circular thermometer code). Each zero-crossing signal is detected by one comparator acting as a 1-bit quantizer, so the fine path requires

$$
N_{\text{fine}} = 2^{N_2} = 2^4 = 16\ \text{comparators}.
$$

Without interpolation, each crossing signal would come from its own folder, i.e., 16 folders. With an interpolation factor of $I=4$, the number of folders reduces to

$$
N_{\text{folders}} = \frac{2^{N_2}}{I} = \frac{16}{4} = 4\ \text{folders}.
$$

The other $16 - 4 = 12$ crossing signals are interpolated (resistively or with currents) as three intermediate taps in each of the four adjacent-folder intervals, wrapping from the 4th folder to the inverted output of the 1st folder. Interpolation therefore reduces the folders and preamplifiers, but every direct and interpolated crossing still needs its own comparator (latch).

### Step 3 — Totals and comparison

Adding the coarse and fine comparators gives

$$
N_{\text{F\&I}} = N_{\text{coarse}} + N_{\text{fine}} = 7 + 16 = 23\ \text{comparators}.
$$

An equivalent $N = N_1 + N_2 = 7$-bit flash ADC requires

$$
N_{\text{flash}} = 2^{N_1+N_2}-1 = 2^7-1 = 127\ \text{comparators}.
$$

The folding and interpolating converter needs $127/23 \approx 5.52$ (about 5.5) times fewer comparators than the 7-bit flash ADC. If the fine quantizer is counted as a $2^{N_2}-1=15$-comparator flash, as in the generic two-stage count $(2^{N_1}-1)+(2^{N_2}-1)$, the total is $7 + 15 = 22$ comparators ($127/22 \approx 5.77$, about 5.8 times fewer), which leads to the same comparison.
