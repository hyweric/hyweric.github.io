## Project 1 - Closed-loop gₘ‑boosting output stage

We began designing a low-power amplifier capable of driving large capacitive loads for wireless power transfer (WPT) applications. It is a three-stage architecture designed to run on 18 µA of quiescent current at 1.2 V and drive loads from 6 to 12 nF. I worked on transistor-level design, sizing, and simulations of the closed-loop gₘ‑boosting (CLGB) stage. I also worked on behavioral modeling.

### Where the amplifier sits

Our amplifier sits right after a sensor. A coil picks up power and data, and the power goes to a rectifier and a low-dropout regulator (LDO). The LDO generates a steady 1.2 V supply voltage that powers up our amplifier. Our amplifier is a driver. It puts the voltage on the 12 nF capacitor at the ADC input.

A traditional successive-approximation register (SAR) ADC uses an internal capacitor to charge and hold the voltage before conversion. When the sampling switch closes, it generates a transient current spike, which can drop the input voltage. A large capacitor is often placed at the ADC input to decrease the sampling kickback and improve sampling accuracy. However, for the driving amplifier, this introduces two major problems.

- **Slew rate.** The slew rate on a capacitor is directly proportional to its charging current (<var>I</var> = <var>C</var><sub>L</sub> d<var>V</var>/d<var>t</var>). For a 12 nF load and a 100 mV voltage step, directing all 18 µA into the capacitor would take 66.7 µs to charge it. To achieve the target slew rate of 0.09 V/µs, we need a peak current of 1.08 mA.
- **Stability.** The output pole frequency is inversely proportional to the load capacitance, at 1/(2π<var>R</var><sub>out</sub><var>C</var><sub>L</sub>). This increased capacitance can reduce phase margin, which increases ringing.

<figure class="clgb-receiver">
  <img src="figures/clgb-receiver.png" width="1080" height="831" alt="The rectifier and regulator power the amplifier. The sensor signal passes through the amplifier to a 12 nF capacitor at the ADC input.">
</figure>

### Two paths to the 12 nF load

We started with Xu et al.’s original design, which consists of three stages. The initial folded-cascode gain stage amplifies the input signal and sets most of the gain in the whole circuit. A closed-loop gₘ‑boosting stage drives the output with a low output resistance to increase the output pole frequency and improve stability. The current-reuse stacked (CRS) stage is added to improve the slew rate by supplying a surge of transient current when there is a difference between the input pins.

<figure>
  <img src="figures/clgb-block-diagram.png" width="1246" height="357" alt="The small-signal path goes from the folded-cascode gain stage through the isolation buffer and CLGB stage to the 12 nF load. The large-step path goes through a level shifter and the CRS stage to the same load.">
</figure>

### How the CLGB stage works

We chose to use closed-loop gₘ boosting because it directly raises the output pole. For a traditional amplifier, increasing the transconductance by increasing the output-stage bias current is infeasible under our 18 µA requirement. We also considered pole-zero cancellation, but the output pole frequency changes when the load capacitance changes, and we wanted this amplifier to work for variable loads of 6 to 12 nF.

A simpler five-transistor operational transconductance amplifier (5T OTA) has fewer stacked transistors and fewer headroom restrictions, which is beneficial with a supply voltage of just 1.2 V. The signal input is applied to the 5T OTA. It enters a differential input pair, which converts the difference in the voltages into differing branch currents. The tail transistor sets the total bias current that is used by the OTA.

We used resistive feedback to increase the OTA gain. I made the feedback resistance tunable so the local loop gain and output resistance can be adjusted. A small output error can then produce large corrections at the output-stage control nodes. The OTA feeds into a push-pull output stage. The level-conversion transistors set the correct gate-bias voltage for the NMOS, and the diode-connected MOSFETs convert changes in branch current into gate voltages for the output transistors. This dictates how much current is sourced or sunk from the output into the load capacitor.

We added feedback that enters the negative input terminal of the 5T OTA. The OTA compares the output voltage to the input voltage and tries to minimize their difference. This makes it a unity-gain buffer. With local feedback, we push our output resistance to approximately 1/[(<var>g</var><sub>mn</sub> + <var>g</var><sub>mp</sub>)(1 + <var>T</var>)], where <var>T</var> is the loop gain. When the local feedback loop is closed, it moves the output pole to a higher frequency and reduces the phase lag toward the amplifier’s unity-gain frequency.

