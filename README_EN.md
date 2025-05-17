# Physical Layer Explorer

English | [简体中文](./README.md)

An interactive physical layer learning tool based on Vue 3 + TypeScript + Vite, helping users understand the basic concepts of the physical layer in computer networks.

## Features

### Transmission Media Comparison

- Detailed display of various transmission media:
  - Twisted Pair
  - Coaxial Cable
  - Fiber Optic
  - Wireless Transmission
- Provides detailed characteristics for each medium:
  - Bandwidth
  - Attenuation
  - Noise Immunity
  - Cost
  - Maximum Transmission Distance
  - Application Scenarios
- Intuitive comparison of any two media

### Signal Encoding/Modulation Simulator

- Visualization of multiple encoding methods:
  - Non-Return-to-Zero (NRZ)
  - Return-to-Zero (RZ)
  - Manchester Encoding
  - Differential Manchester Encoding
  - Alternate Mark Inversion (AMI)
- Dynamic waveform display
- Adjustable playback speed
- Detailed encoding process explanation

## Technology Stack

- Vue 3
- TypeScript
- Vite
- Canvas API (for waveform drawing)

## Development Guide

### Requirements

- Node.js 16+
- npm or yarn

### Install Dependencies

```bash
npm install
# or
yarn
```

### Development Mode

```bash
npm run dev
# or
yarn dev
```

### Build for Production

```bash
npm run build
# or
yarn build
```

### Preview Production Build

```bash
npm run preview
# or
yarn preview
```

## Project Structure

```
src/
├── components/         # Components
│   ├── MediaCard.vue   # Transmission media card
│   ├── MediaComparison.vue # Media comparison
│   ├── NavBar.vue      # Navigation bar
│   ├── SignalEncoder.vue # Signal encoder simulator
│   └── WaveformDisplay.vue # Waveform display
├── utils/              # Utility functions
│   ├── mediaData.ts    # Media data
│   └── encodingMethods.ts # Encoding methods
├── App.vue             # Application entry component
└── main.ts             # Application entry file
```

## Image Resources

The application requires the following image resources, please ensure they exist in the `public/images/` directory:

1. `twisted-pair.svg` - Twisted pair image
2. `coaxial.svg` - Coaxial cable image
3. `fiber-optic.svg` - Fiber optic image
4. `wireless.svg` - Wireless transmission image

## License

MIT
