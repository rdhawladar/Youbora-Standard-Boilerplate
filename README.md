# Youbora Standard Boilerplate

A comprehensive Youbora Analytics integration boilerplate for JavaScript web applications featuring HTML5 video player tracking, NPAW plugin implementation, and video analytics setup. This repository provides a complete starter template for developers implementing video streaming analytics with Youbora's industry-leading video intelligence platform.

## Features

- **Video Analytics Integration**: Complete Youbora/NPAW plugin setup for video tracking
- **HTML5 Video Player**: Modern web video player with analytics instrumentation
- **JavaScript SDK Implementation**: Native JavaScript integration with npaw-plugin (v7.3.15)
- **Vite Build System**: Modern frontend tooling for fast development and optimized builds
- **Real-time Video Tracking**: Event-driven analytics for play, pause, seek, and engagement metrics
- **Cross-platform Compatibility**: Works with all modern browsers and video streaming platforms

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Youbora-Standard-Boilerplate
```

2. Install dependencies:
```bash
npm install
```

3. Configure your Youbora account code in `index.js`:
```javascript
const youbora = new NpawPlugin('YOUR_ACCOUNT_CODE');
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to the local development URL to see the video player with Youbora analytics.

## Usage

The boilerplate includes a simple HTML5 video player that automatically tracks video events using the Youbora plugin. The main components are:

- `index.html`: Basic HTML structure with video player
- `index.js`: Youbora plugin initialization and video event tracking
- `package.json`: Project dependencies and scripts

### Configuration

Update the Youbora configuration in `index.js`:

```javascript
youbora.registerDefaultAdapter('video1', {
    username: 'your-username',
    'content.title': 'Your Content Title',
    'content.duration': 596, // Duration in seconds
    'content.isLive': false // Set to true for live content
});
```

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## Use Cases

- **Video Analytics Dashboard**: Track video performance, engagement, and user behavior
- **Streaming Analytics Platform**: Monitor video streaming quality and viewer experience
- **Video Intelligence**: Advanced video analytics for content optimization
- **OTT Analytics**: Over-the-top video service tracking and measurement
- **Video Player SDK**: JavaScript video player with built-in analytics capabilities
- **Media Analytics**: Comprehensive media tracking and reporting solution
- **Video Engagement Metrics**: Detailed viewer behavior and content performance analysis
- **Streaming Quality Monitoring**: Real-time video quality and performance tracking

## Perfect For

- Video streaming platforms and OTT services
- E-learning and educational video platforms
- Marketing and advertising video campaigns
- Live streaming and webinar applications
- Video content management systems
- Media and entertainment applications

## Technologies

- **Youbora/NPAW Plugin**: v7.3.15
- **Vite**: v7.1.2
- **HTML5 Video**: Native video player
- **JavaScript**: ES6+ modules

## License

ISC

## Support

This boilerplate accelerates development for any video-centric web application requiring professional-grade analytics, audience insights, and performance monitoring capabilities.