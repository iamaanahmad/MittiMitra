# MittiMitra · Soil Health Card, Samjho Aasaan Bhasha Mein

A one-page, browser-first research prototype for **Unleash LLM Innovation Challenge, Edition 3 (Agriculture & Rural)**. Built for the last mile between a printed Soil Health Card and a farmer understanding the recommendation for the plot. Nalanda Business College, Maulana Mazharul Haque Arabic & Persian University.

## Try it

- Hosted prototype: https://mittimitra.ashqking.chatgpt.site (access is controlled by Sites).
- Open locally: `npm start`, then visit `http://localhost:8000`. No install or build is needed for the manual and synthetic flows.
- `npm test` runs deterministic arithmetic and validation tests.

### Demo sequence
1. Try sample card: a clearly labeled synthetic example with two mutually exclusive alternatives. Pre-entered values are **not** AI output. Compare the values to the card and check the verification checkbox.
2. Choose Option A, enter 1 acre, calculate: the illustrative 100 kg/ha and 50 kg/ha scale to approximately 40.4686 and 20.2343 kg, respectively. Option B is not combined.
3. Try the teach-back checks; choose both options to see the warning. Switch to Hindi, listen if supported by device TTS, and print a plan.
4. Try blurry card: the known synthetic failure fixture blocks calculation, without making a claim about a model test.
5. Upload a cropped/redacted JPEG, PNG or WebP or run inference on the synthetic sample. Choose the lightweight **SmolVLM-500M-Instruct** or advanced **Qwen2-VL-2B-Instruct**. First-time model downloads are large; prewarm on the actual demo computer. The experimental browser model can fail on dense tables. The app refuses to treat malformed/unsupported inference as verified and offers manual entry from the photo. Never mislabel manually entered or fixture data as live AI inference.

## Architecture

`redacted image → open vision-language model → strict JSON / human review → exactly one printed option → deterministic area conversion → explanation + teach-back`

- [`dist/model.mjs`](dist/model.mjs): actual Transformers.js local inference in a dedicated, cancellable worker with the [Apache-2.0 SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-500M-Instruct) and [Apache-2.0 ONNX Qwen2-VL](https://huggingface.co/onnx-community/Qwen2-VL-2B-Instruct). The smaller model is an engineering choice for browser deployment; 7B Qwen2.5-VL in the original concept is a planned higher-capacity comparison, not implemented here. The first load fetches library/weights from CDN/Hugging Face; images stay on device. Model output is a candidate, not an authority.
- [`dist/core.mjs`](dist/core.mjs): validates type, explicit product rates and units; uses `1 acre = 0.40468564224 ha`. Scales product quantities, never nutrient amounts. Rejects unknown basis, invalid inputs, duplicates, unsupported units and unconfirmed records. It never chooses an alternative, aggregates different plans or prescribes new doses.
- [`dist/app.mjs`](dist/app.mjs): state machine, editable evidence fields, English/Hindi UI, fixed localized explanation, teach-back questions and print. No farmer records persisted by app. Browser model files may be cached.

## Responsible AI and limitations
- Synthetic fixtures are invented for interface/arithmetic testing, not official cards, a dataset track entry or evidence of real-world impact. The sample has contrived rates which must not be applied. No live agronomist validation or farmer usability trial yet.
- Confirm **field-specific**, crop, every product, rate and unit by comparing the source. No N/P/K nutrient-to-product conversion, clinical/agronomic advice, local land-unit guesses, substitutions or crop recommendation. Unknown or village-average basis requires extension support. The prototype cannot independently authenticate a card or verify that a user transcribed it accurately.
- No precision/accuracy claim until independently annotated consented card images are evaluated; dense Hindi tables may exceed small-model capability. Record real model output and abstentions, not fixture output, in the pitch. Do not upload personal identifying details; crop to the recommendation table before use. Site requires internet on first inference; fully offline deployment not validated.
- The local browser models require enough RAM, compatible runtime, and time to load. Live extraction must be tested on target hardware before recording; manual mode is not a substitute for the mandatory LLM demonstration.
- Study basis: [IDinsight, Improving Farmer Comprehension of Soil Health Cards](https://www.idinsight.org/wp-content/uploads/2021/05/ImprovingFarmerComprehensionofSoilHealthCards.pdf#page=7). The UP study examined comprehension of printed alternatives; do not generalize to every Indian farmer.

## Next: competition validation
Use a consented, redacted card and expert reviewer for one crop/district/card format. Annotate crop/option/product/rate/unit and compare exact match, unsupported units, critical errors and abstentions on actual images; compare with manual reading. Ask two or three farmers to identify one alternative and state quantities with and without the app (descriptive pilot, not statistical proof). Use only confirmed results in the video. No claim of the optional India-First Dataset track until an appropriate AIKosh dataset is linked and actually used.
