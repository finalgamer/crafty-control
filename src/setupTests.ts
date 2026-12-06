// The test browser (jsdom) has no TextDecoder; the Bluetooth code needs one at load.
import { TextDecoder } from 'util';

(global as any).TextDecoder = TextDecoder;
