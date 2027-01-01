import { expect, test } from 'vitest';
import { quote } from './pricing';
test('adds fee and deposit', () => expect(quote(9000, 50000, '2027-01-02', '2027-01-03')?.total).toBe(69800));
test('rejects reversed dates', () => expect(quote(9000, 0, '2027-01-03', '2027-01-02')).toBeNull());
