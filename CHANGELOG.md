# Changelog

All notable changes to this project are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning: [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.2.0] - 2026-12-13 (Unreleased)

### Added

- We added a GitHub Pages project site with a playable Connect-4 board, browser execution of the board, validator, planner, and vision modules, an emulated Arduino dispenser, and the final demo.
- We added paper search generated from the LaTeX source, project diagrams, a simulation dashboard capture, and site media.
- We added the `src/connect4_robot` package for board state, validation, minimax, vision, hardware, simulation, dashboard, and classifier training.
- We added pytest coverage for board rules, validation, minimax, simulation, dashboard, robot loop, vision, site wiring, search indexing, and paper indexing.
- We added a uv project with `pyproject.toml` and `uv.lock`.
- We added GitHub Actions workflows for linting, formatting checks, tests, notebook execution, Arduino compilation, paper and supplement builds, and Pages deployment.
- We added the final paper and supplement PDFs, the supplement source, paper figures, and documentation diagrams.
- We added repository community files and `CITATION.cff`.
- We added a Dependabot configuration (monthly, grouped, 14-day cooldown).

### Changed

- We split the runtime into `src/connect4_robot` and moved the image-pipeline notebook and sample assets under `notebooks/`.
- We replaced `requirements.txt` with the uv project and its dependency groups.
- We rebuilt `arduino/dispenser/dispenser.ino` from Listing 1 in our final report and updated the site and supplement to show the rod, storage, and actuation sequence as built.
- We rewrote `README.md` around the closed loop, measured results, usage, limitations, documents, and final hardware.
- We revised the paper and supplement to match deployed runtime values and to document design development, actuation timing, and detailed results.
- We reshaped the site around the project story and six-step robot loop, with operator settings, traces, board and dispenser views, a demo video, and a paper card.

### Fixed

- We corrected four paper references and aligned paper parameter values with the deployed runtime.
- We fixed simulator step labels and debug-grid updates.
- We kept camera and robot threads alive across errors and hardened dashboard routes and request validation.
- We fixed site accessibility labels, data-saver behavior, responsive board layout, dispenser orientation, serial progress, and demo asset handling.

### Removed

- We removed the per-stage course framing and replaced the course reports with one paper and its supplement.
- We removed the old runtime modules, old image-pipeline notebook and results files, and `requirements.txt`.
- We removed the site's miss toggle, cell-reader experiment, cheat panel, and photo test.
- We removed student IDs from the paper's author block.

## [1.1.0] - 2026-06-30

### Changed

- We revised the IEEE paper in `paper/main.tex` and updated the project description in `README.md`.

### Removed

- We removed unused `pgfplots` and TikZ libraries from `paper/main.tex`.

## [1.0.0] - 2026-06-28

### Added
- Complete IEEE conference paper (paper/main.tex): 9 sections, 7 figures, 7 equations, 5 tables, 10 references
- Trusted-state validation with 6 legality rules
- Three classifier modes: HSV (98%), Auto-hybrid (96%), ML-only (91%)
- Closed-loop camera verification after actuation
- Minimax with alpha-beta pruning at depth 5
- Flask web dashboard with live MJPEG streams
- Arduino dispenser firmware (TT carriage + encoder magazine)
- ML cell classifier training script (RandomForest, 200 trees)
- Pi vs Laptop benchmark results
- Per-column drop success testing (140 trials, 95% overall)
- 31/31 unit tests passing
- docs/ folder with the paper and the course reports
- results/ folder with all pipeline output figures
- LICENSE (MIT), CONTRIBUTING.md, requirements.txt

### Changed
- Paper rewritten from the closed-loop draft to the final version
- BOM updated from 10,135 EGP (earlier stepper design) to 6,100 EGP (final as-built)
- Hardware: NEMA 17 steppers + SG90 servo → TT DC motor + encoder DC motor
- Camera: Pi Camera V2 8MP → Pi Camera 5MP Rev 1.3
- Brightness offset: +60 → +30; Contrast: α=1.8 → α=1.4
- Index terms trimmed from 8 to 5 per IEEE standard
- \hyperref loaded last in preamble (was not loaded at all)
- Gap statement and paper organization paragraph added to Introduction

### Fixed
- .gitignore no longer ignores *.pdf (was hiding paper PDFs)
- LICENSE year corrected from 2025 to 2026
- BOM discrepancy resolved (README 10,050 vs paper 10,135 → final 6,100)

---

## [0.3.0] - 2026-05-04 *(closed-loop integration)*

- Vision pipeline fully implemented on Raspberry Pi
- Minimax with alpha-beta pruning
- Serial communication to Arduino
- Flask dashboard with live camera streams
- NEMA 17 + SG90 servo hardware (later superseded)

## [0.2.0] - 2026-03-17 *(image pipeline and hardware)*

- Image processing pipeline: rotation, warp, brightness, contrast, smoothing
- Feature extraction: mean brightness, rotation angle
- Pi vs Laptop benchmarking
- SolidWorks mechanical design
- Arduino servo control prototype

## [0.1.0] - 2026-03-05 *(literature review)*

- Literature review of 6 papers
- Pipeline flowchart designed
- BOM and circuit design
- Project plan and team assignments

[1.2.0]: https://github.com/andrew-abdelmalak/connect-4-robot/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/andrew-abdelmalak/connect-4-robot/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/andrew-abdelmalak/connect-4-robot/releases/tag/v1.0.0
