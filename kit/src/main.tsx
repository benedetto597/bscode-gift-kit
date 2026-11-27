import '@fontsource/gloock/latin-400.css';
import '@fontsource/kalam/latin-400.css';
import '@fontsource/kalam/latin-700.css';
import '@bscode/navidad/styles.css';
import type { GiftContent } from '@bscode/engine';
import { render } from 'preact';
import gift from '../gift.json';
import { KitApp } from './KitApp';

document.body.style.margin = '0';
render(<KitApp gift={gift as GiftContent} />, document.getElementById('app')!);
