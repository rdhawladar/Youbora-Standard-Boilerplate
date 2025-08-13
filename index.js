import NpawPlugin from 'npaw-plugin';

// Get video element
const player = document.getElementById('player');
const status = document.getElementById('status');

// Create Youbora plugin instance with options
const youbora = new NpawPlugin('ACCOUNT_CODE');

// Register default adapter to start tracking
youbora.registerDefaultAdapter('video1', {
    username: 'test-user-003',
    'content.title': 'Content Title',
    'content.duration': 596,
    'content.isLive': true
});

// Get the adapter and connect it to our video element
const adapter = youbora.getAdapter('video1');

// Manually fire init when video loads
player.addEventListener('loadedmetadata', () => {
    adapter.fireInit();
    status.textContent = 'Youbora session started - check network tab';
});

console.log('Youbora plugin created:', youbora);