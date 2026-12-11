// Registro de templates. Cada story escolhe um pelo campo "template".
import * as text from './text.js';
import * as visual from './visual.js';
import * as interaction from './interaction.js';

export const TEMPLATES = { ...text, ...visual, ...interaction };
