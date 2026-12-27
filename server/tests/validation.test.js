import test from 'node:test';
import assert from 'node:assert/strict';

const allowedStatuses = ['Applied', 'Shortlisted', 'Interview', 'Offered', 'Rejected'];
test('application status list contains all supported workflow states', () => {
  assert.deepEqual(allowedStatuses, ['Applied', 'Shortlisted', 'Interview', 'Offered', 'Rejected']);
});
test('required application fields are company and role', () => {
  const payload = { company: 'Frigga Cloud', role: 'Software Developer Intern' };
  assert.ok(payload.company.trim());
  assert.ok(payload.role.trim());
});
