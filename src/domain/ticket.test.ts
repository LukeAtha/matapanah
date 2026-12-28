import { assert } from 'node:console';
import { generateTicketNumber } from './ticket.ts';

assert(generateTicketNumber().startsWith('TKT-'));
const n1 = generateTicketNumber();
const n2 = generateTicketNumber();
assert(n1 !== n2, 'ticket numbers should be unique');

console.log('OK: ticket domain tests');
