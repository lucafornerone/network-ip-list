import { assert, assertEquals } from 'jsr:@std/assert';
import { isIPv4 } from 'node:net';
import { v4IpList } from '../index.ts';

Deno.test('_v4GetIpList: v4 address validation', async (t: Deno.TestContext) => {
  const result = await v4IpList();

  await t.step('should return only valid IPv4 addresses', () => {
    assert(result.every((ip) => isIPv4(ip)));
  });

  await t.step('should return a populated list', () => {
    assert(result && result.length > 0);
  });

  await t.step('should not contain duplicate elements', () => {
    const uniqueIpList = [...new Set(result)];
    assertEquals(result.length, uniqueIpList.length);
  });
});
