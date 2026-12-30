# network-ip-list
[![CI](https://github.com/lucafornerone/network-ip-list/workflows/CI/badge.svg)](https://github.com/lucafornerone/network-ip-list/actions?query=workflow%3ACI)
[![Build](https://github.com/lucafornerone/network-ip-list/workflows/Build/badge.svg)](https://github.com/lucafornerone/network-ip-list/actions?query=workflow%3ABuild)

## Purpose

Easily generate a comprehensive list of usable IPv4 addresses on your current active network connection.

By default, only assignable host IPs are returned. You can optionally include the network ID, gateway, broadcast address, or your own device IP.

## How it works

This package uses the [network-default-gateway](https://npmjs.com/package/network-default-gateway) module to retrieve the default gateway, the device’s IP address, and the prefix length of the active network connection. With this information, it computes all possible IPv4 addresses within the subnet and returns them as a complete list.

It is ESM-only and fully written in TypeScript. It is available on JSR and npm.

## Works on
This package has been tested and works correctly on the following operating systems and runtimes:

|             | Bun  | Deno | Node |
|-------------|------|------|------|
| **macOS**   |  ✔  |  ✔   |  ✔  |
| **Linux**   |  ✔  |  ✔   |  ✔  |
| **Windows** |  ✔  |  ✔   |  ✔  |

## JSR

For complete installation and usage details with JSR, visit the [package page](https://jsr.io/@lucafornerone/network-ip-list).

From JSR, you can install the package and access documentation for all available methods. It is recommended for use with Bun and Deno, with sources available directly in TypeScript.

## npm

Installation:

```bash
npm install network-ip-list
```

## Usage example

```javascript
import { NetworkElement, v4IpList } from 'network-ip-list';

(async () => {
  // Get only usable host IPv4 addresses in the subnet
  const ipList = await v4IpList();
  console.log(ipList);
  /*
  [
  '192.168.1.2', '192.168.1.3', '192.168.1.4', '192.168.1.6',
  '192.168.1.7', '192.168.1.8', '192.168.1.9', '192.168.1.10',
  ... ]
  */

  // Include specific network elements
  const customIpList = await v4IpList({
    include: [NetworkElement.Gateway, NetworkElement.CurrentDevice]
  });
  console.log(customIpList);
  /*
  [
  '192.168.1.1', '192.168.1.2', '192.168.1.3', '192.168.1.4',
  '192.168.1.5', '192.168.1.6', '192.168.1.7', '192.168.1.8',
  ... ]
  */

  // Get the complete range of IPv4 addresses in the subnet
  const fullIpList = await v4IpList({
    include: [NetworkElement.NetworkID, NetworkElement.Gateway, NetworkElement.CurrentDevice, NetworkElement.Broadcast]
  });
  console.log(fullIpList);
  /*
  [
  '192.168.1.0', '192.168.1.1', '192.168.1.2', '192.168.1.3',
  '192.168.1.4', '192.168.1.5', '192.168.1.6', '192.168.1.87',
  ... ]
  */
})();
```

## Test

Bun:

```bash
bun install
bun test test/v4-bun.test.ts
```

Deno:

```bash
deno test test/v4-deno.test.ts --allow-run --allow-read
```

Node:

```bash
npm install
npm run test
```

## Contribute

I'm happy to welcome any contribution, big or small, feel free to contribute however you prefer! Whether it's code or just suggestions, everything is appreciated.
Please use the GitHub Discussions section to share your ideas or ask questions.

The next big goal is to add IPv6 support, so if you'd like to help make that happen, you're more than welcome!

## License

network-ip-list is [MIT licensed](LICENSE).
