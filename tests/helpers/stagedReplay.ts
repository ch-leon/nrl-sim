// For 100m clips whose exact ticks depend on the revision 33 odds.
import './onField100';
import { beforeAll } from 'vitest';
import { revision33Odds } from './revision33';

beforeAll(revision33Odds);
