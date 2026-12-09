// React Router 7 needs TextEncoder/TextDecoder, which Create React App's jsdom
// test environment does not provide.
import { TextDecoder, TextEncoder } from 'util';

if (typeof global.TextEncoder === 'undefined') global.TextEncoder = TextEncoder;
if (typeof global.TextDecoder === 'undefined') global.TextDecoder = TextDecoder;