When the two OTA inputs are approximately equal, the differential pair has balanced branch currents. The output stage balances sourcing and sinking currents, resulting in a net zero current supplied to the load capacitor under steady-state conditions.

<figure>
  <img src="figures/clgb-schematic.png" width="1747" height="871" alt="Updated Stage 2 schematic with tunable feedback resistance controlled by Vres, level conversion, and a push-pull output.">
</figure>

### Stage 2 simulation results

The updated CLGB worked with both 6 and 12 nF loads. The AC simulations show 10.78 Ω output resistance at low frequency, 0 dB closed-loop DC gain, and a −3 dB bandwidth of 1.62 MHz. These are results for Stage 2 on its own in Cadence. The stage remains to be integrated into the full amplifier.

<div class="amplifier-results clgb-results">

<div class="clgb-response-plots">
  <figure>
    <img src="figures/clgb-output-impedance.png?v=2" width="892" height="403" alt="Simulated output impedance with a low-frequency plateau at 10.78 Ω before it rolls off.">
  </figure>
  <figure>
    <img src="figures/clgb-closed-loop-gain.png?v=2" width="1500" height="820" alt="Simulated closed-loop AC response, with 0 dB gain at low frequency and a marker near −3 dB at 1.62 MHz.">
  </figure>
</div>

| Specification | Target | New result |
| --- | --- | --- |
| Supply voltage | 1.2 V | 1.2 V |
| Capacitive load | 6–12 nF | Works for both |
| Output resistance | ≤10.8 Ω | 10.78 Ω |
| Phase margin | ≥50° | 63.6° |
| Stage 2 current | ≤13.6 µA | 12.365 µA |
| Stage 2 DC power | ≤16.32 µW | 14.84 µW |
| Closed-loop DC gain | 0 dB | 0 dB |
| Closed-loop −3 dB bandwidth | 1 MHz overall | 1.62 MHz |
| Unity-loop-gain frequency | N/A | 2.2654 MHz |
| Gain margin | N/A | 19.526 dB |

</div>

## Project 2 - Variable gain amplifier

I designed and simulated the VGA using the open-source IHP SG13G2 130 nm BiCMOS PDK in IIC-OSIC-TOOLS.

I used three modified Cherry–Hooper cells in series to attenuate strong signals and amplify weak ones. I swept the feedback resistance of one cell to find its tuning range, then placed a PMOS transistor across each feedback resistor so one control voltage could tune the whole chain.

The inner pair runs at 340 µA, or 1.7 times the outer pair’s 200 µA. I widened the inner transistors for higher transconductance and reduced their load resistors from 3.23 to 1.90 kΩ. That kept the DC voltage drop the same while extending bandwidth.

<figure>
  <img src="figures/vga-chain.png" width="1521" height="846" alt="Three differential VGA cells connected in series with a shared gain-control voltage.">
</figure>

<div class="amplifier-results vga-results">

<figure>
  <div class="vga-cell-crop">
    <img src="figures/vga-cell.png" width="866" height="777" alt="Schematic of one differential VGA cell showing the input pairs, the voltage-controlled feedback paths, and the bias connections.">
  </div>
</figure>

| VGA | Simulated value |
| --- | --- |
| Gain range | −30 to +20 dB |
| Maximum gain error | 0.93 dB |
| Bandwidth (−3 dB) | 1.03 to 2.19 GHz |
| THD at 25 MHz, 250 mVpp output | −35.78 dB |
| Input-referred noise at 25 MHz | 13.1 nV/√Hz |
| Power at 1.2 V | 1.94 mW |

</div>

## Sources

- [Xu et al., Energy-efficient amplifier with a closed-loop gm-boosting output stage](https://doi.org/10.1109/ESSERC62670.2024.10719574)
- [Energy-efficient three-stage amplifier for large capacitive loads](https://ieeexplore.ieee.org/document/9250442)
- [Wideband dB-linear variable gain amplifier](https://ieeexplore.ieee.org/document/9611290)
- [IIC-OSIC-TOOLS and the IHP SG13G2 PDK](https://github.com/iic-jku/IIC-OSIC-TOOLS)
