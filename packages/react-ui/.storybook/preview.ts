import type { Preview } from '@storybook/react-vite';
import '../src/styles.css';
import '../src/fonts.css';
import './globals.css';

const preview: Preview = {
  parameters: {
    backgrounds: { default: '#0e0e0f' },
  },
};

export default preview;
