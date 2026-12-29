import { beforeAll, describe, expect, it } from 'bun:test';
import { isIPv4 } from 'node:net';
import { v4IpList } from '../index.ts';

describe('_v4GetIpList: v4 address validation', () => {
  let result: string[];

  beforeAll(async () => {
    result = await v4IpList();
  });

  it('should return only valid IPv4 addresses', () => {
    expect(result.every((ip) => isIPv4(ip))).toBe(true);
  });

  it('should return a populated list', () => {
    expect(result && result.length > 0).toBe(true);
  });

  it('should not contain duplicate elements', () => {
    const uniqueIpList = [...new Set(result)];
    expect(result.length).toEqual(uniqueIpList.length);
  });
});
