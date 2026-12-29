import { strictEqual } from 'node:assert';
import { isIPv4 } from 'node:net';
import { expect } from 'chai';
import { before } from 'mocha';
import { v4IpList } from '../dist/index.js';

describe('_v4GetIpList: v4 address validation', () => {
  let result;

  before(async () => {
    result = await v4IpList();
  });

  it('should return only valid IPv4 addresses', () => {
    expect(result.every((ip) => isIPv4(ip))).to.be.true;
  });

  it('should return a populated list', () => {
    expect(result && result.length > 0).to.be.true;
  });

  it('should not contain duplicate elements', () => {
    const uniqueIpList = [...new Set(result)];
    strictEqual(result.length, uniqueIpList.length);
  });
});
